# 01 · Tech Stack & Setup

## 1. Stack Utama
| Lapisan | Teknologi | Alasan |
|---|---|---|
| Bahasa | **TypeScript** (strict) | Game besar dan jangka panjang butuh tipe yang aman |
| Engine 3D | **Three.js** (WebGL) | Render dunia 3D realistis PBR (ADR-039), jalan di browser & HP |
| Efek pasca-proses | **postprocessing** + **n8ao** *(ditambahkan di P1B-02)* | Bloom, SSAO, color grading yang efisien (ADR-030; tilt-shift dihapus ADR-039) |
| Aset 3D | **glTF** + **meshopt** + tekstur **KTX2/Basis** *(rencana P1B-06g)* | Tekstur terkompresi di GPU & unduhan kecil untuk grafik PBR di HP (ADR-039); alat bangun `gltf-transform` + `toktx` |
| Bundler | **Vite** | Dev server cepat, hot reload |
| UI menu | **Preact** + CSS | Menu kompleks (inventory, toko, lemari, HP) jauh lebih gampang dibuat dengan DOM |
| Validasi data | **zod** | Konten JSON & save divalidasi saat load |
| Peta | **Dunia vektor**: skrip TypeScript `scripts/world/` → data JSON + chunk (ADR-031; `.tmj` dipensiunkan di P1B-10d) | Dunia organik bebas grid, mudah dites |
| Pathfinding NPC | **EasyStar.js** | A* grid ringan |
| Storage lokal | **IndexedDB** via `idb-keyval` | Kapasitas lebih besar dari localStorage |
| Akun & data | **Supabase** | Auth, Postgres, Storage dalam satu tempat; Free selama uji, Pro saat rilis (`32`) |
| Server dunia *(mulai P5-06)* | **Node.js + Colyseus** di **Fly.io** Singapura | Server otoritatif satu bahasa dengan game: logika & Command dipakai ulang (ADR-044) |
| Voice *(mulai P11)* | **LiveKit** (SFU WebRTC, Cloud → bisa self-host) | Voice banyak pemain + TURN dalam satu layanan (ADR-044) |
| Hosting game | **Vercel** | Static hosting + serverless functions + cron; Hobby selama uji, **Pro** saat ada monetisasi (Hobby hanya non-komersial) |
| Hosting aset berat | **Cloudflare Pages** (`highland-days-aset.pages.dev`) | Tekstur, model, audio & peta tanpa biaya data keluar; diunggah CI tiap deploy (ADR-047) |
| Testing | **Vitest** (unit), **Playwright** (smoke, opsional) | |
| Kualitas | **ESLint** + **Prettier** | |

> ⚠️ Engine diganti dari Phaser ke **Three.js** (ADR-022). Contoh kode bergaya Phaser di docs lama tidak berlaku lagi; ikuti kode di repo.

## 2. Tools (semua gratis)
| Tool | Fungsi |
|---|---|
| **VS Code** | Editor utama |
| **Node.js LTS** | Runtime |
| **Git + GitHub** (repo **public** selama development → **private** saat final, ADR-010) | Versi kode |
| **Tiled** | Desain peta |
| **LibreSprite / Piskel** | Pixel art (Aseprite kalau mau berbayar) |
| **Blender** (opsional) | Model low-poly kalau tidak cukup dibentuk lewat kode |
| **free-tex-packer** | Bikin texture atlas |
| **Audacity** | Edit audio |

### Extension VS Code yang Disarankan
- ESLint, Prettier, Error Lens, GitLens, Vitest, Pretty TypeScript Errors

## 3. Setup Awal
Proyek dibuat langsung di root repo (sudah dikerjakan di P0-01, tidak perlu `npm create vite`). Versi saat init: Phaser 4.2, Vite 8, TypeScript ~6.0 (dipin, lihat ADR-016), Preact 11, zod 4, Vitest 5, ESLint 10.
```bash
npm i phaser preact zod idb-keyval easystarjs @supabase/supabase-js
npm i -D typescript@~6.0 vite vitest @preact/preset-vite @babel/core \
  eslint @eslint/js typescript-eslint eslint-config-prettier prettier \
  @types/node
```
Node.js ≥ 24 (`.nvmrc`).

### Script `package.json`
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "format": "prettier --write .",
    "test": "vitest run",
    "test:watch": "vitest",
    "validate:content": "vitest run src/content/content.test.ts"
  }
}
```

## 4. Environment Variables
Buat `.env.example` (di-commit) dan `.env.local` (JANGAN di-commit).

| Variabel | Dipakai di | Rahasia? |
|---|---|---|
| `VITE_SUPABASE_URL` | Client | Tidak |
| `VITE_SUPABASE_ANON_KEY` | Client (anon/publishable key) | Tidak (dilindungi RLS) |
| `CLOUDFLARE_API_TOKEN` | CI (token sempit Pages Write) · `.env.local` (token akun) | **YA** |
| `CLOUDFLARE_ACCOUNT_ID` | CI · `.env.local` | Tidak |
| `VITE_ASSET_ORIGIN` | build deploy (diisi CI) | Tidak |
| `SUPABASE_URL` | Vercel function | Tidak |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel function saja | **YA** |
| `CRON_SECRET` | Vercel Cron | **YA** |
| `METERED_APP_NAME` | (lama; diganti `LIVEKIT_*` di P11-05, ADR-044) | Tidak |
| `METERED_API_KEY` | (lama; diganti `LIVEKIT_*` di P11-05, ADR-044) | **YA** |

> Daftar lengkap & otoritatif ada di `51-otomasi-akun-env.md` §4 dan `.env.example` (dijaga sinkron oleh `tests/repo-config.test.ts`).

> Aturan: variabel `VITE_*` ikut ter-bundle ke browser, jadi jangan pernah taruh secret di sana.

## 5. Batas Free Tier & Biaya
Selalu cek angka terbaru di situs masing-masing. Perkiraan biaya bulanan per tahap ada di ADR-044.
- **Supabase Free**: project di-*pause* kalau tidak aktif ±7 hari, makanya pakai keep-alive cron selama uji (`32` §8). Rilis publik memakai **Pro**.
- **Vercel Hobby**: hanya untuk pemakaian pribadi/non-komersial; cron maksimal 1x per hari. Monetisasi (ADR-043) mewajibkan **Pro**.
- **Fly.io**: bayar per detik mesin berjalan; server dunia rilis = performance-1x 2 GB (±US$33/bulan) + egress.
- **LiveKit Cloud**: paket gratis untuk uji (kuota menit WebRTC), paket berbayar saat rilis; menit voice dipantau (P5-11).
