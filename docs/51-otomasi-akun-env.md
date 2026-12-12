# 51 · Otomasi Akun, Env, Push & Deploy

> Tujuan: **pemilik proyek cukup memberi token**. Sisanya (bikin repo, bikin project Supabase, isi env, push, deploy) dikerjakan AI agent lewat CLI. Satu perangkat dipakai untuk banyak proyek, jadi **akun dibaca dari folder proyek**, bukan dari login global.

## 1. Prinsip
1. **Akun per folder.** Setiap perintah `git`, `gh`, `vercel`, `supabase` di proyek ini memakai identitas & token **milik proyek ini**, tidak bergantung pada akun yang sedang login global di perangkat.
2. **Tiru pola yang sudah ada.** Di perangkat ini sudah ada proyek **kelola, prins, shaflow, kis** yang sudah menerapkan akun per folder. Task **P0-00** wajib memeriksa proyek-proyek itu dan menyalin polanya (lihat §2). Pola di §3 hanya dipakai kalau tidak ditemukan pola yang jelas.
3. **Token sekecil mungkin.** Pakai token dengan izin minimum dan masa berlaku, khusus proyek ini.
4. **Rahasia tidak pernah keluar dari file lokal.** Rahasia tidak ditulis ke chat, log, commit, atau output terminal (selalu disamarkan `****`).
5. **Semua bisa diulang.** Setup dijalankan lewat script (`npm run setup`) yang aman dijalankan berkali-kali (idempotent).

## 2. P0-00 · Deteksi Pola dari Proyek Lain
AI agent memeriksa folder **kelola, prins, shaflow, kis** (cari sebagai folder sejajar `../<nama>`; kalau tidak ketemu, **tanya path-nya ke user**). Yang diperiksa **tanpa menampilkan nilai rahasia**:

| Yang dicek | Untuk mengetahui |
|---|---|
| `git config --local --list` (sembunyikan token di URL) | `user.name`/`user.email` per repo, credential helper |
| `git remote -v` (sembunyikan token) | Remote pakai SSH alias (`git@github-xxx:`) atau HTTPS + token |
| `~/.gitconfig` bagian `includeIf "gitdir:..."` | Identitas otomatis per folder |
| `~/.ssh/config` (nama `Host` saja, **jangan** baca isi kunci) | Alias SSH per akun GitHub |
| `.envrc` (direnv), `.env*`, `.tool-versions` | Token dimuat per folder (hanya **nama variabel**, bukan nilai) |
| `.vercel/project.json` | Cara link project & scope/team Vercel |
| `supabase/config.toml`, `.supabase/` | Cara link project Supabase |
| `package.json` → `scripts` (`deploy`, `ship`, `release`, …) | Alur push/deploy yang biasa dipakai |
| `.github/workflows/*` | Deploy via CI atau langsung |
| `vercel.json`, `Makefile`, `scripts/` | Otomasi tambahan |

Hasilnya:
- Ringkasan pola ke user ("Proyek kelola & kis memakai X, prins memakai Y; usul pakai X") beserta konfirmasi **akun mana** yang dipakai proyek ini.
- **ADR baru** di `04-keputusan.md` ("ADR-0XX · Pola akun per folder").
- Pola diterapkan di proyek ini, dan dokumen ini di-update kalau berbeda dari §3.

## 2a. Pola Terpilih (hasil P0-00, ADR-014)
Mengikuti pola **shaflow**, akun GitHub **`buahbatu`**:
| Alat | Cara |
|---|---|
| `git` | `git config --local` → `user.name=highlanddays`, email akun proyek, `credential.https://github.com.helper` yang mengambil token dinamis dari `gh auth token -u highlanddays` (cadangan `-u buahbatu`: nama login lama yang masih tersimpan di keyring `gh` perangkat ini) |
| `gh` | `node scripts/platform.ts gh …` (inject `GH_TOKEN` dari keyring, akun aktif global tidak diganti) |
| `vercel` | `node scripts/platform.ts vercel …` (`--global-config .vercel-cli`) |
| `supabase` | `node scripts/platform.ts supabase …` (`SUPABASE_ACCESS_TOKEN` dari `.env.local`) |
| Login browser | Chrome profil **Kelola POS** (`--profile-directory="Profile 2"`), user tinggal klik |

Pola default di §3 tetap berlaku sebagai cadangan (misalnya di mesin lain tanpa keyring `gh`: isi `GH_TOKEN`).

## 3. Pola Default (kalau tidak ada pola di proyek lain)
### Identitas Git per repo
```bash
git config --local user.name  "<nama>"
git config --local user.email "<email akun GitHub proyek ini>"
```

### Token dimuat otomatis per folder
- `.env.local` menyimpan semua token proyek (di-`.gitignore`).
- Kalau **direnv** terpasang: `.envrc` berisi `dotenv .env.local`. Token aktif otomatis saat masuk folder, dan hilang saat keluar folder.
- Kalau tidak: semua script memakai `node --env-file=.env.local …` dan CLI dipanggil dengan token eksplisit (`--token`, `GH_TOKEN=…`).

### Push ke GitHub tanpa akun global
Pilih salah satu (ikuti pola proyek lain):
- **A. SSH alias** (kalau proyek lain begini): remote `git@github-<akun>:<owner>/highland-days.git` dengan `Host github-<akun>` di `~/.ssh/config`.
- **B. Token per folder**: `GH_TOKEN` dari `.env.local` + `git config --local credential.helper '!gh auth git-credential'`. `gh` otomatis memakai `GH_TOKEN` dari environment, jadi push memakai akun proyek ini.

### Vercel tanpa akun global
- Semua perintah memakai `--token $VERCEL_TOKEN` (+ `--scope $VERCEL_SCOPE` kalau pakai team).
- `.vercel/project.json` (hasil `vercel link`) mengikat folder ke project yang benar.

### Supabase tanpa akun global
- CLI membaca `SUPABASE_ACCESS_TOKEN` dari environment.
- `supabase link --project-ref $SUPABASE_PROJECT_REF` mengikat folder ke project.

## 4. Env: Apa yang Diberikan User vs Dibuat AI
### 🔑 Diberikan user (cuma ini)
| Variabel | Dari mana | Izin minimum |
|---|---|---|
| `GH_TOKEN` *(lewati kalau pakai SSH alias)* | GitHub → Settings → Developer settings → Personal access tokens | Fine-grained: Administration, Contents, Actions, Secrets, Workflows = Read & write. Atau classic: `repo`, `workflow` |
| `GIT_USER_NAME`, `GIT_USER_EMAIL` | Akun GitHub proyek ini | — |
| `VERCEL_TOKEN` | Vercel → Account Settings → Tokens | Scope ke akun/team yang dipakai |
| `VERCEL_SCOPE` *(opsional)* | Slug team Vercel | — |
| `SUPABASE_ACCESS_TOKEN` | Supabase → Account → Access Tokens | — |
| `SUPABASE_ORG_ID` *(opsional)* | AI bisa mencarinya sendiri lewat `supabase orgs list` | — |
| `METERED_APP_NAME`, `METERED_API_KEY` | Dashboard penyedia TURN (dibutuhkan mulai P11) | — |

> Cara memberikan: user **mengisi sendiri** `.env.local` (template: `.env.example`) di VS Code. **Jangan tempel token di chat.** AI membaca dari file dan tidak pernah menampilkannya.

### 🤖 Dibuat/diambil AI otomatis
| Variabel | Cara AI mendapatkan |
|---|---|
| `SUPABASE_PROJECT_REF` | `supabase projects create highland-days --org-id … --db-password … --region ap-southeast-1` |
| `SUPABASE_DB_PASSWORD` | Di-generate acak (32 karakter) |
| `SUPABASE_URL`, `VITE_SUPABASE_URL` | `https://<ref>.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `supabase projects api-keys --project-ref <ref>` |
| `SUPABASE_SERVICE_ROLE_KEY` | Sama seperti di atas |
| `CRON_SECRET` | Di-generate acak |
| `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | Dari `.vercel/project.json` setelah `vercel link` |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Di-generate acak (32 alfanumerik) lalu didaftarkan via `PATCH /v1/projects/{id}/protection-bypass`, supaya smoke test CI bisa membuka URL Preview yang dilindungi login Vercel |
| `TEST_A_EMAIL/PASSWORD`, `TEST_B_EMAIL/PASSWORD` | Di-generate + dibuat via Supabase Admin API (akun khusus tes) |
| Env di Vercel (Production & Preview) | `vercel env add <NAMA> production|preview` (nilai lewat stdin) |
| Secret di GitHub Actions | `gh secret set <NAMA>` |

## 5. `npm run setup` (alur script)
`scripts/setup.ts`, aman diulang (melewati langkah yang sudah beres):
```
1. doctor   → cek tools (node, git, gh, vercel, supabase CLI; install via npx kalau perlu)
             → cek .env.local: variabel wajib ada? (tampilkan daftar yang KURANG saja)
2. git      → set identitas lokal, credential/remote sesuai pola P0-00
3. github   → buat repo PUBLIC kalau belum ada (private saat final, ADR-010) → push main
4. supabase → buat project kalau belum ada → tunggu siap → ambil keys → tulis ke .env.local
             → supabase link → supabase db push (migrasi) → setting auth (matikan signup publik)
             → buat bucket `media` → buat akun tes A & B
5. vercel   → vercel link → isi env Production & Preview → hubungkan repo Git
6. ci       → gh secret set (VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID, env tes)
7. verify   → deploy preview → smoke test E2E ke URL preview → laporan
```
Output akhir berupa tabel ✅/❌ per langkah. Kalau ada yang kurang, script menyebut **persis** variabel apa yang harus diisi user.

**Status implementasi (P0-10b):** langkah 1–3 dan 5 sudah jalan (`scripts/setup.ts`):
- `.env.local` dibuat dari template kalau belum ada; `GIT_USER_*`, `GH_OWNER`, `VERCEL_ORG_ID/PROJECT_ID` diisi otomatis **tanpa menimpa** nilai yang sudah diisi user.
- Login yang butuh klik (GitHub device login, Vercel login) dibuka di Chrome profil `LOGIN_CHROME_PROFILE`; akun aktif global `gh` dikembalikan seperti semula setelahnya.
- Vercel: `project add` (kalau belum ada) → `link --yes --project highland-days`. Env disinkron ke Production & Preview hanya untuk variabel yang sudah punya nilai, lewat REST API Vercel (`POST /v10/projects/{id}/env?upsert=true`, nilai di body, bukan argumen CLI; variabel `VITE_` bertipe plain, lainnya terenkripsi). Repo Git **tidak** dihubungkan ke Vercel karena deploy hanya lewat CI.
- **Langkah 4 (Supabase, P5-01, dimajukan 2026-12-12 untuk laporan performa P1B-22e)**: `scripts/lib/supabase.ts` memakai Management API Supabase (`SUPABASE_ACCESS_TOKEN`): password DB acak 32 karakter disimpan ke `.env.local` **sebelum** project dibuat, project `highland-days` dibuat di `ap-southeast-1` (atau dipakai ulang bila sudah ada), tunggu `ACTIVE_HEALTHY`, kunci anon & service role → `.env.local`, auth: daftar langsung dari klien ditutup + konfirmasi email wajib. Lalu CLI `supabase link` + `supabase db push --remote` (password lewat env `SUPABASE_DB_PASSWORD`, telemetri CLI dimatikan `DO_NOT_TRACK=1`). Bucket `media` & akun tes A/B menyusul di P5-10/P6. Langkah 6–7 (CI secrets, deploy) sudah sejak P0-12/P0-13.

Perintah lain:
| Perintah | Fungsi |
|---|---|
| `npm run doctor` | Cek kesehatan tools, akun & env (tanpa mengubah apa pun). Kebutuhan mengikuti fase di `TODO.md`: yang belum waktunya ⏳, yang wajib sekarang ❌ + cara memperbaikinya |
| `npm run tools` | Pasang tool biner proyek ke `.tools/` (gitleaks, versi dipin, checksum SHA-256 diverifikasi) + aktifkan hook |
| `npm run env:sync` | Sinkron `.env.local` → Vercel env & GitHub secrets |
| `npm run ship` | lint → typecheck → test → e2e → build → commit/push → deploy (lihat §6) |

## 6. Alur Push & Deploy Otomatis
```
AI selesai task
  → npm run verify   (lint, typecheck, unit, build, e2e desktop terdampak)
  → git commit + push (pakai akun proyek)
  → GitHub Actions: CI (lint, typecheck, unit, build, e2e)
       ├─ branch fitur → deploy PREVIEW (vercel deploy) → e2e ke URL preview
       └─ main         → deploy PRODUCTION (vercel deploy --prod) HANYA kalau CI hijau
                         (commit identik yang sudah hijau di branch tidak dites ulang;
                          snapshot hasil CI + tanda selesai/dokumen → CI ringan, ADR-038)
  → AI cek status CI via `gh run watch` → laporan + URL
```
- Deploy production **hanya** jika semua tes lolos.
- Auto-deploy bawaan Vercel dari Git dimatikan (`vercel.json`: `"git": { "deploymentEnabled": false }`) supaya deploy hanya lewat CI yang sudah dites. *(Alternatif: tetap pakai Git integration bawaan Vercel kalau proyek lain begitu; ikuti P0-00.)*

**Implementasi (P0-12)** `.github/workflows/ci.yml`:
- Job `reuse` (ADR-035) jalan pertama: kalau commit yang sama persis sudah punya run CI hijau (mis. merge fast-forward ke `main`), atau sejak **CI hijau penuh leluhur terdekat** (≤ 20 commit ke belakang, ADR-038) hanya ada snapshot Linux yang isinya identik (hash) dengan hasil run itu, `checks` & `e2e` dilewati dan `verify` hijau. Kalau selain itu hanya ada **dokumen** (`*.md` di luar `src/`, `public/`, `e2e/`) atau snapshot lokal non-Linux (`…-win32-*.png`), CI **ringan**: `checks` (gitleaks · lint/Prettier · typecheck · unit · build) tetap jalan, `e2e` & cek ulang dilewati karena kode identik, `verify` mewajibkan `checks` hijau. File lain apa pun, isi snapshot beda, hasil CI belum lengkap di-commit, atau ragu/gagal cek → CI lengkap. Aturan pemilih `reuseVerdict()`/`isInert()` (`scripts/lib/ci.ts`) dites di `tests/ci.test.ts`.
- Job `checks` (gitleaks seluruh riwayat → lint → typecheck → unit → build) berjalan **paralel** dengan job `e2e` yang dibagi **16 mesin** (`playwright test --shard=n/16`, semua tes semua perangkat tetap jalan; ADR-034 → ADR-035). Job `recheck` merender ulang snapshot Linux baru dari awal di mesin lain. Job `verify` (nama tetap) hanya hijau kalau `checks`, semua bagian E2E & `recheck` hijau (atau run ini memakai ulang run hijau). Job `deploy` jalan hanya kalau `verify` hijau dan bukan PR: `vercel pull/build/deploy --prebuilt` (production untuk `main`, preview untuk branch lain).
- Smoke test `playwright.deploy.config.ts` + `e2e-deploy/` ke URL hasil deploy, dengan header `x-vercel-protection-bypass` (secret `VERCEL_AUTOMATION_BYPASS_SECRET`) supaya bisa membuka Preview yang dilindungi login Vercel.
- Setelah smoke lolos, `node scripts/vercel-prune.ts` menghapus deploy lama: simpan 3 production & 2 preview READY terbaru (ADR-029). Bisa dijalankan manual dengan `VERCEL_TOKEN`/`VERCEL_PROJECT_ID`/`VERCEL_ORG_ID` di env.
- Rollback: sebelum deploy production, ID production aktif dicatat; kalau smoke gagal → `vercel rollback <id>`.
- **Aset di Cloudflare Pages (ADR-047)**: langkah CI "Unggah aset ke Cloudflare Pages" menjalankan `node scripts/assets-cdn.ts deploy <production|preview>` sebelum build, lalu build memakai `VITE_ASSET_ORIGIN` dari hasilnya. Secret GitHub `CLOUDFLARE_API_TOKEN` = token sempit `highland-days-ci-pages` (izin Pages Write saja) yang dibuat dari token akun di `.env.local`; `CLOUDFLARE_ACCOUNT_ID` juga secret. Uji dari lokal: `node scripts/assets-cdn.ts deploy preview`.
- **Domain production** (`highland-days.vercel.app`): Vercel mematikan penempelan otomatis domain production setelah rollback, sehingga deploy berikutnya tidak memakai domain itu (404 `DEPLOYMENT_NOT_FOUND`, kejadian 2026-12-10). Langkah CI "Domain production terpasang ke deploy ini" memeriksa alias deploy baru; kalau belum terpasang → `vercel promote <url>` (memasang domain & menyalakan lagi penempelan otomatis), lalu memastikan domain membalas 200.
- Action pihak ketiga dipin ke **commit SHA** (repo public). Versi saat P0-12: `actions/checkout` v7.0.1, `actions/setup-node` v7.1.0, `actions/upload-artifact` v7.0.2. Vercel CLI dipin `59.5.0`.
- Snapshot Linux (ADR-035, menggantikan workflow terpisah `snapshots.yml`): di branch, `scripts/ci/snapshots.ts stale` menghapus snapshot Linux yang versi Windows-nya berubah dibanding `main`, E2E jalan dengan `--update-snapshots=missing` (di `main`: `none`, snapshot hilang = gagal), tiap bagian mengunggah snapshot Linux baru sebagai artifact `snapshots-linux-<n>`, lalu job `recheck` merender ulang spec terkait dari awal di mesin lain dan membandingkannya (dibagi **8 mesin** `--shard`, karena perangkat baru yang menambah baseline bisa membuat hampir semua snapshot Linux dibuat ulang: satu mesin sempat melewati batas 45 menit, 2026-12-03). AI menjalankan `npm run snapshots:pull <run-id>` (unduhan artifact ±85 MB diberi batas waktu 20 menit, P1B-05h), menilai gambarnya, lalu meng-commit-nya **tanpa perubahan lain** supaya job `reuse` mengenalinya. Bot CI tidak pernah push ke repo.
- Pembagian E2E (P1B-05i): tiap bagian menjalankan `node scripts/ci/shards.ts plan <n> 16` yang membagi semua tes menurut `e2e/durations.json` (tes terlama dulu ke bagian teringan; tes baru memakai median) lalu `--test-list`; tanpa data durasi → `--shard` biasa. Tiap bagian mengunggah laporan JSON sebagai artifact `e2e-timing-<n>`; AI memperbarui datanya dengan `npm run durations:pull <run-id>` (di commit biasa, bukan commit snapshot). E2E lokal memakai **3 worker** (`workers: CI ? 1 : 3`), dan `npm run build:test` memakai ulang `dist-test/` kalau hash sumbernya sama (`scripts/build-test.ts`).
- GitHub Secrets (diset oleh `npm run setup`, nilai lewat stdin): `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `VERCEL_AUTOMATION_BYPASS_SECRET`.
- Kalau deploy production gagal smoke test → AI melakukan rollback (`vercel rollback`) lalu lapor.

- **Kuota penyimpanan Actions (2026-12-09)**: hanya repo **privat** yang dihitung ke kuota penyimpanan akun (artifact + cache). Semua artifact CI disimpan **3 hari** saja (`retention-days: 3`): snapshot Linux & durasi langsung ditarik setelah run selesai, laporan Playwright hanya untuk diagnosa. Artifact & cache lama di repo arsip privat `highland-days-lama` (±18 GB) dihapus lewat API setelah email peringatan 90%. Sebelum repo game dijadikan privat (P16-09b), cek ulang ukuran artifact aktif (`gh api repos/{owner}/{repo}/actions/artifacts`).

## 7. Keamanan
- `.env.local`, `.envrc` (kalau berisi nilai), `.vercel/`, `supabase/.temp/` masuk `.gitignore`.
- Pasang **secret scanning** sebelum commit (`gitleaks` via pre-commit hook). Commit diblok kalau ada token.
  - Implementasi (P0-10a): hook native `.githooks/pre-commit` (tanpa husky) diaktifkan lewat `core.hooksPath` lokal oleh `npm install` (script `prepare`) dan `npm run tools`. Biner gitleaks di `.tools/` (gitignore). Kalau gitleaks tidak ada, commit **ditolak** (gagal tertutup, bukan dilewati).
  - Fixture tes yang butuh pola token dirakit saat runtime (`'gh' + 'p_' + …`), jangan ditulis sebagai literal.
- Saat menampilkan konfigurasi, AI **wajib** menyamarkan nilai (`ghp_****abcd`).
- Token kedaluwarsa → `npm run doctor` memberi tahu token mana yang perlu diperbarui.
- `SUPABASE_SERVICE_ROLE_KEY` **tidak pernah** dipakai di kode client (dicek oleh lint rule/grep di CI).

## 8. Yang Tetap Harus Dilakukan Manusia
Hal-hal yang memang tidak bisa diwakilkan (kebijakan penyedia layanan):
1. Membuat akun GitHub, Vercel, Supabase, dan penyedia TURN (sekali).
2. Membuat token (§4) dan mengisinya di `.env.local`.
3. Mengonfirmasi akun mana yang dipakai proyek ini (pertanyaan dari P0-00).
4. Verifikasi email/2FA kalau diminta penyedia.

## 9. Kerja di 2 Perangkat (P1B-05f, ADR-036)
User bekerja **bergantian** di laptop (saat di luar) dan PC (saat di rumah), **tidak bersamaan**. GitHub adalah titik temu; tiap perangkat punya salinan lokal lengkap.

| Yang disinkron | Ke mana | Kapan |
|---|---|---|
| Kode, TODO, docs | repo game `highlanddays/highland-days` | awal sesi: `npm run sync` (hook `SessionStart`); sebelum pindah: `npm run sync:save` (hook `SessionEnd` + manual) |
| Memori Claude (`~/.claude/projects/<folder>/memory`) | repo **private** `highlanddays/highland-days-memori` | awal sesi, saat simpan, dan **tiap file memori ditulis** (hook `PostToolUse` Write/Edit) |
| `.env.local` | repo **private** `highlanddays/highland-days-rahasia` (salinan di `~/.highland-days/rahasia/env.local`) | awal sesi & saat simpan |

Riwayat repo game ditulis ulang bersih pada 2026-12-09 (P1C-03, ADR-043). Salinan lama yang belum dibersihkan hanya ada di arsip privat `highland-days-lama`, `highland-days-lama-memori`, `highland-days-lama-rahasia` (dihapus setelah token punya scope `delete_repo`) dan cadangan lokal `~/.highland-days/backup/`. Klon lama dari sebelum tanggal itu tidak boleh di-push lagi: hapus lalu `git clone` ulang.

Aturan `npm run sync` (`scripts/sync.ts`, logika murni `scripts/lib/sync.ts`):
- Tidak pernah menimpa: ada perubahan lokal belum di-commit, atau lokal & GitHub sama-sama maju → hanya melapor.
- Bersih & tertinggal → fast-forward. Branch fitur yang sudah masuk `main` → kembali ke `main` terbaru. Di `main` dan ada **satu** branch kerja belum selesai di GitHub (mis. disimpan dari perangkat lain) → pindah ke branch itu; lebih dari satu → lapor.
- Melapor task `[~]` di TODO.
- `.env.local`: ikut sisi yang berubah sejak sinkron terakhir (hash disimpan lokal); dua-duanya berubah → lapor bentrok, tidak ada yang ditimpa. Sebelum push memori/rahasia, script memastikan repo tujuan **private** (`gh api … .private`); kalau tidak → push ditolak.
- `npm run sync:save`: commit semua perubahan sebagai `wip: … [skip ci]` (di `main` → otomatis pindah ke `feat/<task [~]>`), lalu push. CI tidak jalan untuk commit WIP; commit berikutnya yang menjalankan CI.

Snapshot Windows **per perangkat**: nama file `…-win32-<hostname>.png` (GPU beda → piksel beda). `npm run verify`/`verify:desktop`/`verify:full` lebih dulu menjalankan `node scripts/ci/snapshots.ts device`: baseline perangkat ini yang lebih tua dari versi **perangkat Windows lain** untuk snapshot yang sama (tampilan sudah sengaja diubah di sana) dihapus lalu dibuat ulang saat E2E, hanya untuk proyek yang dijalankan (`verify`: desktop + snapshot khusus HP; `verify:desktop`: desktop; `verify:full`: semua). Snapshot Linux tidak dipakai sebagai patokan karena selalu dibuat CI **menyusul** perubahan Windows: dulu commit snapshot Linux membuat semua baseline perangkat pembuatnya dianggap basi (P1B-05h: 114 baseline terhapus, sebagian HP tanpa dibuat ulang). Pembanding resmi tetap Linux di CI.

### Checklist perangkat kedua (sekali saja)
1. Pasang **Node.js 24**, **Git for Windows**, **GitHub CLI**, **VS Code** + ekstensi **Claude Code**.
2. `gh auth login` → akun **buahbatu** (lewat browser).
3. `git clone https://github.com/highlanddays/highland-days` ke `Desktop\it\Highland Days` (path sama dengan laptop memudahkan, tapi tidak wajib).
4. Di folder proyek: `npm ci` → `npm run sync` (mengambil `.env.local` & memori) → `npm run setup` (git config lokal, gitleaks, login Vercel per folder, cek) → `npm run doctor`.
5. Buka folder proyek di VS Code, buka Claude Code, ketik "lanjut". Hook berjalan otomatis mulai sesi ini (memori aktif mulai sesi kedua kalau baru diambil).
6. Baseline snapshot Windows perangkat ini dibuat otomatis saat E2E pertama (`missing`), lalu ikut di-commit bersama task berikutnya.
