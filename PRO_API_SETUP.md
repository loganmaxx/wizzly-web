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
