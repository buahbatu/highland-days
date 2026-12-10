# ✅ TODO — Roadmap Highland Days

> **Aturan wajib** (detail di `AGENTS.md` §3–4):
> 1. Kerjakan **berurutan**, **1 task** sekaligus.
> 2. Sebelum mulai: ubah `[ ]` → `[~]` + `🟡 YYYY-MM-DD`.
> 3. Setelah selesai & terverifikasi (lint, typecheck, test, build): ubah ke `[x]` + `✅ YYYY-MM-DD · catatan singkat`.
> 4. **Update tabel Progres** di bawah + tambah entri di `CHANGELOG.md`.
> 5. Blocked → `[!]` + alasan. Dibatalkan → `[-]` + alasan.
> 6. Task terlalu besar → pecah jadi `Pn-xxa`, `Pn-xxb`.
> 7. Ide baru → taruh di **💡 Backlog Ide**, jangan langsung dikerjakan.
> 8. **Kriteria selesai fase dibuktikan dengan tes otomatis yang dijalankan AI** (`e2e/<fase>.spec.ts`), bukan dicek manual oleh user.
> 9. **Jangan minta user melakukan langkah manual** yang bisa dikerjakan lewat CLI/script. User hanya mengisi token di `.env.local` (`docs/51`).

**Legenda**: `[ ]` belum · `[~]` dikerjakan · `[x]` selesai · `[!]` blocked · `[-]` batal
**Ref** = nomor dokumen di `docs/` (misal `12` = `docs/12-pertanian-peternakan.md`)

---

## 📊 Progres per Fase

| Fase | Nama | Versi | Selesai | Total | Status |
|---|---|---|---|---|---|
| P0 | Setup Proyek & Otomasi | v0.1 | 16 | 16 | ✅ |
| P1 | Fondasi Dunia 2.5D & Gerak | v0.1 | 27 | 27 | ✅ |
| P1B | Fondasi Dunia Baru (grafik realistis PBR, medan mulus, pulau) | v0.1 | 84 | 89 | 🟡 |
| P1C | Rancang Ulang: Game Publik Satu Dunia | v0.1 | 7 | 7 | ✅ |
| P2 | Waktu, Cuaca & Save Lokal | v0.1 | 7 | 11 | 🟡 |
| P3 | Pertanian, Ternak & Inventory | v0.2 | 0 | 12 | ⬜ |
| P4 | Ekonomi, Toko & Karier Dasar | v0.2 | 0 | 8 | ⬜ |
| P5 | Akun Publik & Server Dunia | v0.3 | 0 | 11 | ⬜ |
| P6 | Dunia Online Bersama (MMO ringan) | v0.3 | 0 | 11 | ⬜ |
| P6B | Keamanan, Komunitas & Backoffice | v0.3 | 0 | 9 | ⬜ |
| P7 | Karakter & Outfit | v0.4 | 0 | 9 | ⬜ |
| P8 | HP, NPC, Dialog & Quest | v0.5 | 0 | 13 | ⬜ |
| P9 | Kebutuhan, Mood & Hubungan | v0.6 | 0 | 12 | ⬜ |
| P10 | Aktivitas | v0.7 | 0 | 12 | ⬜ |
| P11 | Voice | v0.8 | 0 | 7 | ⬜ |
| P12 | Kendaraan & Peta Bandung | v0.9 | 0 | 10 | ⬜ |
| P13 | Properti, Kredit & Pernikahan | v0.10 | 0 | 15 | ⬜ |
| P14 | Keluarga & Anak | v0.11 | 0 | 9 | ⬜ |
| P15 | Festival, Event & Endgame | v0.12 | 0 | 12 | ⬜ |
| P16 | Polish & Rilis v1.0 | v1.0 | 0 | 11 | ⬜ |
| **Total** | | | **141** | **311** | |

Status: ⬜ belum · 🟡 berjalan · ✅ selesai

## 🧠 Mode Effort (permintaan user, 2026-11-24)
AI menulis mode yang disarankan di baris **⏭️ Berikutnya** setiap laporan, dan mengingatkan user **sebelum** task yang modenya berbeda dari task sebelumnya.

- **🔴 High**: sinkron multiplayer, keamanan/login/rahasia, save & migrasi, inti engine/render, logika uang & kredit, debug CI merah yang membandel.
- **🟢 Medium**: isi konten (item, dialog, NPC, quest), peta prototipe, UI sederhana, docs.

| Fase | Default | Pengecualian 🔴 High |
|---|---|---|
| P1 | 🟢 | P1-04 karakter 3D, P1-04b tampilan PS1, P1-04c pemuat aset 3D, P1-04e bangunan 3D, P1-05 collision, P1-06 kamera |
| P1B | 🔴 | semua (renderer, medan, air, aset, karakter, streaming, performa) |
| P2 | 🟢 | P2-04a Day Tick, P2-04b energi & tidur, P2-07 skema save & migrasi, P2-08 save/load |
| P3 | 🟢 | — |
| P4 | 🟢 | P4-06 karier generik, P4-08 simulasi ekonomi |
| P5 | 🔴 | semua (Supabase, RLS, login, cloud save) |
| P6 | 🔴 | semua (multiplayer) |
| P7 | 🟢 | P7-01 layered sprite, P7-08 sinkron outfit realtime |
| P8 | 🟢 | P8-04 pathfinding & jadwal, P8-05 dialog berkondisi, P8-07 quest engine, P8-09 cutscene sinkron |
| P9 | 🟢 | P9-04 meter hubungan, P9-07 gate event berdua, P9-09 pasangan offline |
| P10 | 🟢 | P10-04 mode foto + Storage, P10-06 gua, P10-10 minigame versus pasangan |
| P11 | 🔴 | kecuali P11-01 (🟢) |
| P12 | 🟢 | P12-01–03 art & map final, P12-05 sistem kendaraan, P12-07 bonceng sinkron |
| P13 | 🟢 | P13-01 kredit, P13-04 dekor realtime, P13-11 aset bersama |
| P14 | 🟢 | — |
| P15 | 🟢 | P15-02 ulang tahun & anniversary (kejutan tersembunyi) |
| P16 | 🟢 | P16-05 optimasi performa, P16-08 E2E & perf di CI, P16-10 rilis |

**Sedang dikerjakan:** -
**Task berikutnya:** P1B-21b (tepi bayangan berkedip), P1B-22 (gerak mulus di HP), P1B-18 (dermaga), P1B-07c (paving segi lima), P1B-08 (karakter VRoid), P2-06 (efek cuaca)

---

## P0 · Setup Proyek & Otomasi
- [x] **P0-00** Deteksi pola akun per folder dari proyek **kelola, prins, shaflow, kis** (tanpa menampilkan rahasia) → ringkas ke user → konfirmasi akun → ADR · Ref: 51 · ✅ 2026-11-23 · pola shaflow (wrapper `scripts/platform.mjs`), akun `buahbatu`, git config lokal, repo public selama dev (ADR-010, ADR-014)
- [x] **P0-01** Init Vite + TypeScript, install Phaser, Preact, zod, idb-keyval, easystarjs, supabase-js · Ref: 01 · ✅ 2026-11-23 · Phaser 4.2.1, Vite 8, TS ~6.0 dipin (ADR-016); typecheck+build hijau, lint/test menyusul P0-03/P0-04
- [x] **P0-02** Buat struktur folder lengkap sesuai arsitektur (folder kosong + `index.ts` placeholder) · Ref: 02 · ✅ 2026-11-23 · 28 sistem + 41 index.ts, `constants.ts` (TILE_SIZE, DEPTH), tes struktur 80 lolos
- [x] **P0-03** tsconfig strict, ESLint (typescript-eslint), Prettier, EditorConfig, script npm · Ref: 01, 03 · ✅ 2026-11-23 · ESLint strictTypeChecked + aturan arsitektur (uji balik 6/6 tertangkap), Prettier, LF
- [x] **P0-04** Vitest + contoh test + script `validate:content` (kerangka) · Ref: 03, 50 · ✅ 2026-11-23 · validator konten zod (ID snake_case, ID unik, file wajib terdaftar), 98 tes lolos; validate:content lewat Vitest (tanpa tsx)
- [x] **P0-05** Konfigurasi Phaser: `pixelArt`, resolusi 640×360, integer scaling, resize handler · Ref: 02, 40 · ✅ 2026-11-23 · zoom integer per pixel FISIK (tajam di DPR 1/1.25/1.5/3, diuji per piksel), resize/rotasi/DPR handler, arcade physics
- [x] **P0-06** Scene Boot → Preload (loading bar) → Title (placeholder) · Ref: 02 · ✅ 2026-11-23 · Boot (validasi konten) → Preload (loading bar) → Title (judul, tagline, versi); i18n id.json + t() ditarik dari P0-08 karena Title butuh teks
- [x] **P0-07** Core: EventBus bertipe, GameState awal, CommandDispatcher, RNG seeded, logger + test · Ref: 02 · ✅ 2026-11-23 · RNG mulberry32 di dalam state, EventBus bertipe, GameState+selectors, dispatcher atomik Immer (patch+rollback), logger dengan redaksi rahasia; 188 tes
- [x] **P0-08** Root Preact overlay di atas canvas + style pixel dasar + font + file i18n `id.json` · Ref: 40 · ✅ 2026-11-23 · overlay Preact sejajar canvas (UI ikut zoom pixel fisik), font Pixelify Sans + Press Start 2P (OFL), panel pixel, toast maks. 3, store UI; diverifikasi screenshot
- [x] **P0-09** Lengkapi `.env.example`, `.gitignore` (personal, `.env.local`, `.vercel/`), `CREDITS.md`, `vercel.json` · Ref: 51, 42, 43 · ✅ 2026-11-23 · env template bertanda rahasia/publik + dijaga tes sinkron docs/51, .gitignore diuji git check-ignore, vercel.json (CI-only, cache /_app immutable, header keamanan)
- [x] **P0-10a** Script `npm run doctor` (cek tools, akun, env per fase, tanpa menampilkan rahasia) + pre-commit `gitleaks` · Ref: 51 · ✅ 2026-11-23 · doctor per fase (11 ok/0 gagal), gitleaks 8.30.1 di .tools (checksum diverifikasi), hook pre-commit menolak token palsu, riwayat 11 commit bersih
- [x] **P0-10b** Script `npm run setup` (git identitas, GitHub repo (public selama dev, ADR-010), Vercel link + env) idempotent · Ref: 51 · ✅ 2026-11-23 · setup 7 ok/0 gagal & idempotent (2x run tanpa perubahan); project Vercel highland-days ter-link (akun buahbatu); doctor 14 ok
- [x] **P0-11** Playwright + test hook `window.__BB__` + smoke E2E + snapshot visual + emulasi HP landscape + `npm run verify` · Ref: 50 · ✅ 2026-11-23 · Playwright 1.64.1, hook __BB__ (tidak ada di build prod), 25 E2E di desktop+Android+iPhone landscape, 6 baseline snapshot dinilai, npm run verify hijau
- [x] **P0-12** GitHub Actions CI (`verify`) + deploy Preview/Production otomatis + smoke test URL + rollback · Ref: 51, 50 · ✅ 2026-11-23 · CI verify+deploy hijau; production https://highland-days.vercel.app; preview terlindungi + smoke via bypass; baseline Linux; rollback dipasang tapi belum pernah terpicu
- [x] **P0-13** Jalankan `npm run setup` end-to-end → push pertama → title screen online di Vercel (dibuktikan smoke E2E ke URL production) · Ref: 51 · ✅ 2026-11-23 · setup e2e 12 ok idempotent; 20 commit & run CI oleh akun buahbatu (global tetap satuteknologi-id); CI hijau 0 warning; smoke production 4/4 + screenshot dinilai
- [x] **P0-16** **Hemat kuota Vercel: aset berat dilayani Cloudflare Pages** (pertanyaan user 2026-12-10: Fast Data Transfer 36 GB / 100 GB per 30 hari; user minta dipindah sekarang, bukan saat rilis): (1) tekstur/model/audio diunggah CI ke proyek Cloudflare Pages `highland-days-aset` (tanpa biaya transfer keluar), game & HTML tetap di Vercel; alamat aset ditanam saat build (`VITE_ASSET_ORIGIN`), service worker ikut menyimpan aset dari asal itu; (2) aset ber-hash `?v=` di-cache 1 tahun `immutable`; (3) smoke test deploy preview hanya desktop, deploy preview dilewati untuk push ringan/hijau; (4) gagal smoke di production → game & aset di-rollback bersama; ADR-047 · Ref: 51, 04, 01 · ✅ 2026-12-11 · aset dari highland-days-aset.pages.dev; smoke preview lolos (header bypass hanya ke Vercel)

**Kriteria selesai P0:** `npm run verify` hijau; push ke `main` otomatis memakai akun proyek ini, lolos CI, dan ter-deploy; smoke E2E ke URL production lolos. User hanya mengisi token di `.env.local`.

---

## P1 · Fondasi Dunia 2.5D & Gerak (ADR-022)
- [x] **P1-00** Migrasi engine ke Three.js: renderer resolusi rendah ala PS1 (render target dari `computeView`, diperbesar integer tanpa blur), scene manager (Boot → Preload → Title), latar judul 3D low-poly, hapus Phaser, test hook & E2E tetap hijau · Ref: 02, 40 · ✅ 2026-11-24 · Phaser → Three.js 0.187: render resolusi rendah ala PS1 + upscale integer, scene manager, layar judul 3D low-poly beranimasi (kamera bergerak), loading/error ke overlay; bundle 357→132 KB gzip
- [x] **P1-01a** Format peta: konvensi layer 3D (Ground, Height, Farmable, Collision, Objects + prop), skema zod, logika murni pembaca peta + test, atlas tekstur tanah placeholder 16px, peta uji `sandbox` · Ref: 10, 42 · ✅ 2026-11-24 · skema zod + parseArea, semua peta divalidasi tes, atlas 16px & sandbox 40×30
- [x] **P1-01b** Pembangun dunia 3D: lantai bertekstur, tebing ketinggian, prop low-poly, `WorldScene`, test hook masuk area, E2E + snapshot · Ref: 10, 02 · ✅ 2026-11-24 · tanah atlas + tebing + prop dari peta, WorldScene, enterArea, ?area=, snapshot dinilai
- [x] **P1-02a** Peta prototipe luar ruang `lembang` & `buahbatu` (kecil) + kit bangunan bervariasi & prop jalanan, daftar area (`AREA_IDS`), generator peta di `scripts/maps/` · Ref: 10 · ✅ 2026-11-24 · kit bangunan + 14 prop, lembang & buahbatu, papan terbaca, AREA_IDS, npm run maps
- [x] **P1-02b** Interior `kos_a` & rumah Pemain B: mode interior (latar gelap, tanpa tanah lanjutan), dinding ruangan, perabot · Ref: 10 · ✅ 2026-11-24 · mode interior, 17 perabot, kos_a & rumah_pemain, keramik/karpet
- [x] **P1-03** Abstraksi input → Action (keyboard dulu) · Ref: 40 · ✅ 2026-11-24 · InputState + rebind + zod, keyboard (code), Tab/Spasi milik game, lepas saat blur
- [x] **P1-04** Entity Player: karakter **3D chibi** (ADR-024/025: Kenney Mini CC0 diwarnai ulang, animasi idle/walk/sprint asli), gerak 8 arah, jalan/lari · Ref: 15 · ✅ 2026-11-24 · karakter 3D Kenney Mini CC0 diwarnai ulang (A & Pemain B), animasi asli, kamera 40°
- [x] **P1-04b** Tampilan dunia ala PS1 (ADR-024): air bercekungan + permukaan transparan beriak, bayangan matahari (shadow map), tanah alami (variasi warna & rotasi tekstur per petak, rumput 3D), poles papan nama · Ref: 42, 10 · ✅ 2026-11-24 · bayangan matahari, air cekung transparan beriak, rumput 3D, tekstur diputar acak
- [x] **P1-04c** Pemuat aset 3D CC0 (ADR-025) + alam & jalan: pohon, pinus, semak, batu, pagar, pot, lampu jalan, tiang listrik (Kenney Nature/City Roads, diwarnai alami) · Ref: 42, 10 · ✅ 2026-11-24 · pohon/pinus/semak/batu/pagar/pot/lampu jalan Kenney CC0 bertekstur pixel, tiang PLN tetap custom
- [x] **P1-04d** Furnitur interior ke Kenney Furniture Kit (CC0) · Ref: 42, 10 · ✅ 2026-11-24 · 13 perabot dari tabel data FURNITURE, tapak tetap, kayu bertekstur papan
- [x] **P1-04e** Bangunan: dibandingkan dengan Kenney City Kit, **user memilih tetap rakitan kode** (lebih Bandung & PS1) lalu dipoles detail khas rumah Indonesia (roster, lisplang, talang, bubungan, kanopi pintu, meteran PLN, teralis, AC) · Ref: 42, 10 · ✅ 2026-11-24 · Kenney City Kit dicoba, user pilih rakitan kode; +roster, lisplang, talang, bubungan, kanopi pintu, meteran, teralis, AC
- [x] **P1-05** Collision berbasis grid & objek + pemain tetap terlihat saat tertutup pohon/bangunan (siluet/memudar) · Ref: 02, 10 · ✅ 2026-11-24 · tabrakan kotak/air/tebing anti-tembus, tangga batu, prop penutup memudar transparan
- [x] **P1-05b** Nyebur ke kolam (permintaan user): air dangkal bisa dimasuki (gerak melambat, karakter terendam sebagian), efek cipratan saat masuk, karakter tampak basah, tetesan air jatuh dari pakaian setelah naik ke darat (beberapa detik); air dalam tetap tidak bisa dimasuki · Ref: 10, 40 · ✅ 2026-11-24 · tepi kolam dangkal (×0,5), cipratan + riak, basah & mengering, tetesan; tengah kolam tetap dalam
- [x] **P1-05c** Lompat (permintaan user 2026-11-24): tombol lompat, animasi & lengkung lompatan, bisa melompati rintangan rendah/naik tepian rendah sesuai aturan tabrakan; tombol diputuskan bersama user (Spasi kini dipakai alat) · Ref: 40, 15 · ✅ 2026-11-24 · tombol B (Dekor → G), lengkung 0,55 dtk/0,6, animasi jump Kenney, naik tepian rendah saat melayang
- [x] **P1-06** Kamera 2.5D miring ala Back to Nature: follow pemain, batas peta, **zoom in/out**, **putar & geser kamera** (pan/arahkan sudut pandang, permintaan user 2026-11-24; kamera kembali mengikuti pemain) (diputuskan user: scroll/cubit/`+` `-` = zoom, Q/R putar, klik kanan seret = geser) · Ref: 40 · ✅ 2026-11-24 · follow halus, batas peta, zoom scroll/+−/cubit, putar Q/R, geser klik kanan, WASD relatif kamera
- [x] **P1-07** Sistem interaksi: deteksi objek terdekat + prompt "E ..." · Ref: 10, 40 · ✅ 2026-11-25 · objek terdekat+di depan, prompt [E] melayang (pindah ke atas kepala bila objek di depan), log interaksi; tombol: lompat Spasi, alat C
- [x] **P1-08** Kotak dialog Preact (typewriter, pilihan, potret placeholder, log) · Ref: 40, 18 · ✅ 2026-11-25 · bingkai ornamen, teks mengetik, pilihan (keyboard/angka/klik), riwayat L, papan Kebun Warga bisa dibaca
- [x] **P1-09** Transisi area (pintu & tepi peta) + fade + spawn point · Ref: 10 · ✅ 2026-11-25 · pintu (E) & tepi (otomatis) + fade, area belum ada → pesan ramah, index.json peta
- [x] **P1-10** Kontrol sentuh: joystick virtual + tombol aksi (deteksi portrait + layar penuh HP sudah dikerjakan lebih awal, ADR-020) · Ref: 40 · ✅ 2026-11-25 · joystick melayang analog (penuh = lari), tombol A/B/Lompat, prompt "A", sembunyi saat dialog
- [x] **P1-10b** Redesain kontrol sentuh (masukan user 2026-11-25: desain jelek): gaya **modern transparan** (lingkaran gelap tembus pandang, garis putih tipis, ikon), joystick **tetap di tempat** & lebih besar, tidak mepet tepi (safe area), tombol ikon: Aksi (besar), Lompat, Lari (tahan), Alat; **pindah otomatis**: HP/tablet/iPad tampil, desktop tidak, laptop sentuh/iPad+keyboard ikut input terakhir · Ref: 40 · ✅ 2026-11-25 · gaya kaca transparan + ikon, joystick tetap, tombol Aksi/Lompat/Lari/Alat, tampil otomatis sentuh ↔ keyboard/mouse
- [x] **P1-11** Mode debug `?debug=1` (FPS, collision, grid) · Ref: 50 · ✅ 2026-11-25 · panel FPS/draw call/posisi + overlay Grid & Kolisi (bisa dimatikan), terkunci di Production
- [x] **P1-12** Kontur tanah **campuran** (keputusan user 2026-11-25): lereng landai halus untuk bukit/lembah + undakan/tebing bertingkat; kolisi & tinggi pemain mengikuti lereng, petak ladang tetap datar · Ref: 10 · ✅ 2026-11-25 · objek `hill` (bukit/lembah landai) di atas undakan, lereng ber-facet, aturan datar dites; bukit di Lembang & sandbox
- [x] **P1-13** Air terjun & sungai antar-ketinggian: air jatuh dari tebing ke kolam, percikan & riak, (suara gemericik menyusul sistem audio) · Ref: 10, 42 · ✅ 2026-11-26 · permukaan air per tingkat, objek `waterfall` (tirai, bibir, buih, riak, kabut), curug 2 tingkat Lembang, sungai keluar peta + alur di luar peta, dinding batu tepi dataran tinggi
- [x] **P1-13b** Jembatan (permintaan user 2026-11-25): prop jembatan kayu & beton (pagar, papan, tiang) yang bisa dilewati di atas air, otomatis di tempat jalan/path memotong sungai; Lembang dapat sungai kedua yang memotong jalan utama + jembatannya · Ref: 10, 42 · ✅ 2026-11-26 · objek `bridge` kayu/beton, lantai otomatis, pagar = kotak tabrakan; sungai kedua Lembang + jembatan kayu di jalan utama; jembatan beton sandbox
- [x] **P1-14** Jalan aspal bertekstur (masukan user 2026-11-25: jalan tampak hitam/biru polos): aspal abu hangat dengan butiran, retak & tambalan, **marka** (garis tengah putus-putus, garis tepi), trotoar + kanstin; rapikan pita kebiruan di luar batas peta Buahbatu · Ref: 42, 10 · ✅ 2026-11-25 · objek `road` jadi lapisan 3D (aspal berbutir+retak+tambalan, marka, kanstin belang), jalan berlanjut ke luar peta; cache lama sudah beres di sisi user
- [x] **P1-09b** Transisi & interior lebih jelas (masukan user 2026-11-25): layar transisi menampilkan nama tempat + animasi loading (bukan biru tua polos); **preload peta tetangga** supaya pindah area hampir instan; di dalam ruangan **pintu keluar mudah ditemukan** (kusen + keset + penanda panah bercahaya) & dinding depan tampil rendah supaya batas ruangan terbaca · Ref: 10, 40 · ✅ 2026-11-25 · kartu "Menuju… <tempat>" + titik loading, preload peta tetangga, prop `exit_door` (kusen, keset, panah bercahaya) + dinding depan rendah
- [x] **P1-15** Logo judul game (permintaan user 2026-11-25): logo pixel-art original bernuansa game bertani jadul (huruf melengkung krim-kayu, papan "STORY" bergantung, stroberi/daun/bunga, kilau), animasi masuk memantul + goyang pelan, karakter A & Pemain B (model 3D asli) idle di layar judul, "Tekan tombol apa saja" berkedip; bukan tiruan logo game lain · Ref: 40, 42 · ✅ 2026-11-25 · logo HTML/CSS + sprite pixel (huruf bergelombang, papan STORY berayun, stroberi/bunga/kilau/kupu-kupu), karakter 3D asli idle, tekan/ketuk untuk mulai → Buahbatu

**Kriteria selesai P1:** bisa jalan di Lembang, masuk/keluar kos, ngobrol dengan papan (dialog), main di HP & laptop.

---

## P1B · Fondasi Dunia Baru (ADR-030/031/032, grafik ADR-039)
Rumusan user (2026-11-26): **gameplay HM Back to Nature + The Sims & GTA + grafik Animal Crossing NH**; dunia mulus bukan Minecraft; satu pulau tanpa loading. **Revisi grafik (user, 2026-12-05): realistis penuh (PBR)**, "grafik bagus real nyata, bukan cacat, tumbuhannya juga real nyata", tetap ringan di HP, game baru mulai setelah aset terunduh (layar "Mengunduh aset game"); karakter **karikatur tapi lebih nyata, tubuh lengkap** (P1B-06d, P1B-06e, P1B-07, P1B-08).

- [x] **P1B-01** ADR & rencana: arah grafik ACNH, medan bebas grid, dunia pulau; update docs `00`, `01`, `02` §9, `04`, `10`, `42`; ukur performa awal · Ref: 00, 02, 04 · ✅ 2026-11-26 · ADR-030/031/032 (+ADR-033 konten personal), docs 00/01/02/10/42/43 & AGENTS; ukur awal: Buahbatu 1.092 draw call; parser ID task kenal P1B
- [x] **P1B-02a** Renderer inti: resolusi penuh + AA, tingkat kualitas otomatis (Rendah/Seimbang/Tinggi; mode Retro dihapus atas keputusan user), resolusi dinamis, filter tekstur halus, bayangan PCF, penggabungan geometri statis (Buahbatu 1.092 → 266 draw call) · Ref: 04 (ADR-030) · ✅ 2026-11-26 · resolusi penuh + AA, tingkat Rendah/Seimbang/Tinggi + resolusi dinamis, filter halus, penggabungan geometri (Buahbatu 1.092→266 draw call); E2E tahan FPS rendah, CI 1 worker
- [x] **P1B-02b** Cahaya & efek: langit gradasi, kabut atmosferik, bayangan lembut, SSAO, bloom, tilt-shift, color grading per jam · Ref: 04 (ADR-030) · ✅ 2026-11-26 · cahaya 7 titik kunci per jam, kubah langit, kabut menyatu cakrawala, PCF lembut, pipeline lazy (MSAA+SSAO n8ao+tilt-shift+bloom+grading) per tingkat; jam dari `?hour=` sampai P2-03
- [x] **P1B-02c** Lengkung dunia Kuat/Halus/Mati (3 render pembanding, default Halus) + pengaturan grafis di UI · Ref: 04 (ADR-030) · ✅ 2026-11-26 · user pilih Halus; shader lengkung (bayangan & logika datar, interior datar), geometri panjang dipecah 2 m, menu ⚙ Kualitas/Efek/Lengkung tersimpan & langsung berlaku; + perbaikan logo judul saat animasi
- [x] **P1B-02d** Sistem audio dasar + pengaturan suara (permintaan user): WebAudio dengan saluran Musik / Efek suara / Suasana, tab **Suara** di menu ⚙ (on/off + volume, tersimpan), efek suara & suasana CC0 (gemericik air & air terjun, langkah kaki, klik UI); audio lengkap tetap P16-01 · Ref: 40, 41 · ✅ 2026-11-27 · WebAudio 3 saluran + Master, tab Suara (tersimpan), langkah 6 permukaan, gemericik sungai/curug by jarak, klik UI; OGG+M4A; aset CC0/CC BY di CREDITS
- [x] **P1B-02e** Musik bawaan bernuansa Harvest Moon BTN (permintaan user): musik bebas lisensi (CC0/CC-BY) gaya game bertani jadul yang hangat untuk layar judul, siang, malam & tiap musim, crossfade antar suasana; contoh didengar & disetujui user dulu, kredit di CREDITS.md. Lagu asli BTN (berhak cipta) tidak dimasukkan ke repo/build · Ref: 41 · ✅ 2026-11-27 · 5 lagu CC0/CC BY (judul kotak musik, pagi/siang ×2, sore, malam) stream + crossfade mengikuti jam; + air diam = riak tenang (kolam taman)
- [x] **P1B-02f** Kamera & petunjuk kontrol (masukan user 2026-11-27: "kamera gabisa di-rotate"): **putar kamera dengan mouse** (seret tombol tengah / Ctrl + seret kiri), **petunjuk kontrol** singkat yang muncul sekilas saat masuk dunia & bisa dibuka lagi (Q/R putar, scroll zoom, seret geser, Spasi lompat, E aksi; versi sentuh: dua jari putar/zoom); interior tetap terkunci + petunjuknya menyesuaikan · Ref: 40 · ✅ 2026-11-28 · putar mouse (tengah / Ctrl+seret), petunjuk kontrol sekali per sesi + tombol ? (keyboard/sentuh, interior terkunci); + layar penuh HP tanpa peringatan
- [x] **P1B-03a** Pipeline tekstur + tanah: generator tekstur lukis tileable 512 px + **normal map** + **roughness** untuk semua jenis tanah; shader tanah PBR dengan UV dunia (tidak berulang per kotak) & perpaduan halus antar jenis (dipakai lagi P1B-04) · Ref: 42 · ✅ 2026-11-29 · 14 lapisan tanah lukis 512 px (albedo+normal+roughness, WebP ±1,3 MB) dari kode, texture array + UV dunia + perpaduan halus organik; atlas tanah pensiun
- [x] **P1B-03b** Material prop & bangunan resolusi tinggi + normal/roughness (kayu berserat, bata, plester, genteng, seng, bambu, kulit pohon, daun, batu, trotoar, dll.) tanpa menambah draw call · Ref: 42 · ✅ 2026-11-29 · 15 permukaan lukis 512 px (albedo+normal+roughness) dimuat sekali, TEX.* otomatis PBR, merge ikut normal/roughness (draw call tetap); detail kecil → P1B-07
- [x] **P1B-03c** Air hidup (masukan user 2026-11-29: "air sungai dibikin seperti ngalir, ga diem"): material air PBR ber-**normal map** & **kilau** matahari, **sungai mengalir searah arus** (medan arus per kotak dari hulu/curug ke hilir, riak & buih terbawa arus), kolam/kubangan tetap tenang (riak pelan); bentuk sungai baru tetap P1B-05 · Ref: 42, 10 · ✅ 2026-11-29 · medan arus per petak (hulu/curug → muara), flow map riak + buih memanjang searah arus, kolam diam beriak pelan, air PBR normal map + kilau + pantulan langit
- [x] **P1B-03d** Shading lembut + rim light (pendar tepi ala ACNH) pada bangunan, prop & karakter · Ref: 42 · ✅ 2026-11-29 · wrap lighting difus (spekular tetap fisik) + rim light warna cakrawala/matahari per jam, redup malam & interior; tanah & air tanpa rim; pantulan langit air dikurangi
- [x] **P1B-03e** Font UI bersih & mudah dibaca (pixel hanya aksen/logo) · Ref: 40 · ✅ 2026-11-30 · user pilih Nunito (teks) + Fredoka (judul), teks dirender halus & ±12% lebih besar; pixel hanya logo, papan STORY & tutup tombol
- [x] **P1B-04a** Medan mulus (1/4) · heightfield & API logika: medan = **heightfield sel 0,5 m** (tinggi + jenis tepi), sampling halus & kemiringan; `elevation`/`standHeight`/`walkLevel`/`bodyBlocked` membaca heightfield; **lereng bisa didaki (melambat saat menanjak)**, terlalu curam = tidak bisa; **gelombang alami kecil & besar di seluruh tanah** (user: tidak boleh ada yang flat), ladang & tapak bangunan hanya dilandaikan; sementara dibangkitkan dari peta `.tmj` (undakan petak → lereng rumput, petak tebing → tebing batu) · Ref: 04 (ADR-031), 10 · ✅ 2026-11-30 · heightfield 0,5 m dari .tmj (tepi dataran utuh, lereng ke petak bawah, tebing curam bertekstur batu), gelombang 2 skala diredam di ladang/jalan/bangunan/air/tepi peta, `relief` per peta, menanjak melambat; aturan lewat belum diubah (04d)
- [x] **P1B-04b** Medan mulus (2/4) · mesh medan halus dari heightfield (tanpa undakan kotak), perpaduan material (shader P1B-03a), lereng curam otomatis jadi **tebing batu alami**, tepi air & pinggir peta menyatu, tetap dalam anggaran draw call/segitiga · Ref: 04 (ADR-030/031), 42 · ✅ 2026-11-30 · lereng curam dipecah 3×3 & bergelombang tanpa retak, batu memudar ke rumput, batu triplanar berlapis; tepi air basah & dasar makin gelap; pinggir peta = medan PBR lanjutan + perbukitan (jalan/sungai tetap rata); air muara ikut lengkung dunia; ≤ 40 rb segitiga & 2 mesh/area, render software Lembang 2.780→500 ms/frame
- [x] **P1B-04c1** Medan mulus (3a/4) · **format dunia vektor** (zod, `src/world/vector/`): dataran poligon + tinggi + jenis tepi (lereng/tebing), bukit/lembah, kolam poligon bertepian landai, jalan/setapak (garis + lebar + material), ladang, zona bunga, tabrakan & objek; geometri (jarak bertanda poligon/garis); **pemanggang murni** → heightfield 0,5 m (gelombang alami tetap), splat per titik 0,5 m, grid logika 1 m (jenis tanah, tingkat, bisa ditanami), potongan chunk 64 m + serialisasi ringkas; unit test · Ref: 04 (ADR-031), 10 · ✅ 2026-11-30 · skema zod 7 bentuk + objek, pemanggang murni (heightfield via bakeHeights, splat 2 lapis/titik, grid logika 1 m, chunk 64 m base64) + loadBaked; 20 unit test; belum dipakai peta (04c2)
- [x] **P1B-04c2** Medan mulus (3b/4) · `npm run world` (`scripts/world/`) + sumber **sandbox** vektor (posisi fitur tetap, bentuk organik); runtime memuat hasil panggang (heightfield & mesh membaca splat), `.tmj` sandbox pensiun; Buahbatu/Lembang menyusul P1B-10; semua E2E sandbox hijau · Ref: 04 (ADR-031), 10 · ✅ 2026-12-01 · sandbox vektor (`scripts/world/`), runtime baca `world/<id>.json` (heightfield + splat), air kolam ikut lengkung, `.tmj` sandbox dihapus; E2E desktop 124 hijau + snapshot Win/Linux diperbarui
- [x] **P1B-04d1** Medan mulus (4a/4) · **kontur campuran bisa/tidak dilewati** (user: jangan semua tidak bisa dilewati = cacat): aturan gerak jelas (lereng landai didaki, undakan rendah ≤0,85 m (dipakai 0,7 m) hanya bisa dilompati, tebing batu ≥1 m tidak bisa dipanjat walau melompat), dataran vektor bertepi campuran (lereng rumput + tebing batu di spot tertentu), sandbox memakai kontur campuran, **tes otomatis semua dataran terjangkau dari titik awal** (semua peta) · Ref: 04 (ADR-031), 10 · ✅ 2026-12-01 · pita tebing dipanggang (`grid.ledges`) + aturan lompat (`bodyBlocked` lift), tepi dataran campuran (`edges`), `reach.ts` + tes semua peta terjangkau; sandbox lereng/tebing/teras 0,7 m, Lembang +4 tangga & jembatan curug
- [x] **P1B-04d2** Medan mulus (4b/4) · grid hanya tampil (overlay halus mengikuti medan) saat pegang alat/benih/mode dekor · Ref: 04 (ADR-031), 10 · ✅ 2026-12-01 · overlay shader 1 mesh menempel heightfield (garis AA, pudar radius 4 m), petak sasaran hijau/merah per alat/benih/dekor, tombol G = mode dekor; alat & benih disambung P3-03/04
- [x] **P1B-05h** Tes sekali jalan hijau (keputusan user 2026-12-03, urutan dimajukan sebelum P1B-04e; tanpa menurunkan kualitas tes): tidak ada kegagalan "palsu" dari alur tes. (1) baseline snapshot yang baru dibuat di perangkat ini dilaporkan "dibuat", bukan gagal; (2) `verify` merapikan format (Prettier) otomatis sebelum lint; (3) perubahan kode render/dunia ikut menjalankan snapshot khusus HP (mis. kontrol sentuh) di lokal, sehingga CI selalu tahu tampilan mana yang sengaja berubah; (4) tes goyah yang ditemukan dicari akar masalahnya (contoh: `sync.int` di P1B-05f); bukti: `verify` lalu CI hijau sekali jalan pada perubahan tampilan · Ref: 50, 51 · ✅ 2026-12-03 · `scripts/e2e.ts` (baseline baru "dibuat" + cek ulang), format otomatis, snapshot HP saat tampilan berubah, aturan basi per perangkat diperbaiki (dulu 114 baseline terhapus), toast ikut jam game; verify 1× hijau, CI 47020959459 hijau (sisa retry → P1B-05i)
- [x] **P1B-05i** Percepat tes & deploy tahap 2 (keputusan user 2026-12-03, sesudah P1B-05h & sebelum P1B-04e; **tanpa mengurangi tes, perangkat, isolasi, atau gerbang CI sebelum Production**): (1) bagian E2E CI dibagi menurut **durasi nyata** run sebelumnya (sekarang timpang 5,5–14,7 menit) → target CI ±9–10 menit; (2) E2E lokal **3–4 worker paralel** (aman karena jam tes dikendalikan, kestabilan snapshot dibuktikan dulu); (3) build tes dipakai ulang bila sumber tidak berubah (hash); (4) akar masalah tes tersangkut 60 dtk saat membuka browser (Backlog 2026-12-03) diperbaiki, termasuk temuan P1B-05h di run 47007002760: tangkapan snapshot Lembang >60 dtk, `river` habis waktu 60 dtk, `dialog` (jam dinding, bukan jam manual) habis 20 dtk di bagian CI yang lambat (run 47020959459, 14,3 menit); dugaan: saat jam manual, loop rAF tetap merender tiap frame di SwiftShader dan merebut thread utama dari perintah tes; bukti: durasi sebelum/sesudah dicatat di laporan · Ref: 50, 51, 04 (ADR-034/035) · ✅ 2026-12-03 · ADR-037: E2E desktop lokal 6,4→3,4 mnt, langkah tes/bagian CI 5,3–15,4→3,1–5,2 mnt, retry 9→0/run, total run 18,6→15,1 mnt (sisa: mesin tertahan apt/checkout)
- [x] **P1B-04e** Ladang rapi (masukan user 2026-12-03: "ini tuh cacat"): tepi tanah olah **tegas & rapi** (bukan luntur buram ke rumput), tanpa **lempengan/undakan cokelat** yang menyembul di luar ladang (perataan petak ladang menyatu mulus dengan relief sekitar), rumput & pagar pas di tepi; tes E2E + snapshot · Ref: 10, 12 · ✅ 2026-12-03 · bedengan terpisah (mesh `field-beds`, naik 5 cm, tepi miring 12 cm), splat tak lagi mengecat ladang, rumput sampai tepi, grid ikut naik; E2E `field.spec` + 2 snapshot
- [x] **P1B-05a** Air lengkung (1/3) · **sungai vektor**: bentuk `river` (garis lengkung halus, lebar & kedalaman per titik, urutan hulu → hilir), dipanggang jadi alur bertepian landai + grid logika air + **arus per petak mengikuti kelokan**; validasi **tidak buntu** (hilir berakhir di tepi peta, kolam/danau, atau sungai lain); kolam/danau bentuk bebas tetap `pond`; sandbox diberi sungai berkelok · Ref: 04 (ADR-031), 10 · ✅ 2026-12-01 · bentuk `river` (Catmull-Rom, lebar/dalam per titik), alur & arus per petak dipanggang, hilir buntu ditolak, dalam/dangkal dari kedalaman sungguhan (`WATER.deep`); sandbox sungai timur → jembatan → kolam → selatan
- [x] **P1B-05b** Air lengkung (2/3) · **mesh & shader air ACNH**: permukaan air mengikuti bentuk (sel 0,5 m, bukan petak), warna dangkal toska → dalam biru dari kedalaman, buih tepi garis air, kilau, pantulan langit, riak · Ref: 42, 10 · ✅ 2026-12-01 · mesh air 2×2 sel/petak + muara dipecah melintang, `aDepth` & arus halus bilinear; shader toska→biru, dangkal bening, bibir & pita buih bergerak, kilau berkelip (redup malam); perbaiki alur muara barat/timur yang tak tergambar
- [x] **P1B-05c1** Air lengkung (3a/3) · **jembatan di sistem baru** + **jembatan kayu melengkung** ke atas (permintaan user, mis. jembatan Lembang): dek berbentuk busur & tinggi pijakan pemain ikut lengkungan (tetap bisa didaki), model papan/pagar/tiang mengikuti busur; jembatan **otomatis** di jalan vektor yang memotong sungai · Ref: 04 (ADR-031), 10 · ✅ 2026-12-02 · `deckAt` busur sin, `archOf` dibatasi `maxSlope`, model papan/pagar/tiang mengikuti busur (juga Lembang); `autoBridges` di pemanggang (kayu/beton + pagar), sandbox pakai jembatan otomatis
- [x] **P1B-05c2** Air lengkung (3b/3) · **curug di sistem baru**: curug otomatis di titik sungai vektor yang turun lewat tebing (sungai yang melewati lereng ditolak), contoh di sandbox · Ref: 04 (ADR-031), 10 · ✅ 2026-12-02 · `autoWaterfalls` di pemanggang (arah & lebar dari sungai, batas petak), turunan lewat lereng ditolak, petak tepian air hanya dari tingkat yang sama (air atas tak melayang); sandbox dataran timur + curug kecil
- [x] **P1B-05e1** Percepat & stabilkan tes (1/2, urutan ditukar sebelum 05d atas keputusan user 2026-12-02: tes goyah karena bergantung waktu nyata menggagalkan CI bergantian) · **jam tes yang dikendalikan**: mode jam manual di engine + `advance(detik)` (langkah dt tetap, tanpa menunggu render), helper E2E `hold`/`step`; semua tes yang menahan tombol lalu menunggu/poll waktu nyata diubah ke langkah waktu terkendali; bukti: jumlah tes & isi pengecekan sama, snapshot identik, E2E lengkap hijau 3× berturut-turut + CI hijau tanpa jalan ulang · Ref: 50 · ✅ 2026-12-02 · engine.setManual+advance, helper e2e/clock.ts, 15 spec dikonversi; tes 445 sama, snapshot identik, unit 989 + E2E desktop hijau
- [-] **P1B-05e2** Percepat & stabilkan tes (2/2) · game dibuka **sekali per file tes** (fixture per worker + reset state lewat test hook, tetap terisolasi), E2E ±40–50% lebih cepat; bukti sama seperti 05e1 · Ref: 50 · ❌ 2026-12-02 · dibatalkan atas keputusan user: berbagi halaman antar tes mewarisi state (±30 state WorldScene, audio unlock) → isolasi tidak terjamin; kecepatan dikejar lewat 05d
- [x] **P1B-05d** Percepat alur tes → deploy (permintaan user 2026-12-01: **tanpa menurunkan kualitas sama sekali**; gerbang tetap: semua E2E 4 perangkat hijau di CI sebelum Production): (1) main **tidak mengulang CI** untuk commit yang sama persis dengan yang sudah hijau di branch (merge fast-forward) → langsung deploy Production; (2) verify lokal = lint/typecheck/unit/build + **E2E yang terdampak** (spec yang disentuh + snapshot berubah), E2E lengkap tetap di CI; (3) **snapshot Linux dibuat & dipakai oleh CI branch** sendiri (tanpa workflow terpisah & unduhan manual); (4) bagian paralel E2E 8 → 12–16; ADR revisi ADR-034 + `docs/50`/`51`/AGENTS diperbarui; target ±40–45 menit per task · Ref: 50, 51, 04 (ADR-034) · ✅ 2026-12-02 · job reuse (SHA identik / commit snapshot-only), 16 bagian, snapshot Linux dibuat+dicek ulang CI branch, verify = E2E terdampak; push→Preview ±17 menit (dulu ±80), ADR-035
- [x] **P1B-05f** Kerja di 2 perangkat (permintaan user 2026-12-02: laptop untuk di luar, PC untuk di rumah, bergantian): hook Claude Code awal sesi `npm run sync` (fetch, pull fast-forward kalau aman, pindah ke branch kerja dari perangkat lain, lapor task `[~]` & perubahan belum di-push; tidak pernah menimpa), simpan cepat sebelum pindah (`npm run sync:save`: commit WIP `[skip ci]` ke branch fitur + push); **memori Claude** di repo GitHub private terpisah, diambil otomatis di awal sesi & disimpan otomatis tiap berubah; baseline snapshot Windows **per perangkat** (GPU beda) + baseline perangkat ini dibuat ulang otomatis kalau tampilan diterima di perangkat lain; checklist setup perangkat kedua di `docs/51`; **paket Desktop** (tutorial lengkap, prompt siap tempel, salinan `.env.local` & memori) · Ref: 51, 50 · ✅ 2026-12-02 · scripts/sync.ts + hook SessionStart/SessionEnd/PostToolUse, repo private memori & rahasia (cek private sebelum push), snapshot win32-<hostname>, uji integrasi 2 perangkat (repo bare lokal), paket Desktop; ADR-036
- [x] **P1B-05g** Cipratan air bulat (temuan AI 2026-12-03): partikel cipratan saat pemain di sungai tampil sebagai **kotak putih** → tetes bulat lembut bergaya ACNH (sprite bulat/mesh kecil, memudar), tes E2E + snapshot · Ref: 42 · ✅ 2026-12-03 · tetes ikosahedron bening beragam ukuran, mengecil lalu hilang (`dropScale`); E2E + snapshot `cipratan-bulat`
- [x] **P1B-06a** Vegetasi (1/2) · **rumput 3D sungguhan** (user: bukan garis/bidang tipis): gerumbul rumput stylized bervolume buatan kode (beberapa variasi, bilah lebar meruncing & melengkung, gradasi warna pangkal → ujung), padang rumput lebat menurut jenis tanah, **instancing** (draw call tetap dalam anggaran, kerapatan per tingkat kualitas), **bergoyang angin** & **menyibak saat dilewati** (shader, tetap ikut lengkung dunia); ganti rumput bidang lama · Ref: 42, 10 · ✅ 2026-12-03 · gerumbul 8 bilah berpunggung buatan kode, InstancedMesh per blok 16 m, angin & menyibak di shader, ikut ke tanah luar peta, kerapatan per kualitas + LOD jarak (≤ 400 rb segitiga Seimbang)
- [x] **P1B-06b1** Vegetasi (2a/2) · hiasan darat (dipecah dari P1B-06b karena >400 baris): **bunga 3D** di zona bunga & tanah berbunga, **batu kecil** di kaki tebing & padang; disebar aturan otomatis deterministik + bisa **diletakkan manual** di format dunia vektor; bunga ikut angin, instancing per blok; unit test + E2E + snapshot · Ref: 42, 10 · ✅ 2026-12-05 · bunga 3D 5 warna (material angin rumput, 1 InstancedMesh/blok) & batu kaki tebing (1/area), otomatis + objek `decor` manual; E2E + 2 snapshot
- [x] **P1B-06b2** Vegetasi (2b/2) · hiasan air: **alang-alang** (tepi air) & **teratai** (air tenang) memakai jalur yang sama dengan P1B-06b1 (aturan otomatis + manual, angin, instancing) · Ref: 42, 10 · ✅ 2026-12-05 · alang-alang di pita tepi (shader rumput, per blok 16 m), teratai di air tenang dalam (sebagian mekar), manual `reed`/`lily`; E2E + 2 snapshot, CI 47516821685 hijau
- [x] **P1B-06b3** CI ringan (permintaan user 2026-12-05: "lama sekali … ada gak sih cara biar mempercepat", tanpa mengurangi nilai tes): push yang hanya berisi snapshot Linux hasil CI dan/atau dokumen (`*.md`) & snapshot lokal non-Linux dinilai terhadap **CI hijau leluhur terdekat** (bukan hanya parent): snapshot saja → pakai ulang hijau; ada dokumen → hanya cek (gitleaks · lint · typecheck · unit · build), E2E tidak diulang karena kode identik; file lain apa pun → CI penuh; unit test aturan pemilih · Ref: 51, 04 · ✅ 2026-12-05 · `reuse` cari CI hijau leluhur terdekat; snapshot saja → dilewati, + dokumen → cek saja tanpa E2E; batas unduh 10 menit; CI 47521607415 hijau
- [x] **P1B-06c** Bebas masuk air (masukan user 2026-12-05: "orang itu bisa ke air tanpa ada batasan sisi … bisa jalan ke tengah kolam"; user pilih ngarung + berenang): air dalam tidak lagi menghalangi; dangkal = **ngarung** (seperti sekarang), dalam (≥ `WATER.deep`) = **berenang** otomatis (badan tenggelam, kepala di atas air, gerak lebih pelan, riak/percikan), tanpa tenggelam/hukuman; berlaku di kolam & sungai (peta vektor & `.tmj`), air terjun tetap tak bisa dinaiki; animasi renang sementara (final ikut model chibi P1B-08); unit test + E2E · Ref: 10, 40 · ✅ 2026-12-05 · air dalam tak menghalangi; renang (miring di pinggul, kepala di atas air) & mengapung tegak, tanpa lompat; air terjun tetap menahan; E2E + 2 snapshot, CI 47527949345 hijau
- [x] **P1B-06d** ADR-039 arah grafik **realistis PBR** (keputusan user 2026-12-05, menggantikan arah ACNH ADR-030): update docs `00`, `01`, `04`, `42`; pipeline aset PBR (glTF + tekstur terkompresi KTX2/Basis, peta albedo/normal/roughness/AO), anggaran HP (ukuran unduhan, memori tekstur, draw call, LOD 2–3 tingkat, tingkat kualitas), sumber aset CC0 realistis (mis. Poly Haven/ambientCG) + model buatan sendiri; daftar ulang task visual yang ikut berubah · Ref: 00, 04, 42 · ✅ 2026-12-05 · ADR-039 + docs 00/01/02/42; anggaran HP per tingkat; lengkung Mati bawaan & tilt-shift dihapus (pilihan user); task baru 06f/06g/07d
- [x] **P1B-06e** Layar **"Mengunduh aset game"** (permintaan user 2026-12-05: "game jangan dimulai sebelum asetnya ke-download"): manifest aset + unduh semua aset inti sebelum layar judul dengan progres (% & MB, teks Indonesia), cache browser (Cache Storage/Service Worker) supaya kunjungan berikutnya langsung, coba ulang otomatis kalau gagal + pesan ramah, aset tambahan dunia diunduh bertahap di latar; unit test + E2E (termasuk jaringan lambat) · Ref: 02, 42 · ✅ 2026-12-05 · manifest hash per file, inti 9,2 MB sebelum judul (% & MB), coba ulang + tombol, Cache Storage + service worker, musik tambahan di latar; CI 47535619381 hijau
- [x] **P1B-06f1** Cahaya realistis (1/2, dipecah dari P1B-06f karena >400 baris; user 2026-12-05 memilih lengkung **Mati bawaan** & **tilt-shift dihapus**) · buang gaya kartun: **hapus shading toon (wrap) & rim light**, **hapus tilt-shift**, lengkung dunia bawaan **Mati** (Kuat/Halus tetap di Pengaturan; simpanan lama tanpa versi dimigrasi ke Mati), **tone mapping filmis AgX** + kalibrasi ulang cahaya per jam (intensitas, eksposur, grading lebih netral), **bayangan matahari lembut** per tingkat kualitas; render pembanding sebelum/sesudah; unit test + E2E + snapshot ulang · Ref: 04 (ADR-039), 42 · ✅ 2026-12-06 · toon/rim & tilt-shift dihapus, lengkung Mati + migrasi, AgX + invers untuk langit/kabut, cahaya dikalibrasi ulang; CI 47555836825 hijau
- [x] **P1B-06f2** Cahaya realistis (2/2) · langit & peta lingkungan realistis: langit atmosfer fisik + **peta lingkungan (PMREM) per jam** untuk pantulan & cahaya tidak langsung PBR, kabut atmosfer, SSAO/bloom tipis disetel ulang, kedalaman fokus halus hanya di kejauhan; render pembanding sebelum/sesudah; unit test + E2E + snapshot ulang · Ref: 04 (ADR-039), 42 · ✅ 2026-12-06 · langit Preetham + awan, kabut atmosfer, PMREM per 15 mnt (interior RoomEnvironment), SSAO 2,2; DOF tidak dipasang (mirip tilt-shift)
- [x] **P1B-06g1** Pipeline aset PBR (1/2) · tekstur KTX2 (ADR-039): encoder **libktx wasm** resmi KTX-Software lewat `npm run tools` (pengganti toktx: installer Windows butuh admin; disetujui user 2026-12-06); `npm run textures` menulis KTX2 bermipmap (ETC1S albedo/ORM, UASTC+zstd normal) per ukuran 512/1K/2K; runtime `KTX2Loader` + transcoder Basis bawaan three; tekstur tanah & permukaan pindah dari WebP; unduhan hanya ukuran tingkat aktif; tes ukuran & memori tekstur per tingkat terhadap anggaran ADR-039 · Ref: 04 (ADR-039), 42, 50 · ✅ 2026-12-06 · KTX2 512/1024 (sumber 1024), inti ±13/25 MB; tanpa mode normal 2-kanal (RRRG merusak tampilan, dijaga tes kanal DFD)
- [x] **P1B-06g2** Pipeline aset PBR (2/2) · model: `gltf-transform` + `meshoptimizer` (devDependency); `npm run assets` mengubah model sumber jadi `.glb` meshopt + tekstur KTX2 per tingkat; runtime `MeshoptDecoder` + `KTX2Loader` di `GLTFLoader`; tes ukuran unduhan & semua model termuat · Ref: 04 (ADR-039), 42, 50 · ✅ 2026-12-06 · sumber `assets-src/models/`, meshopt lossless + KTX2 tertanam, model 3,6 → 1,7 MB; loader GLTF bersama
- [x] **P1B-07a1** Aset realistis PBR (1/5, dipecah 2026-12-06 dari P1B-07 "pohon, semak, rumput, bunga, alang-alang/teratai, batu, pagar, lampu, prop & bangunan tampak nyata", user: "tumbuhannya juga real nyata") · **render pembanding dinilai user dulu**: pohon dari pembangkit pohon proyek (batang & cabang alami + kartu ranting berdaun dirangkai dari atlas daun ambientCG CC0, kulit kayu ambientCG), semak/pakis & batu/lampu jalan Poly Haven CC0 yang disederhanakan, dibandingkan dengan aset sekarang di cahaya game; pipeline: sumber `.gltf`, penyederhanaan meshopt per model, material PBR model dipertahankan (masukan user 2026-12-03: "tanaman, tumbuhan & pohon masih kurang realistis": pohon/semak/tanaman lebih kaya detail: tajuk bergerumbul berlapis, batang & cabang alami, variasi bentuk/ukuran/warna, bergoyang angin seperti rumput P1B-06a; contoh render pembanding dinilai user dulu sebelum dipakai semua) · Ref: 42, 04 (ADR-039) · ✅ 2026-12-06 · user pilih: pohon realistis (pembangkit pohon + daun foto ambientCG), semak/batu Poly Haven, lampu PJU dirakit sendiri; pipeline .gltf + simplify; toast judul tak goyah lagi
- [x] **P1B-07a2a** Aset realistis PBR (2/5, dipecah 2026-12-06 dari P1B-07a2) · pohon & semak hasil pembangkit pohon (pilihan user di 07a1) di semua peta: mangga/ketapang menggantikan pohon bulat, semak realistis; **satu file per jenis berisi semua varian** (tekstur dipakai bersama), variasi bentuk/ukuran/warna per ranting, **bergoyang angin di shader** (arah & hembusan sama dengan rumput); patch shader daun tetap utuh saat digabung/dibuat transparan; tes unduhan, memori GPU & draw call · Ref: 42, 04 (ADR-039) · ✅ 2026-12-06 · mangga/ketapang/semak 1 file per jenis, goyang angin di shader; daun hemat (Lambert, tanpa normal map, kerapatan ≤ 35); batas waktu E2E CI ADR-040; CI 47665428963 hijau
- [x] **P1B-07a2b** Aset realistis PBR (2b) · **LOD 3 tingkat** pohon & semak (penuh ≤ 25 m, sederhana ≤ 60 m, kartu di kejauhan) + instancing per jenis; tes anggaran draw call & segitiga per tingkat kualitas · Ref: 42, 04 (ADR-039) · ✅ 2026-12-07 · LOD pohon (> 30 m sederhana, > 60 m kartu, diukur dari kamera); semak tanpa LOD (sudah 1 mesh); instancing pohon → P1B-11; CI 47681141597 hijau
- [x] **P1B-07a2c1** Aset realistis PBR (2c1, dipecah 2026-12-07 dari P1B-07a2c) · **pinus Lembang** (pinus merkusii: batang tinggi lurus, cabang mendatar di setengah atas, daun jarum foto ambientCG LeafSet019) dari pembangkit pohon, ber-LOD, menggantikan pinus Kenney di semua peta · Ref: 42, 10 · ✅ 2026-12-07 · 3 varian + LOD, cabang memendek ke pucuk (taper), overdraw 23–29
- [x] **P1B-07a2c2** Aset realistis PBR (2c2) · **bambu** (rumpun batang beruas, tekstur batang dibuat kode, daun ramping) & **pisang** (batang semu + helai daun lebar bertekstur kode: tulang daun, urat sejajar, tepi sobek); ditempatkan di peta yang sesuai · Ref: 42, 10 · ✅ 2026-12-07 · tekstur buatan kode, rumpun & helai daun pita, ditanam di Lembang & Buahbatu
- [x] **P1B-07a3a** Aset realistis PBR (3a/5, dipecah 2026-12-07 dari P1B-07a3) · tangga & undakan menapak: **bug dari user 2026-12-07**: (1) **keempat** tangga batu Lembang **melayang** (dekat jembatan, tebing jalan, dll.) (dipasang di tinggi medan titik tengahnya yang kini ada di lereng tebing mulus, bukan di kaki tebing) → tangga menapak tanah bawah & atas, dirakit ulang realistis (user: "kalo tangga bisa dibikin ga melayang ya pake tangga", jalan landai hanya kalau tangga mustahil; tangga bisa, jadi tetap tangga); (2) **undakan batu depan pintu** (Toko Bibit dll.) **ditembus** kaki pemain → undakan ikut tinggi pijakan (pemain naik ke atasnya) atau dibuat rata tanah; tes E2E tinggi pemain di tangga & undakan + snapshot · Ref: 10 · ✅ 2026-12-07 · tangga di dasar tanjakan + pondasi, undakan & teras jadi pijakan, rumput tak menembus
- [x] **P1B-07a3b** Aset realistis PBR (3b/5) · batu & pot realistis (Poly Haven/ambientCG CC0 disederhanakan, kandidat di `.cache/kandidat`), LOD untuk batu besar · Ref: 42, 10 · ✅ 2026-12-07 · batu berlumut Poly Haven (meshopt 4–4,5%), pot tanah liat lathe + tanaman - [~] **P1B-07a3b** Aset realistis PBR (3b/5) · batu & pot realistis (Poly Haven/ambientCG CC0 disederhanakan, kandidat di `.cache/kandidat`), LOD untuk batu besar · Ref: 42, 10 · 🟡 2026-12-07 bunga realistis; Lembang ≤ 400 rb segitiga (CI 47723907557)
- [x] **P1B-07a3c** Aset realistis PBR (3c/5) · pagar (kayu, bambu, tembok), lampu jalan PJU & tiang PLN khas Bandung rakitan sendiri bertekstur CC0, tangga batu bermaterial realistis, LOD untuk prop besar · Ref: 42, 10 · ✅ 2026-12-07 · PJU & tiang PLN berkabel rakitan sendiri, pagar kayu/bilah bambu/tembok, tangga andesit; tanpa LOD (≤ ±340 segitiga/prop) (CI 47771046508)
- [x] **P1B-07a4a** Aset realistis PBR (4a/5, dipecah 2026-12-07 dari P1B-07a4) · **rumput 3D dihapus** (user 2026-12-07: "rumput 3D malah kayak spam, cukup tanah yang warna hijau"; yang 3D hanya bunga, pohon, semak, tanaman, bambu, alang-alang, dll.): gerumbul rumput instanced & pipeline-nya dibuang, padang cukup tekstur tanah rumput yang sudah ada, teksturnya diperhalus (variasi skala besar supaya pola tidak tampak berulang dari jauh); angin & menyibak untuk bunga/alang-alang tetap · Ref: 42, 04 · ✅ 2026-12-07 · rumput 3D dihapus (ADR-041), tanah alami anti-berulang (salinan diputar + variasi warna besar), segitiga turun (CI 47799301882)
- [x] **P1B-07a4b** Aset realistis PBR (4b/5) · bunga: kepala bunga **foto** (Poly Haven `flower_gazania` dll. CC0) diwarnai per palet `FLOWERS.colors`, tangkai & daun bertekstur foto; tetap ikut angin & menyibak · Ref: 42 · ✅ 2026-12-07 · atlas foto periwinkle/gazania/dandelion (6 kepala + daun + tangkai), bunga padang 12 segitiga, pot & semak ikut (CI 47831345712)
- [x] **P1B-07a4c** Aset realistis PBR (4c/5) · alang-alang & teratai bertekstur foto CC0 (daun alang-alang, kepala alang-alang, daun & bunga teratai), tetap ikut angin/menyibak & kerapatan per tingkat; **kalau versi 3D bertekstur foto tetap tidak realistis, alang-alang 3D dihapus** (user 2026-12-07) · Ref: 42 · ✅ 2026-12-08 · helai & malai alang-alang + daun & bunga teratai dari foto Poly Haven di atlas bunga (sel 8–11), alang-alang dinilai cukup realistis jadi dipertahankan (CI 47869137200)
- [x] **P1B-07a5a** Aset realistis PBR (5a/5, dipecah 2026-12-08 dari P1B-07a5 "bangunan & perabot interior bermaterial realistis") · **dinding & atap dari foto PBR ambientCG**: plester, bata ekspos, papan kayu, bilik, genteng tanah liat (asli & versi abu yang bisa diwarnai), seng; warna/normal/kekasaran/AO dari foto (bukan lukisan kode), skala ubin sesuai ukuran nyata; tercatat di `CREDITS.md` · Ref: 42, 10 · ✅ 2026-12-08 · papan, plester, bata, genteng (asli & abu berwarna), seng dari foto ambientCG; bilik tetap lukisan (foto anyaman tak mirip bilik) (CI 47945152398)
- [x] **P1B-07a5b** Aset realistis PBR (5b/5) · **pintu, jendela & atap berdetail**: kusen bervolume, kaca memantul, daun pintu berpanel, jendela nako/krepyak khas rumah Indonesia, lisplang & talang, bubungan genteng · Ref: 42, 10 · ✅ 2026-12-08 · jendela berkusen + kaca reflektif + nako, pintu panel 2×3 bergagang, bubungan bulat & jurai, lisplang + talang (CI 47965564598)
- [x] **P1B-07a5c** Aset realistis PBR (5c/5) · **interior & perabot bermaterial realistis**: lantai keramik/kayu & dinding dalam dari foto PBR, kayu/kain/logam perabot (tekstur ambientCG/Poly Haven), detail perabot seperlunya · Ref: 42, 10 · ✅ 2026-12-08 · lantai parket/keramik/karpet & kayu/kain perabot dari foto ambientCG, logam perabot memantul; normal kain diratakan demi anggaran unduhan (CI 47973193573)
- [x] **P1B-07a5d** Aset realistis PBR (5d/5) · **model khas Bandung rakitan sendiri** (mis. atap julang ngapak, warung bilik, pos ronda, gerobak), semua aset tercatat di `CREDITS.md` · Ref: 42, 10 · ✅ 2026-12-08 · atap julang ngapak (rumah Kang Asep), pos ronda bambu (Buahbatu), warung bilik (Lembang); material dipakai ulang demi draw call, Buahbatu 300/300 (CI 47999410194)
- [x] **P1B-07b1** Semua papan (1/3, dipecah 2026-12-08 dari P1B-07b "semua papan sekaligus", masukan user 2026-11-27) · **papan buletin fisik di semua titik info/"Baca"** (bug: Kebun Warga Lembang punya interaksi "E Baca" tanpa papan) + tes "setiap titik baca wajib punya papan" · Ref: 42, 10 · ✅ 2026-12-08 · papan kayu berkertas pengumuman & atap kecil di Kebun Warga; tes peta titik baca ≤ 1,5 m dari papan
- [x] **P1B-07b2** Semua papan (2/3) · Papan nama tempat kayu kecil & rapi + plang nama jalan hijau ala Bandung di tiang (ganti papan datar memanjang) · Ref: 42, 10 · ✅ 2026-12-08 · papan kayu berlis + plang hijau bertepi putih dua sisi, huruf Nunito resolusi tinggi
- [x] **P1B-07b3** Semua papan (3/3) · Papan toko beda-beda sesuai jenisnya seperti aslinya (warung cat tangan, kafe papan gantung, konter neon box, laundry banner, dll.) + rapikan bayangan teks di sisi atas papan · Ref: 42, 10 · ✅ 2026-12-08 · 5 gaya `signStyle` (papan, cat tangan, gantung, neon box, spanduk); semua tulisan bidang depan (dites)
- [x] **P1B-07d1** Air realistis (1/3, dipecah 2026-12-08 dari P1B-07d "air realistis" ADR-039; dari user "grafik real nyata") · **tampilan air di semua tingkat**: pantulan langit Fresnel (bening dilihat dari atas, memantul di sudut landai), warna & kejernihan menurut kedalaman (dasar terlihat di dangkal, hijau-toska gelap di dalam), kilau matahari, riak halus dua skala, buih kartun dikurangi (hanya tepi tipis & arus deras); ringan di HP; snapshot ulang · Ref: 04 (ADR-039), 10 · ✅ 2026-12-08 · Fresnel + pantulan langit dari peta lingkungan, warna alami per kedalaman, buih arus hanya puncaknya
- [x] **P1B-07d2** Air realistis (2/3) · **pantulan & pembiasan sekitar** sesuai tingkat kualitas (Seimbang/Tinggi): pantulan ruang layar pohon/bangunan/pemain di air, pembiasan dasar terdistorsi riak; Rendah tetap pantulan langit saja; anggaran draw call & fps HP tetap · Ref: 04 (ADR-039), 10 · ✅ 2026-12-08 · WaterPass setelah scene: pembiasan (Seimbang/Tinggi) + pantulan ruang layar (Tinggi); efek mati/Rendah = langit
- [x] **P1B-07d3** Air realistis (3/3) · **riak & cipratan realistis**: riak langkah/benda jadi gelombang di permukaan (normal), bukan cincin putih datar; cipratan butir air halus; snapshot ulang · Ref: 04 (ADR-039), 10 · ✅ 2026-12-08 · riak = gelombang melingkar di shader air (8 slot), tanpa mesh cincin; butir cipratan kecil & bening; CI 48054410681 hijau
- [ ] **P1B-07c** Konblok & lantai batu 3D (masukan user 2026-12-03: "batu konblok kebesaran, ga rapih, tekstur kurang berasa, masih flat bgt, ganti modelnya"; 2026-12-06 user memilih contoh trotoar dengan **blok kecil pola bata rapi** dibanding ubin besar: "lebih rapih yang kanan, tidak kebesaran"; lalu: "atau pake paving blok segilima lebih bagus sebenernya, ukurannya tetap kecil2" → render pembanding **segi lima kecil (topi uskup)** vs **bata kecil**, user memilih): paving konblok/batu bertekstur jadi **blok 3D bervolume** (tepi membulat, nat cekung, sedikit beda tinggi & warna antar blok) berukuran wajar (konblok ±20×10 cm, pola rapi bata/zig-zag; batu alam lebih kecil & tertata), instancing/gabung per chunk tanpa melewati anggaran draw call; ganti lantai batu datar lama di depan rumah, trotoar, dll. · Ref: 42 · 🟢 2026-12-10 user memilih **segi lima topi uskup** (blok kecil saling mengunci); prototipe di branch `wip/P1B-07c-pembanding`
- [ ] **P1B-08** Model karakter baru (pemain & NPC) (masukan user 2026-12-05: karakter sekarang "jelek, terlalu Minecraft/Roblox"; mau **tetap karikatur tapi lebih nyata, tubuh lengkap**): **sebelum mulai: cari model karakter 3D di internet** (user 2026-12-05: "kalo bisa nanti kita cari lagi di internet … 3d nya"; mis. Sketchfab berlisensi CC0/CC-BY, Poly Haven, Quaternius, MakeHuman, dll., cek lisensi boleh dipakai & didistribusikan di web game) lalu **render pembanding beberapa kandidat dinilai user**; model karikatur semi-realistis bertubuh lengkap (leher, bahu, lengan, tangan berjari, kaki, proporsi wajar sedikit dilebihkan), wajah ekspresif (mata/mulut berganti), material PBR (kulit, rambut, kain), animasi idle/jalan/lari/lompat/renang + emote, pewarnaan & outfit dasar · Ref: 15, 42 · 🟢 2026-12-10 user memilih **VRoid gaya "tengah"** (anime semi-karikatur: kepala ±1,3×, kaki ±0,9×; tubuh dasar CC0 `Base_Female`/`Base_Male` + baju terpisah buatan sendiri; render pembanding normal/tengah/chibi dari referensi sampul farm-sim anime); perlu `@pixiv/three-vrm` (MIT, ADR) + shading MToon disetel ke cahaya dunia
- [x] **P1B-09a** Dunia pulau (1/3): **data pulau** · bentuk `coast` (di luar garis pantai = laut melandai, tepi pasir), sungai boleh bermuara ke laut; sumber pulau `bandung` 320 × 320 m (tata letak kasar desa: Tangkuban, Lembang di dataran tinggi, Dago, Braga, Cihampelas, Buahbatu, Ciwidey, Pantai; sungai besar dari Lembang lewat curug ke laut + anak sungai Ciwidey; jalan utama + jembatan otomatis); format **indeks + file per chunk 64 m** untuk streaming; tes unit + tes peta (terjangkau, kontur) · Ref: 04 (ADR-032), 10 · ✅ 2026-12-08 · CI 48064397230 hijau; pulau 320 m, 25 file chunk diunduh di latar
- [x] **P1B-09b** Dunia pulau (2/3): **streaming chunk** · cincin 3×3 chunk di sekitar pemain dimuat (data & mesh per chunk: tanah, air, hiasan, prop), dibuang LRU, pramuat ke arah gerak, tanpa layar loading; logika murni + tes unit; anggaran segitiga medan per cincin 3×3 (pengganti tes anggaran per area untuk area streaming); E2E jalan menyeberang batas chunk (chunk termuat/terbuang, tidak tersendat) · Ref: 04 (ADR-032), 10 · ✅ 2026-12-08 · CI 48069550823 hijau; cincin 3×3, LRU 12, 1 chunk/frame, tepi tanpa celah
- [x] **P1B-09c1** Dunia pulau (3a/3): **laut sebagai batas** · laut dalam tidak bisa diseberangi (batas renang dari garis pantai, tanpa tembok tak terlihat di darat, pesan ramah); cakrawala laut di luar peta; tampilan laut (ombak di pantai, tanpa teratai/alang-alang di laut, muara tidak jadi kanal); tes unit + E2E · Ref: 04 (ADR-032), 10 · ✅ 2026-12-08 · CI 48077456096 hijau; batas renang 10 m, cakrawala laut, ombak pantai, muara memudar
- [x] **P1B-09c2** Dunia pulau (3b/3): **tanpa lubang di luar cincin & anggaran per tingkat** · semula "LOD jauh"; diubah ADR-042 (2026-12-08) karena kamera game tidak pernah memandang melewati cincin 3×3: jangkauan pandang terburuk dihitung & dites < tepi cincin; anggaran draw call & segitiga diuji E2E di tiap tingkat kualitas; LOD jauh baru dibuat kalau ada kamera jauh (P12) · Ref: 04 (ADR-032, ADR-039, ADR-042), 10 · ✅ 2026-12-08 · CI 48084727402 hijau; jangkauan pandang 62 m < 64 m, draw call 32–48 & segitiga ≤304 rb per tingkat
- [x] **P1B-10a** Migrasi (1/4, dipecah 2026-12-09 dari P1B-10 "migrasi Lembang, Buahbatu, sandbox & interior ke format baru sebagai pulau awal; pensiunkan `.tmj`/atlas petak/`edge`"): **format vektor memuat semua isi peta lama** · pembantu `VectorBuilder` (bangunan + pintu, perabot, benda padat, keluar interior, lantai interior) + interior `kos_a` & `rumah_pemain` pindah ke format vektor (id & koordinat sama) · Ref: 10, 04 (ADR-031, ADR-032) · ✅ 2026-12-09 · interior vektor; lantai interior bertepi tegas per sel; bug bobot splat murni diperbaiki; CI 48199040046
- [x] **P1B-10b** Migrasi (2/4) · **Lembang & Buahbatu ke format vektor** (id & koordinat sama, tanpa petak): sungai/curug & tebing alami, **kolam taman Buahbatu lengkung alami dengan air penuh sampai bibir tepi** (masukan user 2026-12-05: "jelek, kayak surut", "bentuk airnya gak natural"); E2E & snapshot disesuaikan · Ref: 10 · ✅ 2026-12-09 · vektor; tepi dataran & tangga Lembang geser ≤ 0,5 m (tepi peta datar, curug tak bisa dituruni); kolam taman bertepi rumput penuh sampai bibir; CI 48210013962
- [x] **P1B-10c1** Migrasi (3a/4, dipecah 2026-12-09 dari P1B-10c: **Lembang & Buahbatu menjadi kawasan di pulau `bandung`** (tanpa area terpisah & tanpa `edge`): kebun warga, toko bibit, rumah Kang Asep & kandang di dataran tinggi Lembang; kompleks rumah pemain, taman & jajanan di Buahbatu; titik awal pemain di pulau; jalur kamera judul pindah ke pulau; peta padat isi (masukan user 2026-12-08: jangan banyak lahan rumput kosong, docs/10 §1)): **stempel kawasan + Lembang di pulau** · `VectorBuilder.include(sumber, ox, oz, { lift })` menyalin bentuk, objek & tabrakan kawasan ke pulau (tinggi dataran ditambah `lift`, tepi kawasan menyatu dengan pulau tanpa tebing di batas lama); Lembang jadi kawasan di dataran tinggi `bandung` (area `lembang` & `edge`-nya dihapus); E2E Lembang memakai koordinat pulau · Ref: 10, 40 · ✅ 2026-12-09 · `include(src, ox, oz, lift)`; Lembang di (140, 72) lift 2, hulu sungai jadi mata air; CI 48223618165 hijau
- [x] **P1B-10c2** Migrasi (3b/4) · **Buahbatu di pulau** · kompleks rumah pemain, taman & jajanan jadi kawasan `bandung` (area `buahbatu` & `edge` dihapus); pintu keluar interior (`rumah_pemain`, `kos_a`) menuju pulau; E2E Buahbatu memakai koordinat pulau · Ref: 10, 40 · ✅ 2026-12-09 · Buahbatu di (206, 196); pintu `targetPlace`; streamer pulau disimpan saat di interior (keluar rumah 3 dtk → 40 ms); CI 48237424882 hijau
- [x] **P1B-10c3** Migrasi (3c/4) · **titik awal & isi pulau** · titik awal pemain di pulau; jalur kamera judul pindah ke pulau (kebun Lembang → curug → sungai → pantai); lahan di antara kawasan diisi (peta padat isi, masukan user 2026-12-08, docs/10 §1) · Ref: 10, 40 · ✅ 2026-12-09 · pinus, rumpun, bambu, kebun teh tea_row, kampung, sawah, semak/batu sel 32 m; kamera judul keliling pulau; CI 48245390906 hijau
- [x] **P1B-10d** Migrasi (4/4) · **pensiunkan `.tmj`, atlas petak, `edge` & `scripts/maps`** (pemuat & tes lama dihapus), tes aturan dunia baru (semua area vektor, setiap pintu punya tujuan, terjangkau) · Ref: 10, 50 · ✅ 2026-12-09 · CI 48250539719 hijau; .tmj/atlas/edge/scripts/maps dihapus, tes aturan dunia (pintu sah, semua area terjangkau); kos tersambung ke rumah Dago
- **P1B-11** Performa HP *(dipecah 11a–11d, 11b → 11b1/11b2; 2026-12-09)* (termasuk pudar-oklusi berbasis shader supaya bangunan ikut digabung; Buahbatu 266 → ≤ 200 draw call; sejak P1B-10c2 Buahbatu di pulau terukur 315, setelah isian pulau P1B-10c3 335; sementara dibatasi 350 di E2E): anggaran ADR-039 per tingkat kualitas (unduhan inti, memori tekstur GPU, draw call, segitiga, bayangan), LOD 3 tingkat, instancing (termasuk **instancing pohon**, dipindah dari P1B-07a2b karena butuh pudar-oklusi berbasis shader); tes FPS, draw call & memori otomatis per tingkat kualitas · Ref: 02 §9, 04 (ADR-039), 50
  - [x] **P1B-11a** **Proksi bayangan per sel**: pass bayangan memakai satu mesh posisi-saja per sel 32 m & sisi material (layer khusus kamera bayangan), mesh gabungan buram berhenti digambar ulang satu per satu → Buahbatu 335 → ≤ 200 draw call, batas sementara E2E (350) kembali ke anggaran; hook `renderBreakdown` untuk mengukur sumber draw call · Ref: 04 (ADR-039), 50 · ✅ 2026-12-09 · CI 48254418684 hijau; Buahbatu 335 → 143, Lembang 177 → 113, pusat 102 → 54 draw call; snapshot tetap
  - [x] **P1B-11b1** **Bangunan & prop pudar digabung**: warna material dipanggang ke warna verteks (material beda warna saja jadi satu), bangunan/prop pudar tanpa LOD ikut digabung per chunk; pudar-oklusi tanpa klon permanen (rentang verteks pemilik dikempiskan + salinan transparan sementara, raycast kotak → segitiga) · Ref: 04 (ADR-039), 50 · ✅ 2026-12-09 · CI 48298806617 hijau; Buahbatu 143 → 112, Lembang 113 → 107 draw call; snapshot tetap
  - [-] **P1B-11b2** **Instancing pohon**: pohon/pinus/bambu jadi InstancedMesh per sel & tingkat LOD (daun & batang), pudar-oklusi per instans · Ref: 04 (ADR-039), 42 §5b3 · ❌ 2026-12-09 · dibatalkan: diukur, instancing pohon menaikkan draw call (Buahbatu 112 → 125–135, Lembang 107 → 120–130, segitiga Lembang 407 rb) karena batch per jenis × LOD berisi sedikit pohon; pohon tetap digabung per pohon (ADR-046)
  - [-] **P1B-11c** **LOD 3 tingkat** bangunan, pohon & prop besar (penuh ≤ 25–30 m, sederhana ≤ 60 m, kartu/impostor di kejauhan) · Ref: 04 (ADR-039) · ❌ dibatalkan 2026-12-10 (pilihan user): diukur, bangunan hanya ±11–34 rb segitiga & LOD memecah batch gabungan sehingga draw call naik; medan sudah ditekan per 32 m (P1B-11d)
  - [x] **P1B-11d** **Anggaran per tingkat kualitas** (tabel ADR-039 di config: unduhan inti, tekstur, memori tekstur GPU, draw call, segitiga, bayangan) + tes otomatis FPS, draw call, segitiga & memori per tingkat (Rendah/Seimbang/Tinggi) · Ref: 02 §9, 04 (ADR-039), 50 · ✅ 2026-12-09 · CI 48334126786 hijau; TIER_BUDGET dites per tingkat, medan per 32 m (pusat 327 rb → 167 rb segitiga), Rendah tanpa bayangan, Seimbang bayangan 1024
- [x] **P1B-12** Jalan tanah tidak memotong jalan aspal (masukan user 2026-12-10: "kalo ada jalan tanah join ke aspal … motong aspal … jalan aspal kampung; harusnya jalan tanah ga motong aspal"): urutan cat permukaan `paintAt` (`src/world/vector/bake.ts`) dibuat berdasarkan prioritas material (tanah/setapak di bawah, aspal/paving/batu selalu di atas) supaya persimpangan berhenti rapi di tepi aspal; unit test + snapshot persimpangan · Ref: 10, 42 · ✅ 2026-12-10 · CI 48434225248 hijau; permukaan alami dicat dulu, aspal/paving/batu/kayu terakhir; pulau & sandbox dipanggang ulang
- [x] **P1B-13** Jendela rumah belang-belang / bertabrakan dengan pintu & tekstur rumah berkedip (komplain user 2026-12-10) · Ref: 42 · ✅ 2026-12-10 · daun jendela & meteran menembus kusen pintu (aturan jarak 1,2 m terlalu sempit) → `frontWindowXs()` menggeser jendela ke posisi bebas; tepi bayangan berkedip saat berjalan → titik bidik matahari dikunci ke grid texel (`snapToTexel`); unit test geometri 300 rumah + snapshot depan rumah siang/malam
- [x] **P1B-14** **Dunia tidak tampil di HP (production)** (komplain user 2026-12-10, Samsung Note 20 Ultra: layar judul hanya langit & "stuck", di game layar hitam/gelap) · Ref: 42, 50 · ✅ 2026-12-10 · penyebab: unduhan memakai `?v=<hash file>` tetapi game memuat `?v=<versi global>` (dan SW belum aktif) → kunjungan pertama mengunduh ulang 24 MB tekstur sebelum dunia dibangun; kini URL muat = URL unduhan + KTX2 dibaca dari cache unduhan, layar "Menyiapkan dunia…", genangan lampu disaring halus; E2E kunjungan pertama
- [x] **P1B-15** **HP terasa berat** (komplain user 2026-12-10, Samsung Note 20 Ultra) · Ref: 04 (ADR-030/039), 42 · ✅ 2026-12-10 · tanpa menurunkan tampilan: (1) unduhan ganda 24 MB tekstur dihapus (P1B-14), (2) layar sentuh dibatasi 60 fps: layar 120/144 Hz (Note 20 Ultra 120 Hz) digambar tiap 2 vsync → kerja GPU per detik turun separuh, tampilan per frame identik (`FramePacer`); desktop tanpa batas; unit test + E2E 3 perangkat. Catatan: pengukuran frame time per efek di desktop/SwiftShader terlalu berderau untuk dijadikan dasar menurunkan efek → tidak ada efek yang dikurangi
- [x] **P1B-16** **Cahaya lampu jalan malam terasa seperti noda, bukan cahaya** (komplain user 2026-12-10, screenshot Buahbatu 22:50: "cahaya lampu nya masih kurang bagus … kurang kyk cahaya lampu"): genangan cahaya kini hanya bidang gradien di tanah, tidak menerangi pemain/dinding/prop & bentuknya bulat datar. Jadi cahaya sungguhan yang tetap ringan di HP: lampu terdekat (±4–8, dipilih per frame di sekitar kamera) menerangi semua material PBR (jatuh cahaya fisik, warna hangat natrium/LED), sorot berbentuk kerucut dari kepala lampu, pantulan di aspal, bloom lembut di lensa, pemain ikut terang saat lewat; lampu jauh tetap pakai genangan murah; buktikan dengan screenshot malam sebelum/sesudah + frame time HP · Ref: 11 §4, 04 (ADR-030) · ✅ 2026-12-11 · SpotLight lampu terdekat (2/4/6 per tier, ADR-048), padam & tanpa biaya saat siang; +0,1–0,2 ms
- [x] **P1B-17** **Alang-alang tumbuh di jalan setapak & di depan bangku taman** (komplain user 2026-12-10, screenshot taman Buahbatu: "kenapa alang2nya depan kursi gini, gamasuk akal … kalo bikin penataan tuh ya yg masuk akal"): alang-alang hanya di rumput tepi air, tidak di permukaan yang diinjak (jalan setapak/tanah/batu/aspal/paving), menjauh ≥ 0,9 m dari kotak tabrakan benda (bangku, tiang, pagar) & jalan/jembatan; alang-alang manual sandbox yang tertanam di lantai jembatan dipindah ke tepi sungai · Ref: 10 §1 · ✅ 2026-12-10 · syarat baru di scatter: bukan permukaan injakan (bobot lapisan ≤ 0,08) & ≥ 0,9 m dari kotak tabrakan/jalan/jembatan; unit + E2E 3 perangkat; CI 48543924878 hijau
- [ ] **P1B-18** **Dermaga kayu di Pantai + nelayan** (permintaan user 2026-12-10: "bikin darmaga ya … harus ada npc disana"): dermaga papan kayu PBR di pantai selatan pulau (tiang pancang, papan bercelah, tali & pelampung, 1–2 perahu kecil tertambat bergoyang ombak) yang bisa dijalani sampai ujung & jadi tempat mancing laut nanti, plus **lapak/gubuk nelayan** di pangkal dermaga (toko pancing: alat pancing, umpan, beli ikan) dengan tempat berdiri NPC; penataan masuk akal (dermaga tegak lurus garis pantai, ujung di air cukup dalam, jalan setapak dari jalan terdekat). NPC **nelayan Pantai** (tokoh fiksi; usulan: bapak nelayan ramah berlogat Sunda yang jual umpan, beli ikan hasil pancingan, nanti sewa perahu) dihidupkan dengan jadwal & dialog di P8-10 saat sistem NPC ada; sampai itu tempatnya sudah siap · Ref: 10 (kawasan pantai), 18
- **P1B-19** **Malam hitam total di HP** *(dipecah 2026-12-10: 19a diagnosa & pengaman, 19b perbaikan tepat setelah hasil diagnosa dari HP user)* (komplain user 2026-12-10, Samsung Note 20 Ultra / GPU Mali-G77, semua kualitas, efek cahaya nyala maupun mati: pukul 21:10 layar hitam, hanya genangan lampu & siluet yang terlihat; dengan efek nyala bloom menyebarkan hitam ke seluruh layar = ciri nilai NaN di shader GPU presisi rendah; tidak terjadi di PC/emulator): (1) halaman diagnosa `?diag=1` di production yang merender malam sambil mematikan bagian grafis satu per satu & menampilkan GPU, presisi, kecerahan & porsi hitam per bagian, supaya penyebab pasti terbukti dari HP user; (2) pengaman langit malam (rumus langit siang tidak dihitung saat malam); (3) perbaikan tepat sesuai hasil diagnosa · Ref: 42, 50 · mulai 2026-12-10
  - [x] **P1B-19a** Halaman diagnosa `?diag=1` (bisa di production) + langit malam tanpa rumus siang · ✅ 2026-12-10 · diag baca piksel async (PBO) tanpa menahan GPU, tunggu 2 dtk; CI 48579571039
  - [x] **P1B-19b** Perbaikan tepat penyebab malam hitam sesuai tabel diagnosa dari HP user + uji ulang di HP user · ✅ 2026-12-10 · tabel diagnosa Note 20 Ultra (Mali-G77): semua bagian 0% hitam, terang ±49 → pengaman langit malam P1B-19a sudah menyelesaikan; tak perlu perubahan lain
- [x] **P1B-20** **Tulisan UI bisa diseleksi/disorot** (komplain user 2026-12-10, screenshot desktop: "ini tuh game, harusnya gada tulisan yg bisa di select"): seluruh halaman `user-select: none`, tanpa sorot biru & menu tekan-lama di HP, gambar tidak bisa diseret; kolom isian teks tetap bisa diseleksi · ✅ 2026-12-10 · user-select none + tanpa sorot/menu tekan-lama; E2E desktop+HP
- [x] **P1B-21** **Bagian atas tembok pagar berkedip/bergaris** (komplain user 2026-12-10, screenshot Buahbatu malam): permukaan tutup/genteng tembok pagar bertumpuk (z-fighting) atau bayangan bergaris; cari penyebab & perbaiki tanpa menurunkan tampilan, buktikan dengan screenshot dekat · ✅ 2026-12-10 · tiang 0,30→0,34 m agar tak sebidang dengan tutup bata; unit test bidang bertumpuk + screenshot dekat
- [ ] **P1B-21b** **Tepi bayangan berbintik & berkedip saat bergerak** (komplain user 2026-12-11, crop bangunan biru Buahbatu malam: "ini masih kedip2 nih"): bayangan lembut three (PCF) hanya 5 sampel diputar noise layar (`interleavedGradientNoise(gl_FragCoord)`), pola menempel di layar sehingga berkilau saat kamera/karakter bergerak; ganti sampel tetap lebih rapat (filter keras GPU 3×3/4×4) yang halus & stabil, biaya dicek per tingkat kualitas; screenshot dekat + beberapa frame bergerak sebelum/sesudah · Ref: 42, 50
- [ ] **P1B-22** **Gerak patah-patah di HP → mulus seperti game pada umumnya** (komplain user 2026-12-10, Note 20 Ultra: "gerak patah2 itu akibat sinyal atau apa", "mitigasinya gimana biar mulus"; bukan jaringan, gerak dihitung lokal): (1) pengukur FPS/frame time `?fps=1` yang bisa dibuka di production + catatan setiap sentakan & penyebabnya (chunk dibangun, shader disusun, GC); (2) semua shader (termasuk varian malam & lampu) disusun di layar loading; (3) pembangunan chunk dicicil dengan jatah waktu per frame; (4) gerak & kamera langkah waktu tetap + interpolasi; (5) frame dikunci stabil (bukan naik-turun), resolusi dinamis menahan frame rata tanpa menurunkan kualitas; (6) tanpa alokasi per frame di jalur panas; buktikan frame time sebelum/sesudah (p95, sentakan >50 ms) di emulasi HP + angka dari HP user · Ref: 42, 50

## P1C · Rancang Ulang: Game Publik Satu Dunia (ADR-043)
- [x] **P1C-01** Keputusan & dokumen inti versi publik · ADR-043 (publik, kode undangan/redeem, 18+, satu dunia bersama seperti GTA Online, rumah per kawasan, izin masuk rumah, romansa antar pemain, chat & voice bebas + blokir/lapor, jam bersama 1 hari ≈ 1 jam, backoffice), `00`, `AGENTS.md`, `43`, TODO disusun ulang · Ref: 04, 00 · ✅ 2026-12-08 · CI 48084727402 hijau; + P6B backoffice, rencana monetisasi, nama baru (P1C-06)
- [x] **P1C-02** Hapus konten pribadi dari game & repo: `src/content/personal/`, nama lengkap di manifest & teks UI, area/teks yang memakai nama asli diganti fiksi; tes & snapshot disesuaikan · Ref: 43 · ✅ 2026-12-09 · CI 48127210043 hijau; rumah_pemain "Rumahku", data pribadi & titik NPC keluarga dihapus
- [x] **P1C-03** Bersihkan **riwayat git** dari data pribadi (folder personal & nama lengkap di semua commit, persetujuan user 2026-12-08) → **repo baru `highland-days`** berisi riwayat bersih (pilihan user 2026-12-08), secrets/CI/Vercel dipasang ulang lewat CLI, repo lama dihapus setelah dikonfirmasi user, hapus deploy Vercel lama; repo privat memori & rahasia **dibuat ulang bersih** dengan nama baru (persetujuan user 2026-12-08); semua jejak nama lama diganti nama baru; email pembuat → noreply & nama pembuat → akun baru; perangkat lain tidak dimigrasi (user fokus di satu komputer, 2026-12-08) · Ref: 51 · ✅ 2026-12-09 · CI 48179806484 hijau; riwayat ditulis ulang (0 data pribadi/rahasia), repo lama → arsip privat `highland-days-lama*` (hapus setelah scope `delete_repo`), Vercel tanpa link git
- [x] **P1C-04** Rombak dokumen teknis online: `02` (arsitektur), `11` (jam bersama), `30` (dunia bersama), `31` (voice bebas), `32` (akun publik & data) + **riset server dunia** (teknologi, kapasitas per server, biaya bulanan, anti-curang, interest management) → ADR · Ref: 02, 30, 31, 32 · ✅ 2026-12-09 · CI 48187464275 hijau; ADR-044: Colyseus di Fly.io Singapura (150–200 pemain/server), interest management grid chunk, voice LiveKit, biaya ±US$140/bulan saat rilis
- [x] **P1C-05** Rombak dokumen isi: `16` (romansa antar pemain), `18` (NPC & keluarga fiksi), `19` (cerita fiksi, bab "kenalan" antar pemain), `14` (rumah per kawasan, kavling), `15` (buat karakter ala The Sims) · Ref: 14, 15, 16, 18, 19 · ✅ 2026-12-09 · CI 48190716076 hijau; romansa antar pemain + persetujuan, NPC & keluarga fiksi, Bab "Kenalan" + Jalur Hati, rumah per kawasan, pembuat karakter 8 langkah; sisa konten pribadi di docs/TODO dibersihkan
- [x] **P1C-06** Ganti nama game jadi **Highland Days: Back to Bandung** (pilihan user 2026-12-08): cek bentrok nama (Steam, Play Store, DJKI), judul & logo di layar judul, manifest/PWA, `<title>`, README & docs, nama repo GitHub & domain Vercel (URL lama dialihkan), sinkron perangkat lain · Ref: 00, 51 · ✅ 2026-12-09 · CI 48127210043 hijau; logo gambar (desain user via AI) + tombol pil, repo/Vercel/privat diganti nama; nama tidak bentrok di Steam/Play (cek DJKI di P16-10)
- [x] **P1C-06b** **Layar judul baru** (masukan user 2026-12-08: "halaman intro kurang bagus"): latar = **kamera sinematik di dunia game asli** (pilihan user; terbang pelan dari kebun teh Lembang → sungai → pantai saat pagi/senja), tanpa karakter (tidak ada pemain khusus), diorama lama dihapus; logo emblem di atasnya; hemat di HP (memakai streaming chunk, tingkat kualitas) · Ref: 40, 10 · ✅ 2026-12-09 · CI 48166451425 hijau; drone mengitari Lembang (rute data-driven, putaran ≥ 60 dtk), tes default `?cinematic=0`

**Kriteria selesai P1C:** semua dokumen konsisten dengan ADR-043, tidak ada data pribadi di game, repo & riwayat git; TODO siap dikerjakan lagi mulai P1B-10.

---

## P2 · Waktu, Cuaca & Save Lokal
- [x] **P2-01** Logic **jam bersama** dari waktu nyata (1 hari game ≈ 1 jam nyata, ADR-043) & kalender (menit → hari → musim → tahun) + test · Ref: 11 · ✅ 2026-12-09 · CI 48347555461 hijau; jam dari waktu nyata (2,5 dtk/menit), hari ganti 06:00, kalender, SharedClock ala NTP, Command world/syncClock
- [x] **P2-02** HUD jam/tanggal/musim (Preact) · Ref: 11, 40 · ✅ 2026-12-10 · CI 48355219842 hijau; kartu jam kanan atas (per 10 menit), hari, tanggal, musim & tahun, rapi di HP
- [x] **P2-03** Siklus siang/malam (cahaya matahari & ambient 3D + lampu) · Ref: 11 · ✅ 2026-12-10 · CI 48390231169 hijau; cahaya ikut jam bersama, jendela, lensa & genangan cahaya lampu jalan menyala bertahap saat malam (tanpa PointLight)
- [x] **P2-04a** Day Tick pipeline per hari bersama: langkah berurutan (docs/11 §3), kejar hari terlewat maks. 7 (sisanya diringkas), tidak dobel/mundur, `world/dayTick` + `world/dayTicked` · Ref: 11 · ✅ 2026-12-10 · CI 48404842331 hijau; 7 langkah berurutan (isi menyusul per sistem), WorldClock menjalankannya tiap sinkron
- [x] **P2-04b** Energi dasar pemain + tidur di kasur **tanpa lompat waktu** (ADR-043; pulih cepat, bangun kapan saja), lelah setelah 24:00 (energi turun lebih cepat, status "Ngantuk", tanpa pingsan/hukuman), bar energi kecil di HUD · Ref: 11, 16 · ✅ 2026-12-10 · energi turun/jam (×2,5 setelah 24:00), tidur +60/jam tanpa lompat waktu, bar HUD, E2E + CI 48486868057
- [x] **P2-04c** Ringkasan hari: notifikasi saat pergantian hari (online) atau sekali saat masuk (sejak terakhir main), dari `world/dayTicked` · Ref: 11, 40 · ✅ 2026-12-10 · kartu atas-tengah 8 dtk (tanggal, N hari berlalu, musim/tahun baru), E2E + CI 48506976951
- [x] **P2-05** Generator cuaca seeded per musim + test · Ref: 11 · ✅ 2026-12-10 · RNG hash stateless (seed dunia + hari) → cuaca sama untuk semua pemain, tabel peluang per musim di balance, festival cerah, prakiraan besok di state; CI 48516601155 hijau
- [ ] **P2-06** Efek visual cuaca: hujan, kabut, salju, angin (partikel + pooling) · Ref: 11
- [ ] **P2-07** Skema save zod + `schemaVersion` + kerangka migrasi + test · Ref: 32
- [ ] **P2-08** Save/load IndexedDB + autosave saat tidur + indikator "Tersimpan ✓" · Ref: 32, 40 · sementara sebelum server dunia (P5/P6), nanti jadi cache lokal
- [ ] **P2-09** Export/import save `.json` di menu Pengaturan (sederhana) · Ref: 32

**Kriteria selesai P2:** hari berganti, cuaca berubah, refresh browser → progres tetap ada. 🎉 **Rilis v0.1**

---

## P3 · Pertanian, Ternak & Inventory
- [ ] **P3-01** Skema & data `items.json` + loader zod + validasi ID unik · Ref: 12, 02
- [ ] **P3-02** Inventory (tas + hotbar 10 slot) logic + test; **kulkas** di rumah untuk menyimpan hasil panen & bahan masakan (terpisah dari tas, kapasitas besar, permintaan user 2026-11-27) · Ref: 12
- [ ] **P3-03** UI inventory & hotbar (drag-drop, tooltip) · Ref: 40
- [ ] **P3-04** Alat (cangkul, penyiram, sabit, kapak, beliung) + sistem energi · Ref: 12, 16
- [ ] **P3-05** Status tanah (gembur, tersiram, reset harian) via Command · Ref: 12
- [ ] **P3-06** Tanaman: tanam, tumbuh per hari, layu, regrow, kualitas + test; **kebun pohon terpisah** dari lahan sayur (permintaan user): pohon buah ditanam di lahan khusus, tumbuh lebih lama, panen musiman berulang · Ref: 12
- [ ] **P3-07** Data `crops.json` minimal 16 tanaman + sprite tahap tumbuh · Ref: 12
- [ ] **P3-08** Kotak Kirim + penjualan saat Day Tick + ringkasan · Ref: 12, 13
- [ ] **P3-09** Pupuk & crafting dasar (meja kerja, penyiram otomatis) · Ref: 12, 20
- [ ] **P3-10** Ternak: kandang ayam & sapi, makan, elus, hati, produk + test; **ayam bertelur** tiap hari: telur bisa **dimasak** atau **dierami** (dimasukkan ke inkubator/dierami induk → menetas jadi anak ayam beberapa hari kemudian), permintaan user · Ref: 12
- [ ] **P3-11** Peliharaan (kucing/anjing; pemain memilih jenis & memberi nama sendiri) + mesin olahan dasar (selai, yogurt) · Ref: 12
- [ ] **P3-11b** **Rumah penuh kucing** (keputusan user 2026-11-25): bisa punya **banyak kucing**; **beli** di pet shop → langsung diberi nama; **bawa pulang kucing kampung** (diberi makan/didekati beberapa hari) → nama baru bisa diberikan setelah **meter Nyaman** penuh (betah di rumah); kucing bisa diberi ikan (P10-01), dielus, tidur di rumah · Ref: 12

**Kriteria selesai P3:** loop tanam → siram → panen → kirim → dapat uang berjalan selama 1 musim penuh.

---

## P4 · Ekonomi, Toko & Karier Dasar
- [ ] **P4-01** Dompet + log transaksi + test · Ref: 13
- [ ] **P4-02** Sistem toko generik data-driven (jam buka, stok musiman, beli/jual) · Ref: 13
- [ ] **P4-03** UI toko (beli/jual, jumlah, konfirmasi) · Ref: 13, 40
- [ ] **P4-04** Toko bibit & bunga **Revy** (pusat Lembang, cabang Buahbatu & Ciwidey; terkenal dengan Sonnenblume) + toko alat tani, pupuk & pakan **Kang Asep** + warung Bu Euis (keputusan user 2026-12-08) · Ref: 13, 18
- [ ] **P4-05** Harga dinamis (musim, saturasi, permintaan harian) + test · Ref: 13
- [ ] **P4-06** Sistem karier generik (level, shift, performa, promosi, time-skip) + test · Ref: 13
- [ ] **P4-07** Karier Kuliner level 1–3 + minigame Racik Kopi · Ref: 13, 20
- [ ] **P4-08** Script `simulate-economy.ts` + balancing awal · Ref: 13, 50

**Kriteria selesai P4:** bisa hidup dari bertani **atau** kerja di kafe; kurva uang mendekati target. 🎉 **Rilis v0.2**

---

## P5 · Akun Publik & Server Dunia (ADR-043)
- [ ] **P5-01** Setup Supabase otomatis lewat `npm run setup` (buat project, keys → `.env.local`, `supabase link`, migrasi awal) · Ref: 32, 51
- [ ] **P5-02** **Kode undangan & redeem**: tabel kode (batas pakai, kedaluwarsa, pembuat), tukar kode saat daftar, tes · Ref: 32
- [ ] **P5-03** Daftar (kode + email + password + konfirmasi 18+) & login + lupa password + rate limit · Ref: 32, 40
- [ ] **P5-04** RLS + uji akses (pemain hanya bisa mengubah datanya sendiri) · Ref: 32
- [ ] **P5-05** Buat karakter pertama kali ala The Sims (nama, bentuk dasar, asal kawasan) tersimpan di akun · Ref: 15, 32
- [ ] **P5-06** Prototipe **server dunia otoritatif** sesuai hasil riset P1C-04 (deploy otomatis, health check) · Ref: 02, 30 · catatan 2026-12-10: titik awal jam bersama (`TIME.epochMs` = 5 Jan 2026) membuat HUD sudah "Tahun 73"; tetapkan epoch saat dunia dibuka untuk umum (per server) supaya pemain mulai di Tahun 1
- [ ] **P5-07** Pilih server dunia (daftar server, isi/penuh, gabung server teman) · Ref: 30, 40
- [ ] **P5-08** Simpan progres pemain & dunia di server (rumah, ladang, inventori, uang) + versi + migrasi · Ref: 32
- [ ] **P5-09** Kavling rumah per kawasan: pemain baru mendapat rumah di asal kawasannya; kapasitas per server · Ref: 14, 30
- [ ] **P5-10** Akun tes otomatis (banyak pemain) + fixture login Playwright + pembersihan data tes · Ref: 50, 51
- [ ] **P5-11** Keep-alive & pemantauan biaya/kuota (Supabase, server dunia, Vercel) · Ref: 32, 51

**Kriteria selesai P5:** orang dengan kode bisa daftar, membuat karakter, masuk server dunia & progresnya tersimpan di server.

---

## P6 · Dunia Online Bersama (MMO ringan, ADR-043)
- [ ] **P6-01** Pemain lain terlihat di dunia: posisi dari server + interpolasi + nama di atas kepala · Ref: 30
- [ ] **P6-02** **Interest management**: hanya pemain & objek di sekitar yang dikirim (per chunk), hemat bandwidth · Ref: 30
- [ ] **P6-03** Jam, cuaca & hari bersama dari server untuk semua pemain · Ref: 30, 11
- [ ] **P6-04** Aksi lewat server (cmd → server → ack/patch) + prediksi & rollback · Ref: 30, 02
- [ ] **P6-05** NPC bersama (jadwal & posisi sama untuk semua pemain di server) · Ref: 18, 30
- [ ] **P6-06** Ladang & ternak milik pemain disinkron ke pemain lain yang lewat; tidak bisa diganggu orang lain · Ref: 12, 30
- [ ] **P6-07** Rumah pemain: pintu terkunci; masuk hanya kalau pemilik di rumah & sudah **ditemui untuk minta izin** · Ref: 14, 30
- [ ] **P6-08** Emote + chat bubble + chat dekat & pesan pribadi (app Chat) · Ref: 30, 40
- [ ] **P6-09** Reconnect, antrean Command, overlay koneksi putus · Ref: 30
- [ ] **P6-10** E2E multi-pemain otomatis (beberapa browser context) + masuk CI · Ref: 30, 50
- [ ] **P6-11** Uji beban server dunia (ratusan klien bot) + target kapasitas per server · Ref: 30, 50

**Kriteria selesai P6:** banyak pemain bisa bertemu, ngobrol & bertani di satu dunia yang sama dari perangkat berbeda. 🎉 **Rilis v0.3: DUNIA ONLINE**

---

## P6B · Keamanan, Komunitas & Backoffice (ADR-043)
- [ ] **P6B-01** Profil pemain (nama, foto karakter, bio singkat, asal kawasan) + lihat profil pemain di dekat · Ref: 30, 40
- [ ] **P6B-02** Teman: kirim/terima permintaan, daftar teman, lihat teman online & lokasinya (kalau diizinkan) · Ref: 30, 40
- [ ] **P6B-03** **Bisukan, blokir & lapor** (satu ketukan, selalu terlihat) + filter kata kasar chat · Ref: 30, 31
- [ ] **P6B-04** Antrean laporan + bukti (log chat) + sanksi (peringatan, bisu sementara, suspend, banned) · Ref: 32
- [ ] **P6B-05** **Dashboard backoffice** (permintaan user 2026-12-08): kode undangan/redeem, cari & kelola pemain, **tambah/kurangi uang, diamond & item pemain** (wajib alasan + log audit), laporan & moderasi, status server dunia & pemain online, pengumuman, statistik dasar · Ref: 32, 40
- [ ] **P6B-06** Kebijakan privasi & syarat layanan (UU PDP), persetujuan saat daftar, hapus akun & data · Ref: 32
- [ ] **P6B-07** Anti-spam & rate limit chat/aksi + deteksi curang dasar di server · Ref: 30, 32
- [ ] **P6B-08** Kode undangan per pemain (ajak teman) dengan batas · Ref: 32
- [ ] **P6B-09** E2E keamanan: pemain yang diblokir tidak terlihat/terdengar, laporan masuk backoffice, akun di-banned tidak bisa masuk · Ref: 50

**Kriteria selesai P6B:** pemain bisa berteman & melindungi diri (bisukan/blokir/lapor); admin bisa mengelola kode, pemain, laporan & server dari backoffice.

---

## P7 · Karakter & Outfit
> 📣 **P7-02**: karakter dibuat pemain sendiri lewat pembuat karakter (ADR-043); tidak ada data, foto, atau ciri orang sungguhan.

- [ ] **P7-01** Sistem layered sprite chibi (bake layer ke satu tekstur untuk billboard) · Ref: 15
- [ ] **P7-02** Layer karakter chibi (body, rambut, hijab, baju dasar) + `CREDITS.md` · Ref: 15, 42
- [ ] **P7-03** Character Creator **ala The Sims saat mulai** (nama, tubuh, wajah, kulit, rambut, hijab, mata, warna, baju awal, trait, ultah, asal kawasan; ADR-043) · Ref: 15, 16
- [ ] **P7-04** Potret dialog pemain (8 ekspresi) dibuat otomatis dari karakter buatan pemain · Ref: 15
- [ ] **P7-05** Slot outfit + `outfits.json` (≥ 40 item awal) + validasi · Ref: 15
- [ ] **P7-06** Lemari + preset outfit · Ref: 15
- [ ] **P7-07** Toko baju Cihampelas + ruang ganti (preview 4 arah) · Ref: 15
- [ ] **P7-08** Hadiahkan baju ke teman/pasangan + outfit terlihat pemain lain secara realtime · Ref: 15, 30
- [ ] **P7-09** Efek ringan outfit (warmth, baju kerja) · Ref: 15

**Kriteria selesai P7:** pemain membuat karakternya sendiri ala The Sims, bisa beli & ganti baju, pemain lain melihat perubahannya. 🎉 **Rilis v0.4**

---

## P8 · HP, NPC, Dialog & Quest
> 📣 **P8-03**: semua NPC & keluarga NPC fiksi (`docs/18`); tidak meminta data keluarga/teman asli (ADR-043).

- [ ] **P8-01** Kerangka HP (app launcher, navigasi, wallpaper) · Ref: 40 · siapkan **tingkat HP** (beli/upgrade di Revy Komputer membuka kamera lebih jernih, album lebih besar, video call; casing & aksesori) dan laptop di rumah (kerja dari rumah, jual hasil panen online), masukan user 2026-12-08
- [ ] **P8-02** App Quest, Kalender, Cuaca, Peta (dasar) · Ref: 40
- [ ] **P8-03** Data NPC + spawn + potret · Ref: 18
- [ ] **P8-04** Pathfinding EasyStar + jadwal harian & override · Ref: 18
- [ ] **P8-05** Dialog berkondisi (kondisi, variabel, prioritas, cooldown) + test · Ref: 18
- [ ] **P8-06** Pertemanan NPC + hadiah (loved..hated) + ultah NPC · Ref: 18
- [ ] **P8-07** Quest engine (objectives via event, rewards, state machine) + test · Ref: 19
- [ ] **P8-08** Quest harian + papan warga Alun-alun · Ref: 19
- [ ] **P8-09** Cutscene engine (script JSON, sinkron host); **keputusan user 2026-11-25: cutscene TIDAK bisa di-skip** saat bermain (input dikunci, letterbox), termasuk **intro pembuka** & adegan **walkthrough** di momen pertama penting (bertani, ke kota, dll.); tonton ulang dari Album boleh ditutup kapan saja → perbarui docs/19 §4 (aturan skip lama) + ADR · Ref: 19
- [ ] **P8-10** 10 NPC pertama dengan jadwal & dialog (termasuk keluarga fiksi di Buahbatu) · Ref: 18 · termasuk **nelayan Pantai** (rumah + toko pancing: alat pancing, umpan; berjaga di lapak dermaga P1B-18, permintaan user 2026-12-10) & **penjual pancing di dekat sungai besar/curug** (masukan user 2026-12-08, docs/18) · **Revy** (toko bunga & bibit, terkenal dengan Sonnenblume) & ibunya **Mami Revy** (toko Revy Komputer), masukan user 2026-12-08, docs/18
- [-] **P8-11** Isi kuesioner personal + `personal/` + fallback `personal.example` · Ref: 43 · ❌ dibatalkan 2026-12-08: tanpa konten pribadi (ADR-043)
- [ ] **P8-12** Bab 1 "Pendatang Baru" · Ref: 19
- [ ] **P8-13** Bab 2 "Kenalan" (fiksi, ADR-043): quest sosial yang mengajak pemain baru menyapa & melakukan kegiatan bareng pemain lain (mancing, panen, ngopi) · Ref: 19
- [ ] **P8-14** Bab 3 "Ngopi di Braga" · Ref: 19

**Kriteria selesai P8:** kota terasa hidup, ada cerita yang bisa diikuti sampai Bab 3. 🎉 **Rilis v0.5**

---

## P9 · Kebutuhan, Mood & Hubungan
- [ ] **P9-01** Needs (energi, lapar, sosial, hiburan) + HUD + test · Ref: 16
- [ ] **P9-02** Moodlet & perhitungan mood + test · Ref: 16
- [ ] **P9-03** Trait & aspirasi (data + efek) · Ref: 16
- [ ] **P9-04** Meter Pertemanan & Romansa antar pemain + test · Ref: 16
- [ ] **P9-05** Menu interaksi radial + model Ajak → Terima/Tolak · Ref: 16, 30
- [ ] **P9-06** Animasi interaksi berdua (peluk, gandeng, dansa, foto) · Ref: 16, 15
- [ ] **P9-07** Tahap hubungan **antar pemain** (ADR-043) + gate event (wajib berdua online) + **durasi minimal tiap tahap, nembak/lamaran oleh siapa saja, bisa diterima/ditunda/ditolak + jeda coba lagi, wajib bawa bunga** (`docs/16`, permintaan user) · Ref: 16
- [ ] **P9-08** Aktivitas kencan (ngopi, city light Dago, kuliner malam) · Ref: 16
- [ ] **P9-09** Interaksi saat pasangan offline (karakter tidur, kejutan, Bonus Kangen) · Ref: 16
- [ ] **P9-10** Quest romantis (≥ 10) · Ref: 19
- [ ] **P9-11** Bab 4 & 5 (PDKT → jadian, antar pemain) + event "Main ke Rumah" (rumah pemain) + album kenangan bersama dari foto in-game · Ref: 19, 16
- [ ] **P9-12** Album Kenangan (foto, teks, audio) di app Album · Ref: 43, 31

**Kriteria selesai P9:** dua pemain bisa kenalan, PDKT & jadian di dunia bersama dengan momen yang berkesan (semua dengan persetujuan kedua pihak). 🎉 **Rilis v0.6**

---

## P10 · Aktivitas
- [ ] **P10-01** Mancing: minigame + `fish.json` (≥ 30) + test seleksi ikan; ikan bisa **dijual, dimasak, dihadiahkan ke pasangan, atau diberi ke kucing** (masukan user 2026-11-25) · Ref: 20
- [ ] **P10-02** Masak: dapur, resep Sunda (≥ 20 awal), buff, masak berdua; bahan dari **hasil panen sayur, buah & hewani** (telur, susu, ikan); **buku resep** (resep terbuka dari NPC/TV/coba-coba, tercatat di buku); ambil bahan langsung dari kulkas (permintaan user: selayaknya kehidupan nyata) · Ref: 20
- [ ] **P10-03** Crafting lengkap (kategori, resep terbuka via skill) · Ref: 20
- [ ] **P10-04** Mode foto (pose, filter, bingkai) + simpan album + sinkron Storage + **cetak foto** di Revy Komputer jadi pajangan rumah/album (masukan user 2026-12-08) · Ref: 20
- [ ] **P10-05** Ensiklopedia koleksi · Ref: 21
- [ ] **P10-06** Gua Tangkuban lantai 1–10 (template, bijih, puzzle, lentera) · Ref: 20
- [ ] **P10-07** Museum Geologi (donasi + hadiah) · Ref: 20
- [ ] **P10-08** Upgrade alat di pandai besi · Ref: 12
- [ ] **P10-09** Minigame Balok Braga + papan skor rumah · Ref: 20
- [ ] **P10-09b** **Pemandian air hangat** (permintaan user 2026-11-26), terinspirasi pemandian air panas sekitar Tangkuban/Ciater: kolam berbatu beruap di lereng gunung, berendam memulihkan stamina & mengurangi capek, hangat sampai malam; berendam berdua menaikkan kedekatan (+ event malam berbintang); buka sepanjang tahun, paling ramai musim hujan · Ref: 10, 20
- [ ] **P10-10** Minigame Catur/Congklak & Tebak Gambar (versus pasangan) + **pojok game Revy Komputer** (arcade/balapan 2–4 pemain, tempat kencan & nongkrong; masukan user 2026-12-08) · Ref: 20
- [ ] **P10-11** Serangga & forage (masukan user 2026-12-07: **bunga 3D di padang bisa dipetik** → masuk tas, hilang dari tanah, tumbuh lagi beberapa hari kemudian; terlihat sama oleh semua pemain) · Ref: 20

**Kriteria selesai P10:** banyak hal untuk dilakukan selain bertani. 🎉 **Rilis v0.7**

---

## P11 · Voice
- [ ] **P11-01** Blip suara karakter (WebAudio, profil per karakter) · Ref: 31
- [-] **P11-02** Pemutar suara kenangan (+ subtitle opsional) · Ref: 31 · ❌ dibatalkan 2026-12-09: tanpa konten pribadi (ADR-043)
- [ ] **P11-03** Voice note: rekam, upload, mailbox, signed URL, putar · Ref: 31, 32
- [ ] **P11-04** Lampirkan voice note ke hadiah · Ref: 31
- [ ] **P11-05** Akun **LiveKit** (Cloud) + token dari server dunia + env `LIVEKIT_*` menggantikan `METERED_*` (`.env.example`, `doctor`, `setup`, docs/51; ADR-044) · Ref: 31, 51
- [ ] **P11-06** Voice proximity lewat LiveKit: satu room per server dunia, langganan jalur pemain dekat dari indeks chunk, blokir ditegakkan server · Ref: 31, 30
- [ ] **P11-07** Proximity gain + indikator bicara + push-to-talk/open mic · Ref: 31
- [ ] **P11-08** App Telepon (panggil, ringtone, angkat, fallback voice note) · Ref: 31

**Kriteria selesai P11:** bisa ngobrol pakai suara di dalam game, makin dekat makin jelas. 🎉 **Rilis v0.8**

---

## P12 · Kendaraan & Peta Bandung
- [ ] **P12-01** Art & map final: Dago, Braga, Cihampelas + nama tempat asli dari OSM (ADR-023) · Ref: 10, 42 · peta padat isi, rumput kosong secukupnya (masukan user 2026-12-08); **tata jalan kota tersusun rapi** (lihat masukan 2026-12-10 di P12-03)
- [ ] **P12-02** Art & map final: Gedung Sate, Alun-alun, Pasar Baru + nama tempat asli dari OSM (ADR-023) · Ref: 10, 42
- [ ] **P12-03** Art & map final: **Buahbatu ⭐** (kawasan hunian dengan kavling rumah pemain, deretan jajanan Jl. Buahbatu) + nama tempat asli dari OSM (ADR-023) · Ref: 10, 14 · masukan user 2026-12-10: "susunan kotanya masih kurang bagus, masih kosong bgt … jalanan berantakan gak tersusun, kayak pedesaan" → **tata ulang jaringan jalan** (hierarki jelas: jalan utama → jalan lingkungan → gang, blok/kavling teratur, persimpangan rapi) & **isi padat** (rumah berderet, toko, warung, pohon peneduh, tiang, tanda); mulai dengan render beberapa usulan tata kota untuk dipilih user
- [ ] **P12-04** Angkot + halte (fast travel berbayar, jam operasi, Mang Oleh) · Ref: 14
- [ ] **P12-05** Sistem kendaraan: naik/turun, tile `road`, kecepatan, bensin, parkir · Ref: 14 · kalau kamera kendaraan bisa memandang lebih jauh dari cincin chunk, buat LOD jauh (ADR-042; tes `viewReach` akan gagal sebagai pengingat)
- [ ] **P12-06** Sepeda & motor + dealer · Ref: 14
- [ ] **P12-07** Bonceng pasangan (ajak/terima, sinkron, poin Romansa) · Ref: 14, 16
- [ ] **P12-08** App Ojek + App Peta lengkap · Ref: 14, 40
- [ ] **P12-09** Kustom kendaraan (warna, stiker, helm) · Ref: 14
- [ ] **P12-10** Karier tambahan: Kreatif & Pariwisata + **karier IT di Revy Komputer** (bos Mami Revy: teknisi paruh waktu dengan minigame rakit PC/servis HP → teknisi → programmer → buka jasa sendiri; kursus komputer menaikkan skill; servis HP pemain yang rusak, mis. kecebur saat mancing; masukan user 2026-12-08) · Ref: 13, 18

**Kriteria selesai P12:** keliling Bandung (sampai Buahbatu) pakai motor sambil bonceng pasangan. 🎉 **Rilis v0.9**

---

## P13 · Properti, Kredit & Pernikahan
- [ ] **P13-01** Sistem kredit (DP, tenor, cicilan Senin, denda, skor bank) + test lengkap · Ref: 14, 13
- [ ] **P13-02** Bank (Pak Dadang) + app Bank: tabungan, transfer, kredit · Ref: 13
- [ ] **P13-03** Rumah awal di asal kawasan (ADR-043) + sewa/beli hunian: kos → kontrakan → rumah · Ref: 14
- [ ] **P13-04** Mode dekor ala Sims (grid, rotasi, **drag & drop** mouse/jari, undo, wallpaper/**cat dinding**/lantai per ruangan, realtime berdua) · Ref: 14
- [ ] **P13-04b** Build Mode ala Sims (keputusan user 2026-11-25, opsi A): gambar/hapus dinding, bentuk ruangan, pasang pintu & jendela, denah bisa diubah di rumah milik sendiri (bukan kos/sewa) · Ref: 14
- [ ] **P13-04c** Renovasi/upgrade lewat tukang ala HM (Mang Engkos): tambah kamar, dapur, kamar mandi, lantai 2; bayar tunai/kredit, selesai 2–7 hari game · Ref: 14
- [ ] **P13-05** `furniture.json` (≥ 80) + toko furnitur + skor rumah · Ref: 14
- [ ] **P13-06** Berkunjung ke rumah pemain lain: pemilik harus di rumah, tamu menemui & minta izin dulu, pemilik menerima/menolak (ADR-043) · Ref: 14
- [ ] **P13-07** Beli tanah + konstruksi bangunan (kandang, greenhouse, gudang) · Ref: 14
- [ ] **P13-08** Bab 6 & Proyek Revitalisasi awal (Lembang Hijau) · Ref: 21, 19
- [ ] **P13-09** Bab 7: Lamaran antar pemain (toko perhiasan, pilih lokasi, cutscene) · Ref: 16, 18, 19
- [ ] **P13-10** Bab 8 Persiapan & upacara pernikahan + bulan madu · Ref: 16, 19 · masukan user 2026-12-08: urus berkas dulu ke **KUA**/Catatan Sipil, **rencana anggaran bersama** (katering, WO, dekorasi, undangan, baju, dokumentasi), tempat nikah **masjid/gereja/aula** (docs/16); resepsi dengan cutscene sinematik + **video perjalanan cinta** dari momen in-game
- [ ] **P13-11** Dompet & aset bersama, pindah serumah · Ref: 13, 14
- [ ] **P13-12** Mobil + kredit mobil · Ref: 14
- [ ] **P13-13** Rumah Impian (bangun di tanah sendiri) · Ref: 14

**Kriteria selesai P13:** menikah di game, punya rumah sendiri dengan KPR. 🎉 **Rilis v0.10**

---

## P14 · Keluarga & Anak
- [ ] **P14-01** Keputusan punya anak / adopsi (persetujuan berdua); **opsional sepenuhnya** (ADR-028): tanpa desakan NPC/quest, jalur tanpa anak sama lengkap & bahagia (rumah penuh kucing, kebun, jalan-jalan berdua) · Ref: 17
- [ ] **P14-02** Masa penantian + quest persiapan + cutscene kelahiran · Ref: 17
- [ ] **P14-03** Bayi: kebutuhan, perawatan, babysitter · Ref: 17
- [ ] **P14-04** Tumbuh kembang (bayi → balita → anak → remaja) + test · Ref: 17
- [ ] **P14-05** Penampilan & trait warisan · Ref: 17
- [ ] **P14-06** Sekolah: daftar, biaya, PR minigame, rapor, acara sekolah · Ref: 17
- [ ] **P14-07** Anak membantu + aktivitas keluarga + foto keluarga tahunan · Ref: 17
- [ ] **P14-08** App Keluarga + pohon keluarga · Ref: 17, 40
- [ ] **P14-09** Bab 9 & 10 · Ref: 19

**Kriteria selesai P14:** punya anak yang tumbuh dan sekolah. 🎉 **Rilis v0.11**

---

## P15 · Festival, Event & Endgame
- [ ] **P15-01** Sistem festival + 8 festival (`19` §5) · Ref: 19
- [ ] **P15-02** Ulang tahun pemain & anniversary jadian/nikah in-game + kejutan dari teman/pasangan yang tersembunyi dari yang berulang tahun · Ref: 19
- [ ] **P15-03** Event acak harian · Ref: 19
- [ ] **P15-04** Skill 6 jenis + perk Lv5/Lv10 · Ref: 21
- [ ] **P15-05** Proyek Revitalisasi lengkap (6 proyek) · Ref: 21
- [ ] **P15-06** Area Ciwidey & Situ Patenggang · Ref: 10
- [ ] **P15-07** Gua Tangkuban lantai 11–20 + Saung Udjo (ritme angklung duet) · Ref: 20
- [ ] **P15-08** Achievement (≥ 100) · Ref: 21
- [ ] **P15-09** Karier Agribisnis & Pendidikan + Lv10 bisnis sendiri · Ref: 13
- [ ] **P15-10** Meter Kesempurnaan Hidup + konten tahun 3+ (legendaris, event langka) · Ref: 21
- [ ] **P15-11** Legacy anak (kelulusan, jalan hidup) · Ref: 17
- [ ] **P15-12** NPC lengkap (20–25) + heart events · Ref: 18

**Kriteria selesai P15:** selalu ada tujuan baru setiap musim dan tahun. 🎉 **Rilis v0.12**

---

## P16 · Polish & Rilis v1.0
- [ ] **P16-01** Audio lengkap (musik area/musim, ambience, SFX) · Ref: 41
- [ ] **P16-02** Tutorial bertahap · Ref: 40
- [ ] **P16-03** Pengaturan lengkap (audio, kontrol remap, teks, aksesibilitas) · Ref: 40
- [ ] **P16-04** Gamepad support · Ref: 40
- [ ] **P16-05** Optimasi performa HP (budget `50` §6) · Ref: 50
- [ ] **P16-06** Balancing pass ekonomi & progresi (simulasi 3 tahun) · Ref: 13, 21
- [ ] **P16-07** Layar Kredit (dari `CREDITS.md`) · Ref: 42
- [ ] **P16-08** Perluas E2E: playthrough tahun 1 dipercepat (solo & berdua) + perf test di CI · Ref: 50
- [ ] **P16-09** Playtest tertutup dengan kode undangan + perbaikan bug · Ref: 50
- [ ] **P16-09b** **Repo GitHub diubah ke private** (wajib, keputusan user: repo publik hanya sementara demi CI gratis tak terbatas) + sesuaikan CI dengan kuota repo privat (kurangi shard/jalankan E2E penuh hanya di `main`), pastikan secret & deploy tetap jalan. Opsi (putuskan bersama user saat itu): pindahkan lagu dari Supabase (P5-11) ke git **hanya jika deploy juga dikunci**, karena repo privat tidak membuat link vercel.app privat; saran AI: lagu tetap di Supabase (terkunci login, gratis) · Ref: 51
- [ ] **P16-10** Checklist rilis (termasuk cek merek "Highland Days" di PDKI/DJKI sebelum monetisasi, P1C-06) + tag `v1.0.0` 🎉 · Ref: 50

---

## 💡 Backlog Ide
- **Jalur kamera judul pindah ke pulau Bandung** (P1C-06b): setelah pulau terisi bangunan & kebun teh, ganti `src/content/title-flight.json` ke `bandung` dengan rute kebun teh Lembang → curug → sungai → pantai (tes cincin chunk sudah siap).
*(Ide baru masuk sini dulu, dibahas sebelum masuk fase.)*
- *(dari user, 2026-12-10: "game ini mau kita jadikan seperti game instalan … PC, Android, kalo bisa iOS")* **Versi instalan**, satu kode yang sama: (1) **PWA dipoles** (sudah ada manifest + service worker): tombol "Pasang game" di layar judul, ikon & splash, aset disimpan permanen (persist storage), main offline sampai layar judul; (2) **Android** → Play Store lewat TWA/Capacitor (biaya daftar Google sekali ±US$25); (3) **PC** → installer Windows/Steam lewat Tauri (ringan, ±10 MB) atau Electron; (4) **iOS** → App Store lewat Capacitor (Apple Developer US$99/tahun, build di Mac/cloud, review lebih ketat). Catatan: pembelian diamond di dalam app toko wajib lewat Google Play Billing / Apple IAP (potongan 15–30%), rating usia & moderasi chat wajib untuk fitur 18+/kenalan; rekomendasi: PWA sekarang-sekarang (murah), Android + PC saat rilis v1, iOS setelahnya.
- *(dari user, 2026-12-10: token Cloudflare berizin penuh, "dimaksimalkan penggunaannya")* **Fitur Cloudflare lain** selain hosting aset (P0-16): (1) **Turnstile** (captcha tanpa teka-teki, gratis) di daftar akun 18+ & kode undangan untuk menahan bot (fase akun); (2) **Web Analytics** tanpa cookie untuk melihat jumlah pemain & perangkat tanpa melacak orang (backoffice); (3) **R2** untuk unggahan pemain (foto profil/screenshot) & cadangan data dunia, tanpa biaya transfer keluar; (4) **WAF/rate limit** di depan API multiplayer kalau dipindah ke domain sendiri.
- *(temuan 2026-12-10)* **E2E `travel.spec.ts` "pintu kos … Dago" gagal di lokal saat 3 worker paralel** (lolos berurutan & di CI; sudah terjadi sebelum P2-03): perjalanan ke pulau Dago lebih dari 10 dtk saat GPU/CPU dibagi. Opsi: batas waktu per perangkat, tandai `test.describe.configure({ mode: 'serial' })`, atau percepat muat area tujuan.
- *(dari user, 2026-12-08, ADR-043 poin 10)* **Toko premium / monetisasi**: beli uang game, **diamond** (mata uang premium), & **percepat waktu** milik sendiri (tanaman, bangunan, energi; jam dunia tetap bersama). Perlu desain + riset payment gateway Indonesia, PSE/pajak, refund & anti pay-to-win sebelum dijadikan fase. Dashboard backoffice (P6B-05) sudah disiapkan untuk menambah uang/diamond/item
- *(teknis, 2026-12-05, dari P1B-06b1)* `verify` lokal hanya menjalankan snapshot HP untuk spec khusus HP; isi dunia baru bisa mengubah **versi HP saja** dari snapshot desktop (layar lebih lebar, contoh `air-tepi-dekat` kena batu manual) sehingga CI merah sekali (run 47507036466). Ide: saat isi dunia berubah (`src/world`, `public/assets/world`, `scripts/world`), `e2e:affected` ikut menjalankan proyek HP untuk spec bersnapshot yang terdampak.
- *(teknis, 2026-12-03, dari P1B-05g)* Di SwiftShader, **tangkapan layar pertama** sesudah jam manual masih makan ±0,8 dtk per frame yang digambar selama jam manual (skenario cipratan 16–24 dtk; tangkapan berikutnya 0,3 dtk). Bukan audio/kamera, dan jam nyata sebentar sebelum freeze tidak membantu. Selidiki compositor Chromium headless (mis. `--disable-gpu-compositing`, `--enable-begin-frame-control`, atau tangkap langsung dari kanvas) supaya batas tangkap 60 dtk tidak perlu.
- *(teknis, 2026-12-03, pantau)* Tes tersangkut 60 dtk saat **membuka konteks browser** (`Failed to find browser context`) tidak muncul lagi sejak `advance()` menunggu GPU (run 47043978463 & 47048878840, 0 retry). Kalau muncul lagi, selidiki sisi Chromium/SwiftShader
- *(teknis, 2026-12-03)* Mesin CI kadang tertahan di luar kendali saat **checkout** (hingga 7,8 menit, `fetch-depth: 0`) atau **pemasangan Chromium** (mirror apt Azure hingga 8 menit): pertimbangkan checkout dangkal + ambil `main` saja untuk `stale`, dan cache paket apt **tanpa** mengubah font yang dipakai snapshot Linux
- Kalender event musiman tahunan (Ramadan/Lebaran, Natal) yang bisa diaktifkan di pengaturan
- Mode "surat masa depan" (tulis surat yang baru bisa dibuka 1 tahun nyata kemudian)
- Hewan langka di Tahura (lutung)
- Kafe milik sendiri bisa didekor penuh
- Mini video pendek in-game: rekam GIF momen berdua
- *(teknis, dari P0-08)* Teks Phaser pakai **BitmapText** (font pixel di-bake jadi atlas) supaya tepi huruf 100% tajam; `fillText` canvas masih memberi antialias 1 px di tepi glyph. Cocok digarap bareng pipeline aset P1-01.
- *(dari user, dikerjakan bareng P5-04)* Layar judul beranimasi: huruf judul bergelombang pelan, subtitle muncul pelan, awan/parallax & kilau stroberi; hormati `prefers-reduced-motion`. *(sebagian sudah di P1-15: huruf bergelombang, kilau, logo memantul; sisa: subtitle muncul pelan, awan/parallax)*
- *(dari user, 2026-11-24)* **Warga figuran ala GTA**: orang-orang tanpa nama yang jalan kaki, nongkrong, naik motor/angkot di kota (Braga, Alun-alun, Dago) supaya Bandung terasa ramai; beda dari NPC bernama di `18` (P8). Bisa disapa singkat, tanpa hubungan/quest. Perlu dibahas: kepadatan per area & jam, sinkron 2 pemain (cukup deterministik dari seed, tidak dikirim lewat jaringan), batas performa HP. Kandidat fase: P12 (kendaraan & peta Bandung).
- *(dari user, 2026-11-25)* **Dunia luar menyambung tanpa loading (open world)**: area luar jadi satu dunia ber-*chunk* yang dimuat/dibuang otomatis sambil berjalan; interior tetap transisi. Alasan user: daerah terpotong loading bikin 2 pemain di tempat berbeda terasa sepi; dunia menyambung = bisa saling menyusul/papasan. Konsep user: **dunia pulau tanpa ujung jalan** (seperti GTA / game farming klasik), batas dunia = pantai & laut, bukan tembok/ujung peta. Keputusan arsitektur besar (pipeline peta, kamera, sinkron 2 pemain beda chunk, performa HP, jarak Bandung dipadatkan) → **putuskan + ADR sebelum peta luar berikutnya dibuat** (bukan menunggu P12). **Air (user 2026-11-25)**: sungai tidak boleh buntu; jaringan sungai antar-area menyambung, ada **sungai besar penghubung antar desa** (dilintasi jembatan), semuanya **bermuara ke laut** yang mengelilingi pulau.
- *(dari user, 2026-11-25)* **Duduk di kursi/bangku** (taman, kafe, rumah): interaksi "Duduk" + animasi duduk, 2 pemain bisa duduk bersebelahan, kamera mendekat; cocok untuk momen berdua.
