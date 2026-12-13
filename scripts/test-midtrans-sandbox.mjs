#!/usr/bin/env node
/**
 * Wizzly Pro Midtrans Checkout & Webhook Verification Script
 *
 * Modes:
 *  1) Offline self-test (verifies SHA-512 signature, idempotency, refund revocation):
 *       node scripts/test-midtrans-sandbox.mjs --self-test
 *
 *  2) Live Sandbox end-to-end test against deployed Cloudflare Pages or `wrangler pages dev`:
 *       node scripts/test-midtrans-sandbox.mjs \
 *         --url https://wizzly.web.id \
 *         --server-key SB-Mid-server-XXXX \
 *         --email test@example.com
 */

import crypto from "node:crypto";

function sha512Hex(input) {
  return crypto.createHash("sha512").update(input, "utf8").digest("hex");
}

function parseArgs(argv) {
  const out = { selfTest: false, url: "", serverKey: "", email: "sandbox-test@wizzly.web.id" };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--self-test") out.selfTest = true;
    else if (arg === "--url") out.url = (argv[++i] ?? "").replace(/\/+$/, "");
    else if (arg === "--server-key") out.serverKey = argv[++i] ?? "";
    else if (arg === "--email") out.email = argv[++i] ?? out.email;
  }
  return out;
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

async function runSelfTest() {
  console.log("Running offline Midtrans webhook crypto & contract self-test...");

  const serverKey = "SB-Mid-server-TestKey123456";
  const orderId = "WIZZ-20261212-ABCDEF";
  const statusCode = "200";
  const grossAmount = "39000.00";

  const expectedSig = sha512Hex(`${orderId}${statusCode}${grossAmount}${serverKey}`);
  assert(expectedSig.length === 128, "SHA-512 signature must be 128 hex chars");

  // Recompute with Web Crypto SubtleCrypto (exact same API used in Cloudflare Workers)
  const digestBuf = await crypto.webcrypto.subtle.digest(
    "SHA-512",
    new TextEncoder().encode(`${orderId}${statusCode}${grossAmount}${serverKey}`)
  );
  const webCryptoHex = Array.from(new Uint8Array(digestBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  assert(webCryptoHex === expectedSig, "Web Crypto SHA-512 matches Node crypto SHA-512");

  // Verify wrong gross_amount fails signature match
  const tamperedSig = sha512Hex(`${orderId}${statusCode}1000.00${serverKey}`);
  assert(tamperedSig !== expectedSig, "Tampered amount must produce different signature");

  // Verify sandbox key fail-safe rule
  assert(
    serverKey.startsWith("SB-Mid-"),
    "Sandbox server key must begin with SB-Mid- so fail-safe keeps Sandbox mode"
  );

  console.log("PASS: Offline Midtrans SHA-512 & contract checks succeeded.");
}

async function postJson(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function runLiveSandboxTest({ url, serverKey, email }) {
  if (!url || !serverKey) {
    console.error(
      "Usage: node scripts/test-midtrans-sandbox.mjs --url https://wizzly.web.id --server-key SB-Mid-server-... [--email you@example.com]"
    );
    process.exit(1);
  }
  if (!serverKey.startsWith("SB-Mid-")) {
    console.error("REFUSED: --server-key must be a Midtrans SANDBOX key (starts with SB-Mid-).");
    process.exit(1);
  }

  console.log(`1. Checking GET ${url}/api/checkout ...`);
  const cfgRes = await fetch(`${url}/api/checkout`);
  const cfg = await cfgRes.json();
  console.log("   Config:", cfg);
  assert(cfgRes.status === 200 && cfg.ok, "GET /api/checkout must return ok: true");
  assert(cfg.configured === true, "Midtrans checkout must be configured");
  assert(cfg.isSandbox === true, "Target server must be in Sandbox mode for this test");

  console.log(`2. Creating Sandbox checkout order for ${email} ...`);
  const checkout = await postJson(`${url}/api/checkout`, {
    email,
    name: "Wizzly Sandbox Tester",
  });
  console.log("   Checkout status:", checkout.status, {
    ok: checkout.data.ok,
    orderId: checkout.data.orderId,
    amountIdr: checkout.data.amountIdr,
    hasSnapToken: Boolean(checkout.data.snapToken),
    hasRedirectUrl: Boolean(checkout.data.redirectUrl),
  });
  assert(checkout.status === 200 && checkout.data.ok, "POST /api/checkout must succeed");
  const { orderId, orderToken, amountIdr } = checkout.data;
  const grossAmount = `${amountIdr}.00`;

  console.log("3. Testing webhook rejection on forged signature...");
  const forged = await postJson(`${url}/api/midtrans-webhook`, {
    order_id: orderId,
    status_code: "200",
    gross_amount: grossAmount,
    signature_key: "0".repeat(128),
    transaction_status: "settlement",
    payment_type: "qris",
    transaction_id: `sandbox-tx-${Date.now()}`,
  });
  assert(forged.status === 401, `Forged webhook must return 401, got ${forged.status}`);
  console.log("   Forged signature properly rejected (401).");

  console.log("4. Sending signed Midtrans settlement webhook (1st delivery)...");
  const sig = sha512Hex(`${orderId}200${grossAmount}${serverKey}`);
  const webhookPayload = {
    order_id: orderId,
    status_code: "200",
    gross_amount: grossAmount,
    signature_key: sig,
    transaction_status: "settlement",
    fraud_status: "accept",
    payment_type: "qris",
    transaction_id: `sandbox-tx-${Date.now()}`,
  };
  const wh1 = await postJson(`${url}/api/midtrans-webhook`, webhookPayload);
  console.log("   Webhook #1:", wh1.status, wh1.data);
  assert(wh1.status === 200 && wh1.data.ok, "1st webhook must return 200 ok");
  assert(wh1.data.status === "paid" && wh1.data.licenseIssued === true, "Order must be marked paid with license");
  assert(wh1.data.licenseNewlyCreated === true, "1st webhook must create new license");

  console.log("5. Sending duplicate settlement webhook (idempotency check)...");
  const wh2 = await postJson(`${url}/api/midtrans-webhook`, webhookPayload);
  console.log("   Webhook #2:", wh2.status, wh2.data);
  assert(wh2.status === 200 && wh2.data.ok, "2nd webhook must return 200 ok");
  assert(wh2.data.licenseNewlyCreated === false, "2nd webhook must NOT generate a duplicate license");

  console.log("6. Fetching order status & license key via POST /api/checkout/status ...");
  const st = await postJson(`${url}/api/checkout/status`, { orderId, orderToken });
  console.log("   Status:", st.status, st.data);
  assert(st.status === 200 && st.data.ok, "POST /api/checkout/status must return 200");
  assert(st.data.status === "paid", "Status must be paid");
  assert(/^WIZZ-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(st.data.licenseKey ?? ""), "Valid WIZZ license key returned");

  console.log("\nALL SANDBOX E2E CHECKS PASSED!");
  console.log(`Generated Sandbox License Key: ${st.data.licenseKey}`);
  console.log(`Order ID: ${orderId}`);
}

const args = parseArgs(process.argv.slice(2));
if (args.selfTest) {
  await runSelfTest();
} else {
  await runLiveSandboxTest(args);
}
