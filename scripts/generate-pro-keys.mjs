#!/usr/bin/env node
// Generates an Ed25519 keypair + random admin secret for Wizzly Pro.
// Usage: node scripts/generate-pro-keys.mjs

import { createPrivateKey, createPublicKey, generateKeyPairSync, randomBytes, sign, verify } from "node:crypto";

const { privateKey, publicKey } = generateKeyPairSync("ed25519");

// PKCS#8 DER for Ed25519 is 48 bytes: 16-byte header + 32-byte raw private seed
const pkcs8Der = privateKey.export({ format: "der", type: "pkcs8" });
const rawSeed = pkcs8Der.subarray(pkcs8Der.length - 32);

// SPKI DER for Ed25519 is 44 bytes: 12-byte header + 32-byte raw public key
const spkiDer = publicKey.export({ format: "der", type: "spki" });
const rawPub = spkiDer.subarray(spkiDer.length - 32);

const toB64Url = (buf) =>
  Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");

// Self-verify roundtrip using the exact RFC 8410 PKCS#8 prefix used by Cloudflare Pages Functions
const pkcs8Prefix = Buffer.from("302e020100300506032b657004220420", "hex");
const reconstructedPriv = createPrivateKey({
  key: Buffer.concat([pkcs8Prefix, rawSeed]),
  format: "der",
  type: "pkcs8",
});
const spkiPrefix = Buffer.from("302a300506032b6570032100", "hex");
const reconstructedPub = createPublicKey({
  key: Buffer.concat([spkiPrefix, rawPub]),
  format: "der",
  type: "spki",
});

const sample = Buffer.from("wzp1.eyJ2IjoxfQ", "utf8");
const sig = sign(null, sample, reconstructedPriv);
if (!verify(null, sample, reconstructedPub, sig)) {
  throw new Error("Ed25519 keypair self-verification failed!");
}

const adminSecret = "wizz_admin_" + toB64Url(randomBytes(24));

console.log("\n=== Wizzly Pro Ed25519 Keypair (Self-Verified OK) ===\n");
console.log("1) Secret di Cloudflare Pages -> Settings -> Environment Variables (Production & Preview):");
console.log(`   WIZZLY_PRO_PRIVATE_KEY_B64=${toB64Url(rawSeed)}`);
console.log(`   WIZZLY_ADMIN_SECRET=${adminSecret}\n`);
console.log("2) Build Env saat compile Wizzly Desktop Pro (PowerShell):");
console.log(`   $env:WIZZLY_PRO_PUBLIC_KEY_B64="${toB64Url(rawPub)}"`);
console.log(`   $env:WIZZLY_PRO_API_URL="https://wizzly.web.id"\n`);
console.log("PERINGATAN: Jangan pernah commit WIZZLY_PRO_PRIVATE_KEY_B64 atau WIZZLY_ADMIN_SECRET ke Git!\n");
