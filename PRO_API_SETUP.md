# Setup Wizzly Pro License & Trial API (Cloudflare Pages + D1)

Backend lisensi Wizzly Pro menempel langsung di project Cloudflare Pages **`wizzly-web`** (`https://wizzly.web.id`) lewat folder `functions/api/...`. Data publik di **Supabase** (Bug Report, Survey, Supporter Wall, Roadmap) tetap terpisah dan tidak terpengaruh sama sekali.

---

## 1. Generate Kunci Ed25519 (Cukup 1×)

Jalankan di terminal PowerShell di folder repo ini:

```powershell
node scripts/generate-pro-keys.mjs
```

Simpan outputnya dengan aman (mis. di Password Manager / Notepad pribadi di luar repo Git):
- `WIZZLY_PRO_PRIVATE_KEY_B64` → **Rahasia (hanya di Cloudflare Pages)**
- `WIZZLY_ADMIN_SECRET` → **Rahasia (hanya di Cloudflare Pages, untuk bikin key reward)**
- `WIZZLY_PRO_PUBLIC_KEY_B64` → **Aman di-embed saat build Wizzly Desktop Pro**

---

## 2. Buat Database Cloudflare D1 & Jalankan Schema

1. Buka **Cloudflare Dashboard → Storage & Databases → D1 SQL Database → Create**.
   - Beri nama: `wizzly-pro-db`
2. Masuk ke tab **Console** di database `wizzly-pro-db` lalu jalankan isi file `d1/schema.sql` (atau via Wrangler CLI):
   ```powershell
   npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/schema.sql
   ```
3. Buka **Workers & Pages → pilih project `wizzly-web` → Settings → Bindings → Add → D1 Database**:
   - **Variable name:** `DB` *(harus persis `DB`)*
   - **D1 database:** `wizzly-pro-db`
   - Terapkan untuk **Production** (dan Preview jika perlu).

---

## 3. Tambahkan Secrets di Cloudflare Pages

Di **Settings → Variables and Secrets** project `wizzly-web`, tambahkan 2 **Secret** (encrypted):
1. `WIZZLY_PRO_PRIVATE_KEY_B64` = *(nilai dari langkah 1)*
2. `WIZZLY_ADMIN_SECRET` = *(nilai dari langkah 1)*

Lalu **`git push`** repo ini — Cloudflare Pages otomatis men-deploy seluruh endpoint:
- `POST https://wizzly.web.id/api/trial/start`
- `POST https://wizzly.web.id/api/license/activate`
- `POST https://wizzly.web.id/api/license/deactivate`
- `POST https://wizzly.web.id/api/license/validate`
- `POST https://wizzly.web.id/api/admin/create-key`

---

## 4. Cara Bikin Kode Reward Gratis untuk Beta Tester

Jalankan di PowerShell (ganti `<ADMIN_SECRET>` dengan secret kamu):

```powershell
$headers = @{
  "Authorization" = "Bearer <ADMIN_SECRET>"
  "Content-Type"  = "application/json"
}
$body = @{
  count      = 5
  tag        = "BETA"
  maxDevices = 2
  note       = "Open Beta Multi-Monitor Reward"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "https://wizzly.web.id/api/admin/create-key" -Headers $headers -Body $body
```

Hasilnya langsung berupa kode `WIZZ-BETA-XXXX-XXXX` yang sudah tersimpan di D1 dan langsung bisa di-redeem di aplikasi Wizzly!

---

## 5. Cara Build Wizzly Desktop Pro (Beta / Release)

Di repo desktop (`c:\ME\notch and dock`), set env public key sebelum build Pro:

```powershell
$env:VITE_PRO_ENABLED="true"
$env:WIZZLY_PRO_PUBLIC_KEY_B64="<PUBLIC_KEY_DARI_LANGKAH_1>"
$env:WIZZLY_PRO_API_URL="https://wizzly.web.id"
```

Lalu jalankan build Tauri dengan `--features pro`.

---

## 6. Setup Checkout Midtrans (QRIS, GoPay, Virtual Account)

### A. Jalankan Migrasi Tabel `orders` & `pro_pricing` di Cloudflare D1
Jalankan sekali untuk menambahkan tabel `orders` dan `pro_pricing` (default: harga normal Rp 49.000, Launch Promo Rp 39.000 — bisa diubah kapan saja lewat `/admin` → tab **Pro & Promo**) ke database `wizzly-pro-db` yang sudah ada (aman — tidak menyentuh `trials`, `licenses`, atau `activations`):

```powershell
npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/migrations/002_checkout_orders.sql
```

*(Atau salin isi `d1/migrations/002_checkout_orders.sql` ke **Cloudflare Dashboard → D1 → `wizzly-pro-db` → Console**).*

### B. Tambahkan Environment Variables di Cloudflare Pages
Di **Workers & Pages → `wizzly-web` → Settings → Variables and Secrets**, tambahkan:

| Variable | Tipe | Contoh Nilai | Keterangan |
|---|---|---|---|
| `MIDTRANS_SERVER_KEY` | **Secret** | `SB-Mid-server-...` *(Sandbox)* / `Mid-server-...` *(Prod)* | Kunci server Midtrans untuk Snap API & verifikasi SHA-512 webhook |
| `MIDTRANS_CLIENT_KEY` | Plaintext | `SB-Mid-client-...` *(Sandbox)* / `Mid-client-...` *(Prod)* | Kunci publik untuk popup Snap.js di `/pro` |
| `MIDTRANS_IS_PRODUCTION` | Plaintext | `false` *(Sandbox)* / `true` *(Production)* | Pengaman otomatis: kunci `SB-Mid-` selalu dipaksa ke Sandbox |
| `PRO_PRICE_IDR` *(fallback)* | Plaintext | `39000` | Harga cadangan bila tabel `pro_pricing` belum dimigrasi; setelah migrasi, harga & promo diatur langsung dari `/admin` → **Pro & Promo** |
| `PRO_SITE_URL` | Plaintext | `https://wizzly.web.id` | URL dasar untuk redirect selesai pembayaran |
| `RESEND_API_KEY` *(opsional)* | **Secret** | `re_...` | Jika diisi, License Key otomatis dikirim ke email pembeli |
| `RESEND_FROM_EMAIL` *(opsional)* | Plaintext | `Wizzly Pro <license@wizzly.web.id>` | Alamat pengirim email Resend (domain harus terverifikasi di Resend) |

Endpoint checkout yang otomatis aktif setelah `git push`:
- `GET /api/checkout` — konfigurasi publik harga, mode Sandbox/Prod, & Snap.js
- `POST /api/checkout` — buat order D1 + transaksi Midtrans Snap
- `POST /api/midtrans-webhook` — verifikasi `signature_key` (SHA-512), cek idempotency `order_id`, buat key `WIZZ-PRO-XXXX-XXXX`, & kirim email opsional
- `POST /api/checkout/status` — cek status order + fallback query Midtrans Status API
- `POST /api/checkout/resend` — kirim ulang email License Key (cooldown 60 detik)
- `GET/POST /api/admin/pricing` — kelola harga normal, promo harga langsung/persen, label, & jadwal promo dari `/admin`
- Halaman checkout & sukses: `https://wizzly.web.id/pro/`

### C. Pengaturan di Dashboard Midtrans (Sandbox dulu, lalu Production)
Di **Midtrans Dashboard → Settings → Configuration**:
1. **Payment Notification URL:** `https://wizzly.web.id/api/midtrans-webhook`
2. **Finish Redirect URL:** `https://wizzly.web.id/pro/`
3. Klik **Test Notification URL** — endpoint akan membalas HTTP `200 OK` otomatis untuk ping `payment_notif_test_...`.

### D. Uji End-to-End Midtrans Sandbox
1. Uji cepat via skrip (menguji pembuatan order, penolakan signature palsu `401`, webhook settlement, idempotency 2× webhook, dan pengambilan License Key):
   ```powershell
   node scripts/test-midtrans-sandbox.mjs --url https://wizzly.web.id --server-key SB-Mid-server-XXXX --email kamu@email.com
   ```
2. Uji UI langsung di browser: buka `https://wizzly.web.id/pro/`, masukkan email, selesaikan pembayaran uji menggunakan [Midtrans Sandbox Payment Simulator](https://simulator.sandbox.midtrans.com/), lalu pastikan License Key `WIZZ-PRO-...` langsung tampil di layar dan bisa di-redeem di aplikasi Wizzly.
3. Setelah semua uji Sandbox sukses, ganti `MIDTRANS_SERVER_KEY` & `MIDTRANS_CLIENT_KEY` ke kunci **Production**, ubah `MIDTRANS_IS_PRODUCTION` menjadi `true`, lalu redeploy!

---

## 7. Setup Checkout Internasional (Ko-fi Shop — PayPal & Kartu Global)

Untuk pembeli luar negeri (USD `$3.99` Lifetime, 2 PC), `wizzly-web` mendukung **Ko-fi Shop Webhook** tanpa perlu migrasi D1 baru (memakai tabel `orders` & `licenses` yang sama dengan `provider = 'kofi'` dan `currency = 'USD'`).

### A. Tambahkan Environment Variables di Cloudflare Pages
Di **Workers & Pages → `wizzly-web` → Settings → Variables and Secrets**, tambahkan:

| Variable | Tipe | Nilai | Keterangan |
|---|---|---|---|
| `KOFI_VERIFICATION_TOKEN` | **Secret** | *(dari Ko-fi Webhooks → Advanced)* | Token rahasia untuk memverifikasi webhook Ko-fi |
| `KOFI_PRO_ITEM_CODE` | Plaintext | `06637f73c1` | Kode `direct_link_code` produk Wizzly Pro di Ko-fi Shop |
| `KOFI_PRO_URL` | Plaintext | `https://ko-fi.com/s/06637f73c1` | Link produk Ko-fi Shop yang tampil di `/pro/` |
| `KOFI_PRO_MIN_USD` *(opsional)* | Plaintext | `3.99` | Nominal minimum USD yang diterima webhook |
| `RESEND_API_KEY` *(sangat disarankan)* | **Secret** | `re_...` | Mengirim License Key otomatis ke email checkout pembeli Ko-fi |

### B. Pengaturan di Dashboard Ko-fi
1. Buka `https://ko-fi.com/manage/webhooks`.
2. Isi **Webhook URL**: `https://wizzly.web.id/api/kofi-webhook` lalu simpan.
3. Pembeli internasional yang tidak melihat email juga bisa langsung mengambil kodenya kapan saja di `https://wizzly.web.id/pro/` → tab **Find My License** menggunakan **email checkout + Ko-fi Transaction ID**.

### C. Uji End-to-End Webhook Ko-fi
Setelah `git push` dan deploy Cloudflare Pages selesai, jalankan:
```powershell
node scripts/test-kofi-webhook.mjs --url https://wizzly.web.id --token <KOFI_VERIFICATION_TOKEN> --email kamu@email.com
```
Skrip ini menguji penolakan token palsu (`401`), ping test bawaan Ko-fi (`200 ignored`), penerbitan key `WIZZ-PRO-...`, idempotency webhook ganda, serta pemulihan key via `/api/license/recover`.
