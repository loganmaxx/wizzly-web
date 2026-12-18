#!/usr/bin/env node
/**
 * End-to-end test script for Wizzly Pro Ko-fi Shop Webhook + License Recovery.
 *
 * Usage:
 *   node scripts/test-kofi-webhook.mjs --url https://wizzly.web.id --token <KOFI_VERIFICATION_TOKEN> --email you@example.com
 *
 * Options:
 *   --url        Base URL of wizzly-web (default: https://wizzly.web.id)
 *   --token      KOFI_VERIFICATION_TOKEN configured in Cloudflare Pages
 *   --item-code  Ko-fi direct_link_code (default: 06637f73c1)
 *   --email      Test buyer email (default: test-kofi@example.com)
 */

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : "true";
      out[key] = val;
    }
  }
  return out;
}

async function postKofiForm(url, payload) {
  const body = new URLSearchParams({ data: JSON.stringify(payload) });
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  const json = await res.json().catch(() => null);
  return { status: res.status, json };
}

async function main() {
  const args = parseArgs(process.argv);
  const baseUrl = (args.url || "https://wizzly.web.id").replace(/\/+$/, "");
  const token = (args.token || process.env.KOFI_VERIFICATION_TOKEN || "").trim();
  const itemCode = (args["item-code"] || process.env.KOFI_PRO_ITEM_CODE || "06637f73c1").trim();
  const email = (args.email || "test-kofi@example.com").trim().toLowerCase();

  if (!token) {
    console.error("Error: pass --token <KOFI_VERIFICATION_TOKEN> or set KOFI_VERIFICATION_TOKEN env var.");
    process.exit(1);
  }

  const webhookUrl = `${baseUrl}/api/kofi-webhook`;
  const recoverUrl = `${baseUrl}/api/license/recover`;
  const txId = `TEST-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  console.log(`Target: ${webhookUrl}`);

  // 1. Invalid token must be rejected with 401
  const badRes = await postKofiForm(webhookUrl, {
    verification_token: "wrong-token-value",
    type: "Shop Order",
    kofi_transaction_id: txId,
  });
  console.log("1. Invalid token check:", badRes.status, badRes.json);
  if (badRes.status !== 401) {
    throw new Error(`Expected 401 for invalid token, got ${badRes.status}`);
  }

  // 2. Built-in Ko-fi test ping must return 200 ignored
  const pingRes = await postKofiForm(webhookUrl, {
    verification_token: token,
    type: "Shop Order",
    kofi_transaction_id: "00000000-1111-2222-3333-444444444444",
    from_name: "Jo Example",
    email: "jo.example@example.com",
    amount: "3.99",
    currency: "USD",
    shop_items: [{ direct_link_code: "c4a89d3990", quantity: 1 }],
  });
  console.log("2. Built-in test ping:", pingRes.status, pingRes.json);
  if (pingRes.status !== 200 || !pingRes.json?.ignored) {
    throw new Error("Expected 200 ignored for built-in test ping");
  }

  // 3. Valid Shop Order must issue a Wizzly Pro license key
  const orderPayload = {
    verification_token: token,
    message_id: `msg-${txId}`,
    timestamp: new Date().toISOString(),
    type: "Shop Order",
    is_public: false,
    from_name: "Wizzly Ko-fi Test",
    amount: "3.99",
    currency: "USD",
    email,
    kofi_transaction_id: txId,
    url: `https://ko-fi.com/s/${itemCode}`,
    shop_items: [{ direct_link_code: itemCode, quantity: 1 }],
  };

  const first = await postKofiForm(webhookUrl, orderPayload);
  console.log("3. Valid Shop Order #1:", first.status, first.json);
  if (first.status !== 200 || !first.json?.licenseIssued) {
    throw new Error("Expected licenseIssued=true on first Shop Order webhook");
  }

  // 4. Duplicate webhook must be idempotent (licenseNewlyCreated=false)
  const second = await postKofiForm(webhookUrl, orderPayload);
  console.log("4. Duplicate Shop Order #2 (idempotency):", second.status, second.json);
  if (second.status !== 200 || second.json?.licenseNewlyCreated !== false) {
    throw new Error("Expected licenseNewlyCreated=false on duplicate webhook");
  }

  // 5. Recover license via /api/license/recover using raw Ko-fi transaction ID
  const recRes = await fetch(recoverUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, orderId: txId }),
  });
  const recJson = await recRes.json().catch(() => null);
  console.log("5. License recover (raw txId):", recRes.status, recJson);
  if (recRes.status !== 200 || !recJson?.licenseKey) {
    throw new Error("Expected licenseKey from /api/license/recover");
  }

  console.log(`\nALL PASSED! Test license key issued: ${recJson.licenseKey}`);
  console.log("(You can delete this test key later from /admin -> Pro & Promo.)");
}

main().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
