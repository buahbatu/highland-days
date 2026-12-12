# 04 · Catatan Keputusan (ADR)

Setiap keputusan teknis/desain penting dicatat di sini supaya tidak diperdebatkan ulang. Tambah ADR baru di bagian bawah dengan template yang ada di akhir file.

---

### ADR-001 · 2D pixel top-down, bukan 3D
- **Status**: Diganti oleh ADR-022 (2026-11-24)
- **Konteks**: Ingin nuansa Harvest Moon, banyak sistem (farming grid, dekor, NPC). 3D jauh lebih berat dikerjakan.
- **Keputusan**: 2D pixel top-down dengan Phaser.
- **Konsekuensi**: Aset gratis berlimpah, grid farming/dekor sederhana. Visual "mirip wajah" dicapai lewat potret dialog.

### ADR-002 · TypeScript strict
- **Keputusan**: Seluruh kode TS strict.
- **Alasan**: Proyek jangka panjang, banyak sistem, dikerjakan bareng AI, jadi tipe mencegah banyak bug.

### ADR-003 · Supabase (bukan Firebase) + keep-alive cron
- **Konteks**: Butuh Auth, DB, Realtime (multiplayer + presence), Storage (voice note). Supabase free tier mem-*pause* project yang tidak aktif ±7 hari.
- **Keputusan**: Supabase + Vercel Cron harian yang melakukan query ringan.
- **Konsekuensi**: Dashboard tabel enak dipakai, Realtime Presence/Broadcast cocok untuk multiplayer. Perlu dipantau kalau kebijakan pause berubah.

### ADR-004 · Art direction LPC 32px
- **Status**: Diganti oleh ADR-022 (2026-11-24)
- **Konteks**: Butuh karakter berlapis (ganti baju) gratis dan konsisten. Aset 16px (Sprout Lands) tidak cocok dengan karakter LPC.
- **Keputusan**: Seluruh aset mengikuti gaya **LPC, tile 32×32**. Landmark Bandung digambar sendiri mengikuti palet LPC.
- **Konsekuensi**: Wajib mematuhi lisensi LPC (CC-BY-SA/GPL/OGA-BY) dan mencatat kredit di `CREDITS.md`. Alternatif berbayar: Mana Seed (16px), hanya kalau seluruh gaya ikut diganti.

### ADR-005 · UI menu memakai Preact DOM overlay
- **Keputusan**: Dunia game di canvas Phaser; HUD, HP, menu, dan dialog di Preact.
- **Alasan**: Menu kompleks (grid inventory, toko, lemari, bank) jauh lebih mudah, responsif, dan aksesibel di DOM.
- **Konsekuensi**: Komunikasi Phaser ↔ UI hanya lewat EventBus + store.

### ADR-006 · Host-authoritative tanpa server sendiri
- **Status**: Diganti oleh ADR-043 & ADR-044 (server dunia otoritatif).
- **Konteks**: Hanya 2 pemain, tanpa VPS.
- **Keputusan**: Pemain yang online duluan menjadi **host**: menjalankan jam, cuaca, NPC, dan memvalidasi Command. Pemain lain mengirim Command ke host. Host menyimpan ke DB.
- **Konsekuensi**: Perlu mekanisme handover saat host keluar (`30-multiplayer.md`).

### ADR-007 · Empat musim fantasi
- **Konteks**: Bandung aslinya punya musim hujan/kemarau, tapi gameplay Harvest Moon butuh 4 musim.
- **Keputusan**: Pakai Semi/Panas/Gugur/Dingin versi "Bandung fantasi" (salju tipis di musim dingin).
- **Konsekuensi**: Nama musim bisa di-rename lewat i18n kalau nanti mau diganti.

### ADR-008 · Semua mutasi state lewat Command
- **Alasan**: Testable, bisa di-replay, siap jaringan. Lihat `02-arsitektur.md` §4.

### ADR-009 · Tanpa hukuman berat
- **Keputusan**: Tidak ada kematian, penyitaan, atau game over. Kegagalan = konsekuensi kecil yang lucu (surat teguran, pingsan lalu bangun di rumah, mood turun).

### ADR-010 · Konten personal privat
- **Status**: Diubah 2026-11-23 (keputusan user di P0-00)
- **Keputusan awal**: Repo GitHub **private**. Foto/audio personal disimpan di folder `src/content/personal/` (gitignore) atau bucket Supabase **privat**.
- **Perubahan**: Repo GitHub **public selama masa development** supaya menit GitHub Actions tidak terbatas. Saat game final/stabil, repo diubah ke **private**. Docs desain (termasuk nama pemain) di-commit apa adanya atas persetujuan user.
- **Tetap berlaku**: ~~foto, audio, kuesioner, dan isi `src/content/personal/` tidak pernah di-commit~~ → **diganti ADR-033 (2026-11-26)**: konten personal kini di-commit atas keputusan user. Rahasia (token/kunci) tetap tidak pernah di-commit.
- **Konsekuensi**: Isi repo selama public bisa sudah di-clone/fork/cache pihak lain. Mengubah ke private nanti tidak menariknya kembali.

### ADR-011 · IndexedDB untuk save lokal
- **Alasan**: Batas localStorage ±5MB dan sinkron (blocking). IndexedDB lebih besar dan async.

### ADR-012 · Dunia bersama wajib online
- **Keputusan**: Mutasi dunia bersama membutuhkan koneksi. Saat koneksi putus ada *grace period*: Command diantrekan maks. 60 detik, setelah itu game di-pause dengan layar "Menyambung ulang…".
- **Alasan**: Menghindari konflik save yang rumit.

### ADR-013 · Tes dijalankan AI, deploy hanya lewat CI
- **Keputusan**: Semua verifikasi (unit, E2E, multiplayer 2 browser, visual, performa) ditulis dan dijalankan AI agent. Deploy production hanya dari CI yang hijau.
- **Alasan**: User tidak perlu ngetes manual; bug tertangkap sebelum sampai ke pemain.
- **Konsekuensi**: Game wajib punya test hook (`window.__BB__`) dan mode deterministik (seed + freeze). Playtest manusia hanya untuk "rasa main".

### ADR-014 · Akun per folder (multi-proyek di satu perangkat)
- **Status**: Diterima (P0-00, 2026-11-23)
- **Konteks**: Satu perangkat dipakai banyak proyek dengan akun berbeda; push/deploy tidak boleh nyasar ke akun lain. Hasil pemeriksaan proyek lain (tanpa membaca nilai rahasia):
  - **Semua (kelola, prins, shaflow, kis)**: remote HTTPS, identitas + credential helper per akun lewat `includeIf "gitdir:…"` di `~/.gitconfig` → `~/.gitconfig-<proyek>`. Tidak ada SSH alias.
  - **gh**: keempat akun login bersamaan di keyring `gh` (akun aktif global: `satuteknologi-id`).
  - **shaflow** (paling rapi): wrapper `scripts/platform.mjs` → `gh` diberi `GH_TOKEN` dari `gh auth token -u <akun>`, Vercel memakai `--global-config .vercel-cli` (login per folder), Supabase memakai `SUPABASE_ACCESS_TOKEN` dari file env lokal + CLI sebagai devDependency.
  - **kis**: deploy lewat GitHub Actions, `vercel.json` → `git.deploymentEnabled: false`.
- **Keputusan**: Pakai pola **shaflow**, dengan akun GitHub **`buahbatu`** (email commit dari user):
  1. Git: identitas & credential helper di **`git config --local`** repo ini (bukan `includeIf` di `~/.gitconfig`, supaya file global tidak disentuh). Helper meminta token **dinamis** dari `gh auth token -u highlanddays` (dulu `buahbatu`; akun GitHub diganti nama 2026-12-09, nama login lama di keyring `gh` dipakai sebagai cadangan), jadi tidak ada token tertulis di file config.
  2. `gh`: akun `buahbatu` ditambahkan ke keyring `gh` lewat device login, lalu akun aktif global dikembalikan ke semula (`gh auth switch`). Perintah proyek memakai `node scripts/platform.mjs gh …`.
  3. Vercel: `node scripts/platform.mjs vercel …` (`--global-config .vercel-cli`, plus `--token`/`--scope` dari `.env.local` kalau diisi).
  4. Supabase: `node scripts/platform.mjs supabase …` dengan `SUPABASE_ACCESS_TOKEN` dari `.env.local`; CLI dipasang sebagai devDependency saat dibutuhkan (P5-01).
  5. Login browser dibuka di Chrome profil **Kelola POS** (`--profile-directory="Profile 2"`); user cukup klik.
  6. Deploy hanya lewat CI (`git.deploymentEnabled: false`), sama seperti kis.
- **Konsekuensi**: `GH_TOKEN` di `.env.local` tidak wajib (opsional untuk CI/mesin lain). Folder `.vercel-cli/` wajib di-`.gitignore`. Kalau repo dipindah folder, config lokal ikut karena tersimpan di `.git/config`.

### ADR-015 · Login tertutup tanpa registrasi publik
- **Status**: Diganti oleh ADR-043 (daftar publik dengan kode undangan/redeem, 18+; detail `32` §2)
- **Konteks**: Game hanya untuk 2 orang, sedangkan URL Vercel bisa dibuka siapa saja.
- **Keputusan**: Sign up publik dimatikan sejak awal. Akun A & B dibuat oleh kita lewat script admin. Layar login hanya punya **Masuk** dan **Lupa password**. Lupa password **mendeteksi apakah email terdaftar** (lewat Vercel function + service role) sebelum mengirim email reset.
- **Alasan**: Tidak ada orang asing yang bisa masuk. Pesan "email belum terdaftar" lebih jelas untuk 2 pemain daripada pesan generik.
- **Konsekuensi**: Deteksi email membuka celah enumerasi akun, jadi endpoint wajib di-rate-limit. Konten personal tetap wajib dari bucket privat (bukan bundle JS), karena login tidak melindungi file statis. Detail: `32` §2.

### ADR-016 · Phaser 4 + versi toolchain awal
- **Status**: Diganti oleh ADR-022 (2026-11-24); bagian versi TypeScript tetap berlaku
- **Konteks**: `01` meminta "Phaser versi stabil terbaru". Per November 2026 versinya **4.2.1** (4.0 stabil sejak April 2026; 3.90 adalah rilis terakhir v3). Contoh kode di docs masih memakai API Phaser 3. TypeScript terbaru (7.x, compiler native) belum didukung `typescript-eslint` (peer `<6.1.0`).
- **Keputusan**: Pakai **Phaser 4.2.x** (`import * as Phaser from 'phaser'`). TypeScript dipin **~6.0** sampai `typescript-eslint` mendukung TS 7. Vite 8 (Rolldown): opsi build memakai `build.rolldownOptions`, dan Phaser dipisah ke chunk sendiri.
- **Alasan**: Phaser 4 adalah jalur yang masih dirawat; API scene/tilemap/arcade umumnya sama dengan v3. Pin TS mencegah lint rusak di P0-03.
- **Konsekuensi**: Contoh kode Phaser 3 di docs perlu dicek ulang saat dipakai (renderer, pipeline/filter, beberapa API geometri berubah). Naikkan TS ke 7 begitu `typescript-eslint` mendukung (cek di task chore).

### ADR-017 · Immer untuk Command (atomik + patch)
- **Status**: Diterima (P0-07, 2026-11-23)
- **Konteks**: `02` §4 membolehkan handler memutasi state "secara terkontrol" atau memakai Immer. Multiplayer butuh: Command gagal tidak boleh meninggalkan state setengah jadi, klien butuh rollback prediksi (P6-05), dan host butuh mengirim perubahan kecil (`state:patch`, P6-07).
- **Keputusan**: Dependency baru **`immer`** (±5 KB gzip). `CommandDispatcher` menjalankan handler di dalam `produceWithPatches`; handler memutasi `draft` lalu mengembalikan `succeed(events)` / `reject(reasonKey)`. State hasil di-*freeze*.
- **Alasan**: Atomik gratis (reject/throw → draft dibuang, termasuk state RNG), `patches` + `inversePatches` langsung jadi bahan sinkron & rollback, freeze mencegah mutasi diam-diam di luar Command.
- **Konsekuensi**: Handler wajib memakai `createRng(draft.world)` (bukan `Math.random`) dan tidak boleh me-*return* objek state baru dari recipe. Peta handler (`HandlerMap`) diwajibkan lengkap oleh TypeScript untuk setiap jenis Command.

### ADR-018 · Skala pecahan di layar HP yang pendek
- **Status**: Diganti oleh ADR-020 (2026-11-23)
- **Konteks**: Integer scaling murni (P0-05) membuat game di iPhone landscape (734×343, sedikit di bawah 360) hanya ×2 piksel fisik → memakai ±58% lebar layar.
- **Keputusan**: Di layar DPR ≥ 2, kalau integer mengisi < 80% ruang, pakai skala pecahan nearest-neighbor yang memenuhi layar. Di DPR < 2 (desktop/laptop) tetap integer murni.
- **Alasan**: Di layar sepadat HP/Retina, piksel game yang 1 piksel fisik lebih tebal tidak terlihat; di desktop (piksel fisik besar) ketidakrataan 2/3 px terlihat dan mengganggu saat kamera bergerak.
- **Konsekuensi**: Jendela browser desktop yang kecil (mis. 1366×657) tetap ×1 dengan bingkai lebar (perilaku lama). Kalau nanti terasa kurang, bisa ditinjau ulang (mis. mode "Isi layar" di Pengaturan, P16-03).

### ADR-019 · Kode tanpa komentar & padat, skrip otomasi dalam TypeScript
- **Status**: Diterima (2026-11-23, permintaan user). Menggantikan `03` §4 versi lama.
- **Konteks**: User tidak ingin ada komentar di kode dan ingin kode padat.
- **Keputusan**: Semua komentar dihapus dari kode (dijaga tes `tests/no-comments.test.ts` berbasis parser TypeScript). Prettier `printWidth` 110 → 140, baris kosong di dalam blok dihapus. Skrip `scripts/*.mjs` (yang tipenya dulu bergantung pada komentar JSDoc) diubah jadi `scripts/*.ts`, dijalankan langsung oleh Node 24. `tsconfig`: `erasableSyntaxOnly`, `allowImportingTsExtensions`, tanpa `allowJs`.
- **Alasan**: Tanpa JSDoc, tipe skrip hilang dan lint strict di tes gagal; TypeScript asli memberi tipe tanpa komentar dan seluruh skrip kini ikut typecheck ketat.
- **Konsekuensi**: Rujukan "Desain: docs/…" di kode hilang, digantikan tabel sistem → dokumen di `tests/structure.test.ts` dan rujukan di TODO/docs. Node < 24 tidak bisa menjalankan skrip (sudah dijaga `engines` & `.nvmrc`). Parameter property di class tidak dipakai.

### ADR-020 · Area pandang fleksibel, game wajib landscape, layar penuh di HP
- **Status**: Diterima (2026-11-23, keputusan user). Menggantikan ADR-018 dan aturan resolusi tetap 640×360 di `40` §7.
- **Konteks**: Di laptop user (1366×768, Chrome) aturan integer + resolusi tetap membuat game hanya ×1 (±separuh layar); F11 pun masih berbingkai. Di HP, user ingin game wajib landscape dan tanpa bar browser.
- **Keputusan**: (1) Zoom selalu integer per piksel fisik, ukuran dunia yang terlihat mengikuti layar (tinggi ±360, batas 270–450, lebar maks. 960) → selalu penuh layar. (2) Perangkat sentuh tegak: game disembunyikan & di-pause, tampil animasi putar HP. (3) Android: layar penuh + kunci landscape pada sentuhan pertama; PWA `display: fullscreen`, `orientation: landscape` dengan ikon sendiri.
- **Alasan**: Cara standar game pixel art (piksel tetap rata & tajam tanpa bingkai). Fullscreen API wajib dipicu aksi user; iPhone Safari tidak mendukungnya untuk halaman biasa, jadi PWA jadi jalurnya.
- **Konsekuensi**: Semua scene & HUD wajib membaca ukuran dari `this.scale` dan menyesuaikan saat resize. Kamera (P1-06) dan peta harus siap memperlihatkan area berbeda per layar. Pemain di layar lebar melihat sedikit lebih banyak dunia (tidak memengaruhi multiplayer karena dunia adalah data).

### ADR-021 · (dibatalkan) Gaya chibi 2D 16px
- **Status**: Diganti oleh ADR-022 sebelum dikerjakan. User sempat memilih gaya chibi 2D, lalu menegaskan acuan sebenarnya adalah *Harvest Moon: Back to Nature* (PS1), bukan Stardew Valley.

### ADR-022 · Visual 2.5D ala Harvest Moon: Back to Nature, engine Three.js
- **Status**: Diterima (2026-11-24, keputusan user). **Poin 3 diganti ADR-030, poin 4 diganti ADR-031 (2026-11-26).** Menggantikan ADR-001 (2D top-down), ADR-004 (LPC 32px), ADR-016 (Phaser 4). Merevisi Non-Goals `00` §6. **Bagian karakter sprite & sudut kamera diganti ADR-024.**
- **Konteks**: Acuan user adalah **Harvest Moon: Back to Nature** (PS1): dunia 3D low-poly bertekstur, kamera miring dari atas, karakter berupa sprite 2D chibi. Docs lama mengarah ke 2D pixel top-down (lebih mirip Stardew Valley) sehingga tidak sesuai.
- **Keputusan**:
  1. **Engine**: **Three.js** (WebGL) menggantikan Phaser. Logika game, Command, state, UI Preact, CI, tes, layar penuh/putar HP tetap.
  2. **Gaya**: dunia **3D low-poly** (tanah petak, rumah, pohon, pagar dari geometri sederhana + tekstur pixel kecil, `NearestFilter`), **karakter & NPC sprite chibi** (billboard menghadap kamera, 8 arah), **kamera perspektif miring** dari atas mengikuti pemain. Semua aset orisinal berlatar Bandung; tidak menyalin aset, karakter, peta, atau tampilan spesifik game mana pun.
  3. **Rasa PS1**: dirender ke **resolusi internal rendah** (tinggi ±240) lalu diperbesar zoom integer tanpa blur (memakai `computeView`, ADR-020), tekstur nearest-neighbor, palet hangat.
  4. **Peta**: tetap disusun sebagai **grid** (Tiled `.tmj`: layer tanah, ketinggian, objek, tabrakan) lalu **dibangun otomatis jadi 3D**. Gameplay (cangkul, tanam, tabrakan, NPC pathfinding) tetap berbasis grid seperti Back to Nature.
  5. Bangunan unik per daerah (`10` §5) dibuat dari model low-poly modular + tekstur, digenerate lewat kode/data sehingga variasinya banyak.
- **Alasan**: Satu-satunya cara memenuhi visi user. Three.js matang, gratis, jalan di browser & HP; low-poly + render resolusi rendah tetap ringan. Grid-based world menjaga semua desain sistem (farming, dekor, NPC) tetap berlaku.
- **Konsekuensi**: Task berbasis Phaser (scene, kamera 2D, sprite LPC) disusun ulang (TODO P1). Pekerjaan grafik lebih besar (model + tekstur + sprite). Budget performa (`50` §6) diukur ulang untuk 3D. Snapshot visual dibuat ulang. Docs yang menyebut Phaser/LPC/top-down direvisi bertahap saat task terkait dikerjakan; yang inti (`00`, `01`, `02`, `10` §6, `42`) direvisi sekarang.

### ADR-024 · Karakter 3D low-poly & tampilan dunia ala PS1 (koreksi ADR-022)
- **Status**: Diterima (2026-11-24, keputusan user). Bagian tampilan PS1 (tekstur pixel, shading kontras) diganti **ADR-030** (2026-11-26). Mengganti bagian "karakter & NPC sprite chibi billboard" dan sudut kamera di ADR-022.
- **Konteks**: Setelah sprite chibi P1-04 dibuat, user menilai tampilannya masih "2D, tidak seperti Harvest Moon PS1". Pengecekan ulang: engine Back to Nature diturunkan dari Harvest Moon 64; karakter, hewan, dan dunianya **poligon 3D low-poly** dengan kamera tetap bersudut miring. Asumsi ADR-022 bahwa karakter BTN berupa sprite 2D keliru.
- **Keputusan**: (1) Pemain, NPC, dan hewan menjadi **model 3D low-poly chibi** (kepala besar, wajah & baju bertekstur pixel kecil, anggota badan kaku yang berayun; animasi prosedural per bagian, tanpa rig tulang), terkena cahaya & bayangan seperti objek dunia. (2) **Sudut kamera diturunkan** dari 52° supaya dinding & volume 3D lebih terlihat. (3) **Tanah tidak lagi terasa tilemap**: transisi antar jenis tanah, variasi warna per petak, rumput/semak 3D kecil. (4) **Bayangan nyata** dari matahari (shadow map) + shading lebih kontras ala PS1. Grid gameplay tetap.
- **Alasan**: Memenuhi acuan visual user secara benar.
- **Konsekuensi**: P1-04 dikerjakan ulang (sprite 2D dihapus); task baru **P1-04b** (tampilan dunia ala PS1: kamera, tanah alami, bayangan). Sistem outfit P7 memakai part/tekstur 3D, bukan layer spritesheet (`15` direvisi saat P7). Semua snapshot dunia dibuat ulang.

### ADR-025 · Aset 3D jadi (CC0) untuk karakter & objek dunia, bukan model buatan kode
- **Status**: Diterima (2026-11-24, keputusan user). Merevisi ADR-022 poin 5 & ADR-024 poin 1.
- **Konteks**: Model karakter buatan kode terasa kaku. User mengingatkan rencana awal memakai aset jadi; ADR-022 sempat memutuskan bangunan "digenerate lewat kode" tanpa menjelaskan kelebihan-kekurangannya. Dicoba juga AI text-to-3D (FLUX → Hunyuan3D/TRELLIS): konsep bagus, tetapi kuota GPU gratis terbatas & model hasilnya tanpa rig (tidak bisa melangkah).
- **Keputusan**: (1) **Karakter** memakai **Kenney Mini Characters 2.0 (CC0)**: GLB bertulang dengan animasi (idle, walk, sprint, sit, pick-up, interact, emote, …), **diwarnai ulang per sel palet** (`colormap.png`, gradasi dipertahankan) untuk pemain dan NPC; dimuat `GLTFLoader` + `SkeletonUtils.clone`, material Lambert agar kena cahaya dunia. (2) **Bangunan, prop & alam** berangsur pindah ke paket 3D CC0 dari keluarga gaya yang serasi (Kenney), landmark Bandung dirakit custom (P1-04b/P12). (3) Kode tetap untuk tanah/peta, pewarnaan ulang, dan render ala PS1 (resolusi rendah, nearest, cahaya, bayangan). (4) AI text-to-3D boleh dicoba lagi untuk landmark/karakter final (P7/P12) bila tersedia token HF & rig.
- **Alasan**: Animasi & bentuk jauh lebih hidup, legal (CC0), cepat.
- **Konsekuensi**: Model kode `model.ts`/sprite dihapus. Aset di `public/assets/models/`, lisensi di `public/assets/licenses/`, tercatat di `CREDITS.md`. Anggaran chunk engine 600 → 700 kB (inti Three.js kini memuat skinning & animasi; add-on dipisah ke chunk `three-addons`). Pelaksanaan bertahap (P1-04c/d/e): model dimuat lewat pemuat aset bersama (pramuat per peta, klon berbagi geometri), material diganti Lambert dengan warna alami + tekstur pixel proyek agar serasi dengan tanah PS1; objek khas Bandung (tiang PLN, gerobak, tembok kompleks, papan nama) tetap custom. **Bangunan dikecualikan** (keputusan user 2026-11-24, P1-04e): model Kenney City Kit (Suburban/Commercial) sudah dicoba & dibandingkan berdampingan, tetapi terlihat rumah pinggiran kota modern yang mulus; bangunan tetap dirakit kode (genteng/bambu/seng bertekstur pixel) dan dipoles detail khas rumah Indonesia.

### ADR-023 · Nama tempat mengikuti Bandung asli (permintaan user, 2026-11-24)
- **Status**: Diterima
- **Konteks**: User ingin peta terasa seperti Bandung sungguhan: nama jalan, landmark, dan tempat kopi/toko lokal sesuai kenyataan. Bentuk bangunan bebas.
- **Keputusan**: (1) Nama jalan & landmark publik memakai **nama asli**, tata letak kira-kira mengikuti peta nyata. (2) Kafe, warung, dan toko **lokal** sekitar memakai **nama asli** (keputusan user). (3) **Merek besar/waralaba nasional & internasional** (SPBU, minimarket, kopi/fast food waralaba) memakai **plesetan** tanpa logo asli. (4) Sumber data posisi & nama: **OpenStreetMap** (ODbL, atribusi di `CREDITS.md`) + pengecekan manual; Google Maps hanya sebagai acuan lihat, **tidak di-scrape** (melanggar ketentuannya). Tempat kenangan kalian dari kuesioner (`43`).
- **Alasan**: Rasa "Bandung beneran" (pilar visi #3) tanpa risiko merek dagang besar; repo masih publik selama development (ADR-010).
- **Konsekuensi**: Dikerjakan saat peta final P12-01–03 & P15-06. Nama asli tetap teks i18n `sign.*` (maks. ±10 huruf per papan bangunan; nama panjang → papan berdiri). Daftar nama per area + sumbernya dicatat di `docs/10` saat area itu dikerjakan. Peta prototipe P1 tetap memakai nama umum.

### ADR-026 · Kontur tanah campuran: undakan + bukit/lembah landai (keputusan user, 2026-11-25)
- **Status**: Diterima; model undakan per petak diganti **ADR-031** (2026-11-26)
- **Konteks**: user tidak mau peta datar rata per level ("kita main kontur tanah"). Model awal hanya undakan bulat (`Height` 0–3) + tangga.
- **Keputusan**: pilihan user **campuran**. Undakan/tebing tetap; ditambah objek peta `hill` (elips, `height` ±, `flat`) yang menambah tinggi halus per sudut petak. Permukaan = level petak + lereng, diinterpolasi per segitiga mesh.
- **Alasan**: tetap kompatibel dengan peta, kolisi, & tangga yang ada; data-driven (diatur di peta, bukan kode); bukit terlihat alami untuk Lembang/Dago/Ciwidey sementara ladang & bangunan tetap datar.
- **Konsekuensi**: `elevation()` kini kontinu (dipakai kolisi, prop, rumput, kamera). Aturan datar/kemiringan dijaga tes peta. Mesh terrain sedikit lebih besar (petak miring = 6 titik). Air terjun & sungai antar-ketinggian (P1-13) dibangun di atas ini.

### ADR-027 · Strategi rilis: langsung maksimal; cadangan v1 = 15 warga + peta luas (keputusan user, 2026-11-25)
- **Status**: Diterima
- **Konteks**: user tidak mau rilis bertahap yang setengah jadi ("rilis langsung maksimal"). Versi v0.x di TODO adalah tonggak internal untuk dicoba berdua, bukan rilis.
- **Keputusan**: rilis publik = **v1.0 lengkap** (±25 warga hidup penuh, semua area & fitur). **Cadangan** bila terpaksa rilis lebih awal: v1 minimal **15 warga** + **peta sudah luas**, lalu v2 langsung lengkap. Pengerjaan warga tetap berurutan (inti dulu), tanpa mengurangi target akhir.
- **Alasan**: kualitas & rasa "dunia hidup" lebih penting dari cepat rilis; tonggak internal tetap ada supaya masukan user bisa masuk tiap fase.
- **Konsekuensi**: target NPC di `18` = 25 (bukan 20–25); potret warga diputuskan AI: **pixel art 64×64, 5 ekspresi** (biasa, senang, sedih, kaget, marah).

### ADR-028 · Keluarga ditampilkan apa adanya, anak opsional, rumah penuh kucing (keputusan user, 2026-11-25)
- **Status**: Diterima
- **Konteks**: konten keluarga & anak menyentuh hal pribadi pemain. Game ini hadiah, jadi harus terasa aman & menghargai pilihan, bukan menggiring.
- **Keputusan**: (1) keluarga NPC pemain ditampilkan sesuai data personal dengan hangat (boleh tinggal terpisah), tanpa memaksakan gambaran ideal; (2) punya anak **sepenuhnya opsional** & hanya bila keduanya memilih, tanpa desakan dari NPC/quest; jalur tanpa anak setara; (3) **rumah penuh kucing**: beli kucing (langsung diberi nama) atau bawa pulang kucing kampung (diberi nama setelah meter Nyaman penuh).
- **Alasan**: pemain harus merasa dilihat & aman; pilihan hidup tetap milik pemain.
- **Konsekuensi**: docs `12` §7, `17`, `18` diperbarui; task baru P3-11b; P14-01 diberi syarat opsional. Detail pribadi tetap di `personal/` (tidak di repo).

### ADR-029 · Hemat Vercel: aset berversi + bersih-bersih deploy otomatis (keputusan user, 2026-11-25)
- **Status**: Diterima
- **Konteks**: jatah Vercel (jumlah deploy, bandwidth, request) terbatas; riwayat deploy menumpuk tiap push. Aset di `public/assets/` tidak ber-hash, sehingga cache 1 hari pernah membuat browser user memakai `ground.png` lama (jalan tampak hitam/biru).
- **Keputusan**: (1) semua aset game dimuat lewat `assetUrl()`/`versioned()` (`src/core/assetUrl.ts`) dengan `?v=<hash isi public/assets>` (dihitung saat build di `vite.config.ts`); `vercel.json` memberi URL berversi `Cache-Control: immutable` 1 tahun, URL tanpa versi tetap 1 hari + SWR; (2) job deploy CI menjalankan `scripts/vercel-prune.ts` setelah smoke test lolos: simpan **3 production** (termasuk target rollback) & **2 preview** READY terbaru, hapus sisanya, deploy yang sedang dibangun tidak disentuh.
- **Alasan**: aset hanya diunduh ulang kalau benar-benar berubah, tanpa risiko cache basi; jumlah deploy tetap kecil tanpa langkah manual.
- **Konsekuensi**: aset baru wajib dimuat lewat `assetUrl()`; smoke test deploy memeriksa `?v=` & header `immutable`; E2E memeriksa semua request aset berversi.

### ADR-030 · Grafik bergaya Animal Crossing: New Horizons (keputusan user, 2026-11-26)
- **Status**: Diterima, **sebagian diganti ADR-039** (2026-12-05): gaya ACNH (poin 1), lengkung bawaan Halus & tilt-shift (poin 2–3) tidak berlaku lagi; renderer resolusi penuh, tingkat kualitas, anggaran draw call, & dependensi tetap. **Mengganti** ADR-022 poin 3 (render resolusi rendah ala PS1, tekstur nearest) dan bagian "render ala PS1" ADR-024/025. Logika game, Command, UI, multiplayer tidak berubah.
- **Konteks**: User menilai tampilan sekarang murahan: dunia kotak-kotak "kayak Minecraft", terlalu pixel. Rumusan final user: **gameplay Harvest Moon: Back to Nature + perpaduan The Sims & GTA + grafik Animal Crossing: New Horizons** ("benar-benar seperti ACNH, bukan versi sederhana"). Pengukuran awal (P1B-01, Chromium headless/GPU perangkat lunak, resolusi internal 426×240): Lembang 488 draw call/16 rb segitiga, **Buahbatu 1.092 draw call** → 37 fps desktop, 27 fps profil HP; sandbox 226 draw call → 60 fps. Beban utama = jumlah draw call (banyak mesh kecil terpisah), bukan segitiga.
- **Keputusan**:
  1. **Gaya**: low-poly **bulat & empuk** bergaya ACNH: material toon lembut + *rim light*, tekstur halus bergaya lukis (filter linear + mipmap), palet hangat-saturasi; karakter **chibi bulat ekspresif** (mata/mulut berganti, emote). Inspirasi gaya saja: semua model, karakter, & desain orisinal/berlisensi bebas, **tanpa aset atau desain Nintendo**.
  2. **Renderer**: resolusi penuh (`devicePixelRatio` dibatasi per tingkat kualitas) + anti-aliasing; pencahayaan per jam (color grading pagi/siang/sore/malam), bayangan lembut, **SSAO**, **bloom** halus, **tilt-shift** ringan, kabut atmosferik, langit gradasi.
  3. **Lengkung dunia** (shader vertex, hanya tampilan; logika tetap datar): default **Halus**, pilihan Kuat/Halus/Mati di pengaturan; otomatis lebih datar saat berkendara/di titik pemandangan. Tiga render pembanding disiapkan di P1B-02 untuk dipilih user. *(P1B-02c: user memilih **Halus** sebagai bawaan setelah melihat render Kuat/Halus/Mati. Pelaksanaan: shader menekuk posisi dunia ke bawah sebanding kuadrat jarak dari titik fokus kamera, terutama searah pandang (`src/render/curve.ts`); bayangan & logika tetap datar; interior otomatis datar; bidang/kotak panjang dipecah per 2 m (`src/render/segments.ts`) supaya melengkung mulus. Pengaturan grafis (Kualitas/Efek/Lengkung) di menu ⚙, tersimpan di perangkat, berlaku tanpa muat ulang.)*
  4. **Tingkat kualitas** otomatis (Rendah/Seimbang/Tinggi) dari kemampuan perangkat + FPS terukur; pengguna bisa ganti. *(Mode Retro pixel sempat direncanakan lalu **dihapus** atas keputusan user 2026-11-26: tidak sejalan dengan arah modern; HP lemah ditangani tingkat Rendah + resolusi dinamis; sejak P1B-22c digantikan tes kecepatan awal (ADR-055) + penyelamat kualitas bertahap (ADR-056).)* *(P1B-15: perangkat layar sentuh menggambar paling banyak `GRAPHICS.pacing.touchFps` = 60 fps: layar 120/144 Hz digambar tiap 2 vsync (`FramePacer`, `src/render/pacing.ts`, periode vsync diukur dari median selang `requestAnimationFrame`), 60/90 Hz tetap tiap vsync. Kerja GPU HP 120 Hz (mis. Note 20 Ultra) turun separuh tanpa mengubah tampilan per frame; desktop tanpa batas.)*
  5. **Anggaran performa** (wajib, diukur tes P1B-11): ≤ **200 draw call** & ≤ 400 rb segitiga terlihat di tingkat Seimbang; geometri statis **digabung per chunk & per material**, objek berulang (rumput, bunga, pohon, pagar) memakai **instancing**; efek pasca-proses di resolusi setengah pada Rendah/Seimbang. Target tetap 60 fps laptop, ≥ 30 fps HP menengah.
  6. **UI**: tetap hangat (kayu/krem), tetapi font utama bersih & mudah dibaca; font pixel hanya aksen (logo, judul kecil).
  7. **Dependensi** yang diizinkan untuk P1B-02 (disebut alasannya di laporan task): `postprocessing` (pmndrs, MIT; komposisi efek lebih efisien dari EffectComposer bawaan) dan `n8ao` (MIT; SSAO cepat). Tanpa dependensi lain tanpa ADR. *(Terpasang di P1B-02b: `postprocessing` 6.39, `n8ao` 2.1. Catatan pelaksanaan: shader internal n8ao memakai `textureLod` eksplisit supaya tidak memunculkan peringatan kompilator HLSL X3595 di Chrome Windows; tilt-shift dimatikan di interior karena pemain tidak di tengah layar; efek mati bawaan di build tes, lihat `50` §2.)*
- **Alasan**: memenuhi rumusan user; draw call yang sudah tinggi di resolusi kecil membuktikan batching/instancing wajib sebelum menaikkan resolusi & efek.
- **Konsekuensi**: hampir semua snapshot visual dibuat ulang; `NearestFilter`/render target kecil dihapus; aset bertahap diganti (P1B-07) & karakter baru (P1B-08); docs `00`, `01`, `02` §9, `42` direvisi. Fase **P1B** (11 task) dikerjakan sebelum P2.

### ADR-031 · Medan bebas grid: dunia dari bentuk vektor, grid hanya untuk logika (keputusan user, 2026-11-26)
- **Status**: Diterima. **Mengganti** ADR-022 poin 4 (peta grid Tiled `.tmj` sebagai bentuk dunia) dan model undakan per petak ADR-026; konsep bukit/lembah landai ADR-026 tetap ada sebagai bentuk vektor.
- **Konteks**: tepi air, tebing, sungai, & danau yang mengikuti petak 1×1 terlihat kotak. User: "gamau kayak minecraft". Bertani ala HM tetap butuh petak.
- **Keputusan**:
  1. **Pengarangan dunia** di skrip TypeScript (`scripts/world/`) berupa **bentuk vektor**: garis pantai pulau (poligon), dataran (poligon + tinggi + jenis tepi: lereng rumput / tebing batu alami), bukit/lembah, **sungai** (garis lengkung + lebar & kedalaman per titik + arah alir), **danau/kolam** (poligon), jalan & setapak (garis + lebar + material), zona biome, objek (bangunan, prop, spawn, pintu, jembatan, air terjun).
  2. **Pemanggang** (`npm run world`) menghasilkan data per chunk: **heightfield halus** (sel 0,5 m), bobot material tanah (splat), permukaan & bentuk air, **grid logika 1 m** (bisa dilewati, kedalaman air, bisa ditanami, jenis tanah), daftar objek. Format data divalidasi zod & dites.
  3. **Runtime**: API logika tetap (`elevation`, `standHeight`, `walkLevel`, `waterAt`, `bodyBlocked`) tetapi membaca heightfield/grid logika chunk, jadi gameplay lama tetap jalan. Kemiringan > batas = tidak bisa didaki; tebing batu tetap pembatas alami.
  4. **Grid tidak terlihat**: muncul sebagai overlay halus hanya saat memegang alat/benih/mode dekor. Ladang tetap petak 1 m.
  5. **Air**: sungai & danau digambar dari bentuknya (tepi lengkung landai, berpasir/berbatu, buih tepi); **sungai tidak boleh buntu** (bermuara ke sungai lain, danau, atau laut); air terjun = titik pada sungai yang menurun tajam; jembatan diletakkan pada garis jalan yang memotong sungai.
  6. **Hiasan alam** (batu, rumput tinggi, alang-alang, teratai, bunga) disebar otomatis menurut aturan tempat (tepi air, kaki tebing, padang) + bisa diletakkan manual.
  7. Tiled `.tmj`, atlas tanah petak, objek `hill`/`waterfall`/`bridge` versi petak dipensiunkan setelah migrasi (P1B-10); tes aturan peta dipindah ke format baru.
- **Alasan**: tampilan organik tanpa kehilangan gameplay petak; vektor mudah diubah & dites; data per chunk cocok untuk dunia pulau (ADR-032).
- **Konsekuensi**: pipeline peta, mesh tanah, air, & tes peta ditulis ulang (P1B-04/05/06/10); `docs/10` §6 diganti spesifikasi format baru saat P1B-04.

### ADR-032 · Dunia satu pulau tanpa loading (keputusan user, 2026-11-25/26)
- **Status**: Diterima. Menggantikan model "area luar terpisah + transisi tepi peta" (`10` §1, P1-09) untuk dunia luar; **interior tetap** scene terpisah dengan transisi (P1-09b).
- **Konteks**: user ingin dunia luar menyambung tanpa loading (dua pemain di tempat berbeda tidak terasa sepi; bisa saling susul), berbentuk **pulau** tanpa ujung jalan; batas dunia = pantai & laut; **sungai besar penghubung antar desa** yang bermuara ke laut.
- **Keputusan**:
  1. **Satu koordinat dunia** (meter). Desa/daerah (Buahbatu, Lembang, Dago, Braga, Cihampelas, Ciwidey, Tangkuban, dst.) = **wilayah** di pulau yang sama, jaraknya Bandung **dipadatkan**.
  2. **Chunk** 64 × 64 m. Dimuat otomatis di sekitar pemain lokal (cincin 3×3, chunk jauh versi LOD sederhana/tersembunyi kabut & lengkung dunia), dibuang dengan LRU; pramuat ke arah gerak. Pasangan di chunk lain disimulasikan sebagai data & tampil di peta/minimap.
  3. **Batas dunia**: pantai berpasir → laut dangkal → laut (tidak bisa diseberangi kecuali nanti kapal); tidak ada tembok tak terlihat di darat.
  4. **Air**: jaringan sungai menyambung; satu **sungai besar** membelah pulau menghubungkan desa (dilintasi jembatan), semuanya bermuara ke laut atau danau.
  5. **Pintu** bangunan tetap memindahkan ke interior; objek `edge` antar area dihapus.
  6. Multiplayer (P6) memakai koordinat dunia + id chunk untuk interest management.
- **Alasan**: pengalaman ala GTA/HM tanpa layar loading, lebih hidup untuk berdua.
- **Konsekuensi**: streaming chunk & LOD (P1B-09), migrasi peta Lembang/Buahbatu/sandbox jadi pulau awal (P1B-10), sistem transisi tepi dipensiunkan; desain multiplayer `30` & simulasi area `02` §9 disesuaikan saat task terkait. Jarak & tata letak kasar pulau dibuat di P1B-09, peta final per desa tetap di P12.

### ADR-033 · Konten personal masuk repo publik (keputusan user, 2026-11-26) · **Diganti oleh ADR-043**
- **Status**: Diterima. **Mengganti** bagian "Tetap berlaku" ADR-010 dan aturan `AGENTS.md` §5 tentang konten personal.
- **Konteks**: user ingin semua konten personal (nama lengkap, panggilan, tempat, tanggal, kenangan, foto, audio) masuk repo supaya tidak repot ("biar gak PR"). Repo tetap **publik** demi menit GitHub Actions tanpa batas (CI/E2E ±100 menit per task; jatah repo privat gratis 2.000 menit/bulan). User sudah diberi tahu risikonya: isi repo publik & URL deploy bisa dibaca siapa pun, termasuk orang yang mengenal kalian, dan riwayat git tidak bisa ditarik kembali.
- **Keputusan**: (1) `src/content/personal/` **di-commit** (tidak lagi di `.gitignore`); `personal.example/` tetap sebagai contoh/fallback. (2) Prinsip minimal: yang di-commit hanya yang **dipakai game** (nama, panggilan, tempat, tanggal, kenangan, dialog, media untuk cutscene/album); detail sensitif yang tidak dibutuhkan cerita tidak ditulis. (3) **Rahasia tetap tidak boleh** masuk repo (token, kunci, password; gitleaks tetap aktif). (4) Mengubah repo ke privat saat final (ADR-010) tetap rencana.
- **Alasan**: keputusan pemilik data; mengurangi pekerjaan manual menyalin file personal antar perangkat & ke CI.
- **Konsekuensi**: `AGENTS.md` §5 & `docs/43` §1 diperbarui; build boleh memuat konten personal (game dimainkan lewat URL publik). Teman/keluarga asli tetap **minta izin** sebelum nama/sifatnya dipakai (`43`).

---

### ADR-034 · Verifikasi lebih cepat: E2E lokal desktop, CI 8 bagian (keputusan user, 2026-11-30)
- **Status**: Diterima. Mengubah alur verifikasi di AGENTS.md §3 langkah 5 dan `docs/50`.
- **Konteks**: Satu task (P1B-04b) memakan beberapa jam hanya untuk verifikasi: E2E lokal 394 tes di 1 worker ±1 jam, CI 4 bagian ±30 menit per run. Semua kegagalan di task itu juga terjadi di desktop.
- **Keputusan**: (1) `npm run verify` lokal menjalankan E2E **desktop** saja (`e2e:desktop`); `npm run verify:full` (semua perangkat) wajib untuk task yang menyentuh UI/HUD, kontrol sentuh, atau tata letak layar HP. (2) CI membagi E2E semua perangkat ke **8 mesin paralel** (sebelumnya 4). CI tetap gerbang resmi: task tidak boleh `[x]` sebelum CI hijau.
- **Alasan**: Mutu sama (semua tes semua perangkat tetap jalan di CI sebelum deploy), umpan balik lokal ±3× lebih cepat, CI ±2× lebih cepat. Praktik standar Playwright (sharding).
- **Konsekuensi**: Masalah khusus HP baru ketahuan di CI (±15 menit) kalau task tidak memakai `verify:full`. Baseline snapshot Windows untuk proyek HP hanya diperbarui saat `verify:full`; baseline Linux (CI) adalah pembanding resmi. Menit CI per run sedikit lebih boros (8× setup); gratis selama repo publik, ditinjau lagi saat repo jadi private (P16-09b): bisa kembali ke 4 bagian kalau kuota menit mepet.

### ADR-035 · Tes → deploy lebih cepat tanpa mengurangi isi tes (keputusan user, 2026-12-02; P1B-05d)
- **Status**: Diterima. Merevisi ADR-034 (jumlah bagian CI & isi `verify` lokal).
- **Konteks**: Satu task butuh ±3 jam dari selesai ngoding sampai Production: E2E desktop lokal ±25 menit, CI branch ±80 menit, CI `main` mengulang hal yang sama ±80 menit, ditambah workflow snapshot Linux terpisah + unduhan manual. User minta dipercepat **tanpa menurunkan kualitas sama sekali**. Opsi berbagi satu halaman game per file tes (P1B-05e2) dibatalkan: state yang tertinggal antar tes membuat hasil bisa bergantung urutan.
- **Keputusan**: (1) Job `reuse`: commit dengan SHA yang sama persis dengan run CI hijau tidak dites ulang (merge fast-forward ke `main` → langsung deploy Production); commit yang hanya berisi snapshot Linux yang isinya identik (hash) dengan hasil run hijau commit induknya juga dipakai ulang. Ragu/gagal cek → CI lengkap. (2) `npm run verify` lokal = lint, typecheck, unit, build + E2E desktop **yang terdampak** (spec yang diubah, spec yang snapshot-nya berubah, spec yang mengimpor file berubah, smoke); perubahan infrastruktur tes → E2E desktop lengkap; `verify:desktop` & `verify:full` tetap ada. (3) Snapshot Linux dibuat oleh CI branch sendiri (`--update-snapshots=missing` hanya di branch, hanya untuk snapshot yang versi Windows-nya berubah atau belum ada), dirender ulang dari awal di mesin lain (job `recheck`), lalu AI menilai & meng-commit-nya; workflow `snapshots.yml` dihapus. (4) E2E dibagi 16 mesin (sebelumnya 8). (5) Tiap tes tetap membuka halaman game baru.
- **Alasan**: Isi tes, perangkat yang diuji, dan gerbang "semua E2E 4 perangkat hijau sebelum Production" tidak berubah; yang dihapus hanya pengulangan pekerjaan yang hasilnya pasti sama (commit identik) dan penantian berurutan. Snapshot Linux baru malah dicek lebih ketat (render ulang di mesin lain sebelum dipakai).
- **Konsekuensi**: Target ±40–45 menit dari push sampai Production. Commit snapshot Linux wajib tanpa perubahan lain. Masalah di spec yang tidak terdampak baru ketahuan di CI (tetap sebelum deploy). 16 bagian × setup memakai lebih banyak menit CI; gratis selama repo publik, ditinjau lagi di P16-09b (bisa kembali ke 8).

### ADR-036 · Kerja di 2 perangkat: sinkron otomatis, memori & .env.local di repo private (keputusan user, 2026-12-02; P1B-05f)
- **Status**: Diterima. Pengecualian terbatas atas aturan "jangan commit rahasia" (AGENTS §3a) untuk `.env.local`.
- **Konteks**: User bekerja bergantian di laptop (di luar) & PC (di rumah). Repo lokal, memori Claude, dan `.env.local` harus selalu sama tanpa langkah manual, dan tetap ada cadangan kalau repo lokal di kedua perangkat terhapus.
- **Keputusan**: (1) Hook Claude Code di `.claude/settings.json`: `SessionStart` → `npm run sync`, `SessionEnd` → `npm run sync:save`, `PostToolUse` (Write/Edit di folder memori) → simpan memori. (2) Sinkron repo hanya fast-forward/pindah branch saat bersih; tidak pernah menimpa. (3) Memori Claude di repo private `highland-days-memori`. (4) `.env.local` **apa adanya** (tanpa enkripsi, pilihan user setelah diberi opsi terenkripsi) di repo private **terpisah** `highland-days-rahasia`, bukan di folder memori (yang dibaca ke konteks Claude) dan **tidak pernah** di repo game; push memori/rahasia ditolak kalau repo tujuan tidak terbukti private. (5) Baseline snapshot Windows per perangkat (`win32-<hostname>`), diperbarui otomatis kalau snapshot Linux-nya lebih baru.
- **Alasan**: Satu sumber kebenaran (GitHub) untuk semua yang dibutuhkan bekerja; otomatis lewat hook, bukan ingatan; perubahan lokal tidak pernah hilang.
- **Konsekuensi**: Siapa pun yang bisa membuka repo `highland-days-rahasia` mendapat semua kunci: repo itu **wajib tetap private**, dan kalau akun GitHub/token bocor, semua kunci di `.env.local` harus diganti. Jangan bekerja di 2 perangkat bersamaan. Commit WIP `[skip ci]` muncul di riwayat branch fitur. Saat repo game dijadikan private (P16-09b) tidak ada yang berubah.

### ADR-037 · Tes lebih cepat tahap 2: bagian CI menurut durasi, 3 worker lokal, render sesuai kebutuhan (keputusan user, 2026-12-03; P1B-05i)
- **Status**: Diterima. Melengkapi ADR-034/035; isi tes, perangkat, isolasi (halaman baru per tes), retry 1× di CI, dan gerbang CI sebelum Production **tidak berubah**.
- **Konteks**: Bagian E2E CI timpang 5,3–15,4 menit karena dibagi menurut jumlah tes, bukan durasi; E2E lokal satu worker (6,4 menit desktop); ±9 tes per run lolos hanya setelah retry (tersangkut membuka browser, snapshot Lembang/sungai/dialog lambat).
- **Keputusan**: (1) Tiap bagian CI membagi semua tes menurut `e2e/durations.json` (durasi nyata run CI sebelumnya; tes terlama dulu ke bagian teringan; tes baru = median) lalu menjalankannya dengan `--test-list`; data diperbarui AI lewat `npm run durations:pull <run-id>`. (2) E2E lokal 3 worker (diuji: 424 tes semua perangkat tanpa satu pun snapshot berubah; 4 worker tidak lebih cepat). (3) Saat jam manual, mesin hanya merender kalau ada perubahan (+ detak 0,5 dtk) dan tiap tes diakhiri dengan menghentikan loop render (`shutdown()`, dibatasi 2 dtk; melepas konteks WebGL paksa justru tersangkut di SwiftShader). (4) `build:test` memakai ulang `dist-test/` bila hash sumber sama.
- **Alasan**: Waktu tunggu terbesar ada di bagian terlambat dan di render yang tidak perlu; keduanya bisa dipangkas tanpa mengurangi apa yang dites.
- **Konsekuensi**: Sebelum → sesudah: E2E desktop lokal 6,4 → 3,2–3,6 menit; langkah tes per bagian CI 5,3–15,4 → 3,1–5,2 menit (perkiraan rata 4,6); tes yang lolos hanya lewat retry 9 → **0** per run (run 47048878840); total run 18,6 → 15,1 menit (bisa ±11 menit; sisa waktu dari mesin yang tertahan di luar kendali: mirror apt hingga 8 menit atau `checkout` hingga 7,8 menit, ide cache di Backlog). (5) Akar masalah tes goyah yang ditemukan: `advance()` merender tanpa menunggu GPU sehingga antrean SwiftShader menumpuk (kini `gl.finish()`), jeda fade perjalanan memakai jam dinding (kini `uiClock`), dan tes dialog bergantung fps CI (kini jam game). Tes baru tanpa data durasi memakai median sampai `durations:pull` berikutnya.
- **Tambahan (P1B-05g, 2026-12-03)**: snapshot cipratan habis waktu 20 dtk di CI desktop. Diukur di lokal dengan SwiftShader: tangkapan **pertama** sesudah jam manual makan ±0,8 dtk per frame yang digambar selama jam manual (60 langkah `advance` → 65+ dtk), tangkapan berikutnya 0,3 dtk & identik; bukan audio dan bukan kamera. Perbaikan: `advance()` tidak lagi menggambar langsung, hanya memperbarui matriks scene/kamera lalu meminta 1 frame ke loop rAF; pemanggilan hook yang hanya membaca (`player`, `water`, `clock`, `frames`, dll.) tidak lagi memicu gambar ulang; `renderStats()` menggambar 1 frame sendiri supaya angkanya sesuai tampilan. Hasil: 60 langkah 65+ → 23 dtk, skenario cipratan ±30 → 16–24 dtk. Sisa biaya tangkapan pertama dicatat di Backlog; snapshot yang melewati banyak langkah jam manual memakai batas tangkap 60 dtk (seperti `dialog-pilihan`).

### ADR-038 · CI ringan untuk snapshot & dokumen (keputusan user, 2026-12-05; P1B-06b3)
- **Status**: Diterima. Melengkapi ADR-035/037; isi tes, perangkat & gerbang Production **tidak berubah**.
- **Konteks**: tiap task butuh ±3 putaran CI (fitur → snapshot Linux → tanda selesai) × 15–20 menit; user: "lama sekali … ada gak sih cara biar mempercepat" tanpa mengurangi nilai hasil. Pemakaian ulang lama hanya melihat **parent langsung** dan hanya untuk snapshot, jadi commit tanda selesai (cuma `TODO.md`/`CHANGELOG.md`) selalu menjalankan 16 bagian E2E atas kode yang sama, dan menggabungkan push snapshot + tanda selesai malah menggagalkan pemakaian ulang.
- **Keputusan**: job `reuse` membandingkan HEAD dengan **CI hijau penuh leluhur terdekat** (≤ 20 commit). `reuseVerdict()`: hanya snapshot Linux identik hasil run itu (semua sudah di-commit) → `skip` (lewati cek & E2E); ada juga dokumen `*.md` di luar `src/`/`public/`/`e2e/` atau snapshot lokal non-Linux → `light` (cek gitleaks · lint · typecheck · unit · build tetap jalan, E2E & cek ulang dilewati); selain itu → CI lengkap. Alur task: commit snapshot (tetap terpisah) + commit tanda selesai di-push bersamaan. Unduhan artefak di `reuse` diberi batas 10 menit (sebelumnya ikut batas umum 2 menit; di koneksi lambat peta hasil CI kosong → selalu CI lengkap).
- **Alasan**: E2E hanya bergantung pada kode/aset/konfigurasi; dokumen tidak masuk build (tidak ada impor `.md`) dan dicek Prettier + unit test (`repo-config`, `structure`) yang tetap jalan. Mengulang E2E atas kode identik tidak menambah jaminan.
- **Konsekuensi**: putaran CI per task 3 → 2 (putaran terakhir ±20 → ±2–3 menit). Diuji di riwayat asli: commit tanda selesai P1B-06b2 (`4832ef1`, run penuh 47518723681) kini dinilai `light` terhadap run 47516821685. Tes yang goyah hanya ketahuan di putaran penuh berikutnya.

### ADR-039 · Grafik realistis PBR yang tetap ringan di HP (keputusan user, 2026-12-05; P1B-06d)
- **Status**: Diterima. **Mengganti** ADR-030 poin 1 (gaya ACNH), lengkung bawaan Halus (poin 3) & tilt-shift (poin 2). Renderer resolusi penuh, tingkat kualitas otomatis, anggaran draw call, batching/instancing, `postprocessing` + `n8ao` tetap. Gameplay, Command, UI, multiplayer tidak berubah.
- **Konteks**: user: "grafik bagus real nyata, bukan cacat, tumbuhannya juga real nyata", memilih **realistis penuh (PBR)** dengan syarat **tidak berat/lag di HP** dan **game baru mulai setelah aset terunduh** (layar "Mengunduh aset game"). Karakter sekarang dinilai "terlalu Minecraft/Roblox"; diganti **karikatur tapi lebih nyata, tubuh lengkap**. User juga memilih: lengkung dunia **Mati** bawaan (pilihan tetap ada di Pengaturan) dan **tilt-shift dihapus**. Keadaan sekarang (diukur 2026-12-05): aset 22 MB (audio 15 MB dalam 2 format, yang diunduh hanya satu; model 3,7 MB; tekstur 2,9 MB WebP), JS ±1,3 MB (±420 kB gzip), anggaran ≤ 200 draw call & ≤ 400 rb segitiga di Seimbang sudah dites.
- **Keputusan**:
  1. **Gaya**: realistis fisik (PBR): proporsi & material nyata (kayu, batu, tanah, daun, kain, kulit), tekstur hasil foto/scan beresolusi cukup, cahaya & air natural; hangat dan rapi, tanpa permukaan polos/datar, tanpa tepi kotak. Karakter **karikatur semi-realistis bertubuh lengkap** (leher, bahu, lengan, tangan berjari, kaki; proporsi wajar sedikit dilebihkan, wajah ekspresif), gaya dipilih user dari render pembanding sebelum P1B-08.
  2. **Cahaya & kamera**: `MeshStandardMaterial`/`MeshPhysicalMaterial` + peta lingkungan HDRI (PMREM) per jam, tone mapping filmis (AgX/ACES), satu cahaya matahari dengan bayangan lembut, SSAO, bloom tipis, kabut atmosfer; **shading toon & rim light dihapus**; **tilt-shift dihapus** (boleh kedalaman fokus halus hanya di kejauhan); **lengkung dunia bawaan Mati** (Kuat/Halus tetap bisa dipilih). *(P1B-06f2: peta lingkungan per jam dibuat dari **langit Preetham prosedural** (`Sky` three) lewat PMREM, bukan file HDRI: mengikuti jam & cuaca secara mulus tanpa unduhan tambahan; HDRI Poly Haven tetap boleh dipakai untuk interior/khusus nanti. Kedalaman fokus kejauhan **tidak dipasang** karena dari kamera atas hasilnya sama dengan tilt-shift yang dihapus. Lihat `11`.)*
  3. **Pipeline aset**: glTF 2.0 (`.glb`) dengan geometri terkompresi **meshopt** + tekstur **KTX2/Basis** (ETC1S untuk albedo & ORM, UASTC untuk normal map), ORM dikemas (AO=R, kekasaran=G, logam=B), mipmap; diproses `gltf-transform` (MIT, devDependency) + `toktx` (KTX-Software, Apache-2.0, diunduh `npm run tools` seperti gitleaks). Runtime memakai `KTX2Loader` + transcoder Basis & `MeshoptDecoder` bawaan `three/examples` (tanpa dependensi runtime baru). Tiap tingkat kualitas memuat resolusi tekstur berbeda. *(P1B-06g1, disetujui user 2026-12-06: installer `toktx` Windows wajib admin, jadi encoder memakai **libktx wasm** dari rilis resmi KTX-Software yang sama (Apache-2.0, SHA-1 resmi dicek `npm run tools`), dipanggil langsung dari skrip Node. Mipmap dibuat skrip proyek. Transcoder Basis disalin ke `public/assets/libs/basis/` supaya ikut layar unduh & cache. P1B-06g2: model sumber di `assets-src/models/`, `npm run assets` = gltf-transform 4.5.1 + meshoptimizer 1.3.0 (MIT) + `pngjs`/`jpeg-js` (MIT, membaca tekstur PNG/JPEG di dalam model; semuanya devDependency). Meshopt dipakai **tanpa kuantisasi** (lossless, posisi/normal tetap float) karena kode runtime membaca array atribut mentah; kuantisasi bisa dinyalakan nanti kalau pembacanya sudah memakai accessor.)*
  4. **Anggaran HP** (wajib dites P1B-11; angka di config, bukan di kode):

     | | Rendah | Seimbang | Tinggi |
     |---|---|---|---|
     | Unduhan inti (sebelum layar judul, cache sesudahnya) | ≤ 20 MB | ≤ 40 MB | ≤ 60 MB |
     | Tekstur permukaan / prop / atlas daun (maks.) | 512 / 512 / 1K | 1K / 1K / 2K | 2K / 1K / 2K |
     | Memori tekstur GPU | ≤ 96 MB | ≤ 192 MB | ≤ 384 MB |
     | Draw call terlihat | ≤ 120 | ≤ 200 | ≤ 300 |
     | Segitiga terlihat | ≤ 200 rb | ≤ 400 rb | ≤ 800 rb |
     | Bayangan | mati / 512 | 1024 | 2048 |

     *(P1B-11d: tabel ini dipasang di `TIER_BUDGET` dan dites per tingkat; Rendah memakai bayangan mati, Seimbang turun dari peta bayangan 2048 ke 1024. Segitiga Rendah dipenuhi dengan memecah medan per 32 m, bukan menurunkan resolusinya.)*

     Target tetap 60 fps laptop, ≥ 30 fps HP menengah. **LOD 3 tingkat** untuk pohon, semak, bangunan & prop besar (penuh ≤ 25 m, sederhana ≤ 60 m, *impostor*/kartu di kejauhan); vegetasi kecil memakai kerapatan per tingkat + LOD jarak yang sudah ada. Aset dunia di luar inti diunduh bertahap di latar (per chunk, ADR-032). *(P1B-07a2b: LOD pohon diukur dari kamera dengan ambang 30 / 60 m, karena kamera sendiri hingga ±22 m dari pemain; semak tanpa LOD (sudah digabung 1 draw call); instancing pohon dipindah ke P1B-11 bersama pudar-oklusi berbasis shader. Lihat `42` §5b3.)*
  5. **Sumber aset**: **Poly Haven** (HDRI, tekstur, model; CC0) & **ambientCG** (tekstur; CC0) sebagai sumber utama; model khas Bandung & bangunan dirakit sendiri dengan tekstur CC0; paket stylized (Kenney/Quaternius) hanya pengganti sementara. *(P1B-07a1, dipilih user dari render pembanding 2026-12-06: pohon & semak dibuat **pembangkit pohon proyek** + atlas daun & kulit kayu foto ambientCG, karena model pohon unduhan terlalu berat/tidak cocok untuk HP; semak, pakis & batu Poly Haven disederhanakan meshopt; lampu jalan & tiang PLN dirakit sendiri karena lampu Poly Haven bergaya Eropa. Lihat `42` §5b3.)* Animasi & model karakter hanya CC0/buatan sendiri (file mentah ikut terunduh di web; sumber berlisensi terbatas seperti Mixamo dihindari). Semua tercatat di `CREDITS.md`.
  6. **Urutan kerja**: P1B-06e layar unduh → P1B-06f cahaya & kamera realistis → P1B-06g pipeline aset PBR → P1B-07 aset realistis (alam termasuk rumput/bunga/alang-alang/teratai, batu, pagar, lampu, prop, bangunan, tanah) → P1B-07d air realistis → P1B-07b/07c → P1B-08 karakter (render pembanding dulu) → P1B-11 performa HP menguji anggaran di atas.
- **Alasan**: memenuhi permintaan user tanpa mengorbankan HP: kompresi tekstur KTX2 menekan memori GPU ±4–8× dibanding PNG/WebP yang didekode penuh, meshopt menekan unduhan geometri, LOD + instancing menjaga draw call & segitiga; layar unduh membuat aset besar bisa diterima tanpa tersendat di tengah permainan.
- **Konsekuensi**: hampir semua aset visual diganti bertahap dan semua snapshot visual dibuat ulang per task; shading toon (`src/render/shading.ts`), tilt-shift, dan aset/vegetasi buatan kode bergaya bulat diganti; unduhan pertama lebih besar (dikompensasi layar unduh + cache); docs `00`, `01`, `02` §9, `42` direvisi; fase P1B bertambah P1B-06e/06f/06g & P1B-07d.
### ADR-040 · Batas waktu E2E CI untuk aset realistis di GPU perangkat lunak (2026-12-06; P1B-07a2a)
- **Status**: Diterima. Melengkapi ADR-035/037/039; isi tes, perangkat, retry 1× & gerbang Production **tidak berubah**, batas waktu lokal tetap (tes 60 dtk, `expect`/tangkapan 20 dtk).
- **Konteks**: CI menggambar dengan SwiftShader (CPU). Pohon realistis P1B-07a2a (kartu daun ber-alpha bertumpuk) membuat frame sandbox ±1,4 → ±5 dtk dan frame pertama (penyusunan shader + gambar) ±15 → ±25 dtk, sehingga 8 dari 16 bagian E2E gagal karena tangkapan layar > 20 dtk dan tes > 60 dtk. Biaya daun sudah dipangkas ±65% (normal map/ORM daun dihapus dan cahayanya dipanggang ke atlas, kerapatan ≤ 35, daun Lambert): sisa kegagalan tinggal tampilan dekat yang penuh daun (kamera zoom dekat, tes angin pohon) dan layar judul ±18 pohon. Aset realistis berikutnya (P1B-07a3/07a4) akan menambah biaya serupa.
- **Keputusan**: (1) Di CI saja: batas tes 60 → **120 dtk**, `expect`/`toHaveScreenshot` 20 → **45 dtk**. (2) Saat jam manual, detak render menunggu `MANUAL_HEARTBEAT.frames` × lama frame terakhir (min. 0,5 dtk; `src/engine/heartbeat.ts`), supaya GPU lambat tidak terus menggambar ulang frame yang sama. (3) Tes yang memeriksa UI (logo layar judul) membekukan dunia 3D di belakangnya.
- **Alasan**: batas lama dibuat untuk dunia low-poly; di GPU sungguhan (laptop/HP) frame tetap milidetik. Menurunkan mutu tampilan hanya demi renderer CI tidak sesuai ADR-039, sedangkan batas yang longgar hanya memperpanjang tes yang memang berat, tidak menyembunyikan kegagalan (tes yang salah tetap gagal).
- **Konsekuensi**: tes berat di CI boleh berjalan lebih lama; durasi bagian dipantau lewat `e2e/durations.json`. *(P1B-11d: satu pengecualian, snapshot menu pengaturan di atas layar judul sinematik memakai batas tangkapan 90 dtk karena satu frame pulau penuh dari udara di renderer CPU bisa melewati 45 dtk; `durations.json` diperbarui supaya bagian kembali seimbang.)* Performa nyata tetap diukur di P1B-11 (FPS, draw call, memori per tingkat kualitas), bukan dari waktu CI.
### ADR-041 · Rumput cukup tekstur tanah, tanpa rumput 3D (keputusan user, 2026-12-07; P1B-07a4a)
- **Status**: Diterima. Mengganti bagian rumput 3D P1B-06a; ADR-039 tetap berlaku untuk tumbuhan lain.
- **Konteks**: P1B-06a membuat padang rumput dari gerumbul rumput 3D instanced (atas masukan "rumput = aset 3D sungguhan, bukan bidang tipis"), dan P1B-07a4a semula hendak memberinya tekstur foto. Setelah melihat hasilnya user menilai rumput 3D "malah kayak spam": padang penuh bilah seragam yang menutupi tanah, bunga & kaki pemain.
- **Keputusan**: (1) Gerumbul rumput 3D dihapus beserta penyebar, mesh instanced & atlasnya; padang rumput cukup **tekstur tanah rumput** yang sudah ada. (2) Yang tetap 3D: bunga, pohon, semak, tanaman, bambu, alang-alang, teratai, dll. Angin & menyibak di shader tetap untuk bunga/alang-alang. (3) Supaya tanah tidak tampak berulang dari jauh, lapisan alami (`GROUND.organic`) dicampur salinan dirinya yang **diputar & diskalakan** (`GROUND.macro.detail`, diatur noise besar) dan diberi **variasi warna skala besar** ±10–14% (`GROUND.macro`); lantai, aspal, paving & batu tidak. Bercak per ubin di lukisan rumput dilunakkan. (4) Alang-alang: kalau versi 3D bertekstur foto (P1B-07a4c) tetap tidak realistis, ikut dihapus.
- **Alasan**: tampilan lebih bersih dan sesuai selera user. Tanah sudah realistis dari jauh dan dekat, dan menghapus ±5.000–20.000 gerumbul per area menghemat segitiga & waktu GPU di HP.
- **Konsekuensi**: `scatterGrass`, `clumpData`, `grassMesh` & sebagian `GRASS` dihapus. `GRASS` kini hanya berisi angin, menyibak, area bebas, blok & LOD untuk hiasan. Kerapatan `TierProfile.grass` tetap mengatur bunga & alang-alang. Snapshot visual padang dibuat ulang. Dokumen `10` & `42` direvisi.

### ADR-042 · Tanpa LOD jauh selama kamera tidak bisa memandang jauh (2026-12-08; P1B-09c2)
- **Status**: Diterima. Melengkapi ADR-032 (pulau ber-chunk).
- **Konteks**: P1B-09c semula meminta chunk di luar cincin 3×3 tampil versi sederhana (tanah kasar, kabut). Pengukuran di pulau: kamera game (pitch 40°, FOV 30°, zoom maks 1,7, geser 9 m) tidak pernah memandang cakrawala. Jangkauan pandang terjauh ±62 m, dihitung untuk layar terlebar dan tanah 10 m lebih rendah dari pemain. Tepi cincin mesh selalu ≥ 64 m dari pemain, dan kabut menutup semuanya di 70 m.
- **Keputusan**: (1) LOD jauh **tidak dibuat**. Gantinya ada **jaminan tanpa lubang**: `viewReach()` (`src/world/camera/logic.ts`) menghitung jangkauan pandang terburuk, dan tes unit memastikan jangkauan itu < `STREAM.radius × chunk`. Tes data pulau memastikan beda tinggi tanah dalam satu chunk ≤ `STREAM.drop` (10 m). (2) Anggaran render (`RENDER_BUDGET`: ≤ 200 draw call, ≤ 400 rb segitiga; ADR-030/039) diuji E2E di **ketiga tingkat kualitas** di beberapa desa pulau. Terukur 32–48 draw call dan 234–304 rb segitiga; medan menyumbang hampir semuanya dan sama di semua tingkat. Penghematan khusus HP (medan lebih kasar di tingkat Hemat) dikerjakan di P1B-11. (3) Kalau nanti ada kamera yang bisa memandang jauh (kamera kendaraan, mode foto; P12), LOD jauh dibuat saat itu, dan tes jangkauan pandang akan gagal lebih dulu sebagai pengingat.
- **Alasan**: LOD yang tidak pernah terlihat hanya menambah draw call, memori & kode. Tes jangkauan pandang menjaga syaratnya tetap benar kalau kamera, zoom, atau ukuran chunk berubah.
- **Konsekuensi**: `STREAM.drop`, `RENDER_BUDGET`, `viewReach` baru. Tes anggaran E2E lama (Seimbang saja) diganti versi per tingkat. Docs `10` direvisi.

### ADR-043 · Game publik: satu dunia online bersama (MMO ringan), tanpa konten pribadi (keputusan user, 2026-12-08)
- **Status**: Diterima. **Mengganti** ADR-033 (konten personal masuk repo), ADR-015 (login tertutup tanpa registrasi), ADR-006 untuk dunia bersama (host dari pemain), dan non-goal "multiplayer publik / lebih dari 2 pemain" di `00`. ADR-027 (rilis langsung maksimal) tetap berlaku.
- **Konteks**: game semula dirancang untuk dua pemain dengan konten pribadi. Pemilik proyek ingin game ini **terbuka untuk umum** dengan harapan **orang bisa menemukan pasangan lewat game ini**.
- **Keputusan**:
  1. **Publik, wajib akun, 18+, daftar pakai kode.** Siapa pun yang punya **kode undangan (invite) atau kode redeem** bisa daftar & main; tanpa kode tidak bisa daftar. Usia minimal 18 tahun. **Tidak ada pemain khusus**: semua orang, termasuk **pemilik game sendiri**, teman & pasangannya, daftar dengan cara yang sama (kode undangan → buat karakter) dan setara dengan pemain lain. Hak admin hanya ada di dashboard backoffice (akun admin terpisah), tidak memberi kelebihan apa pun di dalam game.
  1a. **Mulai main seperti The Sims**: setelah daftar, pemain mengisi nama, memilih bentuk karakter dasar (tubuh, wajah, kulit, rambut, mata, baju awal) & asal kawasan, lalu masuk dunia bersama.
  2. **Tanpa konten pribadi.** Tidak ada versi privat. Semua tokoh & cerita **fiksi**, sama untuk semua pemain (tidak ada keluarga, nama asli, tanggal, atau kenangan orang sungguhan). Pemain memilih nama & penampilan sendiri. `src/content/personal/` dihapus dari repo **dan dari seluruh riwayat git** (force-push, disetujui user).
  3. **Satu dunia bersama, seperti MMO** ("Massively Multiplayer Online", contoh: Ragnarok Online, Toram Online, GTA Online). Semua pemain di satu **server dunia** hidup di Bandung yang sama dan saling terlihat **di mana saja** (jalan, sawah, pantai, sungai, toko), bukan hanya di tempat kumpul tertentu. Satu server dunia menampung ±100–200 pemain (angka final setelah riset); kalau penuh, dibuka server baru (salinan Bandung lain). Pemain bisa memilih server yang sama dengan temannya.
  4. **Rumah berbeda-beda di dunia itu.** Saat membuat karakter, pemain memilih **asal kawasan** (mis. Buahbatu, Dago, Lembang). Ia mendapat rumah sendiri di kawasan itu, berupa bangunan sungguhan yang terlihat semua orang dari luar.
  5. **Masuk rumah orang**: hanya kalau pemiliknya **sedang di rumah**, dan tamu harus **menemui pemiliknya dulu untuk minta izin**. Tanpa izin, pintu tidak bisa dibuka.
  6. **Romansa hanya antar pemain.** NPC adalah warga/teman, bukan pasangan. Alurnya: kenal → PDKT → pacaran → tunangan → nikah (urus berkas di KUA/Catatan Sipil, rencana anggaran berdua) → serumah → anak.
  7. **Chat teks + voice bebas** dengan siapa saja. Tombol **bisukan, blokir & lapor** wajib selalu tersedia, ditambah moderasi & kebijakan privasi (UU PDP).
  8. **Jam bersama**: semua pemain di satu server berbagi jam, hari & musim yang sama. **1 hari game ≈ 1 jam nyata** (1 musim ≈ 28 jam, 1 tahun ≈ 5 hari nyata). Tidur memulihkan energi tanpa melompati waktu. Tanaman & ternak **tidak mati** saat pemiliknya offline (pilar cozy). Jam dihitung dari waktu nyata server, jadi sama untuk semua orang.
  9. **Dashboard backoffice** untuk pemilik game: buat & kelola kode undangan/redeem, cari & kelola pemain, **tambah/kurangi uang, diamond & item pemain** (wajib alasan + tercatat di log audit), tangani laporan & sanksi, status server & pemain online, pengumuman, statistik dasar. Hanya akun admin, dengan login terpisah.
  10. **Monetisasi direncanakan** (rencana user, desain rinci menyusul): pemain yang tidak sabar bisa **membeli uang game, diamond (mata uang premium)**, atau **mempercepat waktu**. Karena jam dunia dipakai bersama, "skip waktu" tidak memutar jam dunia, melainkan **mempercepat proses milik sendiri** (tanaman tumbuh, bangunan/renovasi selesai, energi pulih). Saldo & pembelian hanya dicatat di server. Sebelum dibuat perlu riset: payment gateway Indonesia, aturan PSE/pajak, kebijakan refund, dan batas supaya tidak pay-to-win untuk fitur romansa.
  11. **Nama baru: _Highland Days: Back to Bandung_** (pilihan user, 2026-12-08), menggantikan nama lama yang terikat ke kisah pribadi. Penggantian di game, repo & domain dikerjakan di P1C-06.
- **Alasan**: tujuan baru game (bertemu pasangan) butuh dunia publik yang ramai. Konten fiksi melindungi privasi orang sungguhan. Jam bersama adalah satu-satunya cara banyak pemain berbagi satu dunia.
- **Riset (sudah diputuskan di ADR-044, P1C-04)**: teknologi **server dunia otoritatif**. Supabase Realtime cocok untuk 2 pemain, tapi untuk ratusan pemain dengan posisi 10 Hz dan voice kemungkinan perlu server game sendiri (mis. Colyseus/Node di Fly.io atau Railway) + **interest management** (hanya mengirim pemain di sekitar). Hal lain yang diriset bersamaan: kapasitas per server, biaya bulanan, cara mencegah curang, kepemilikan kavling rumah & ladang, verifikasi usia, dan moderasi voice.
- **Konsekuensi**: dokumen `00`, `02`, `11`, `16`, `18`, `19`, `30`, `31`, `32`, `43` & `AGENTS.md` direvisi. TODO disusun ulang: P2 (jam bersama), P5 (akun publik & server dunia), P6 (dunia online bersama), fase baru **Keamanan & Komunitas**, dan task yang bergantung pada konten pribadi dibatalkan atau dibuat fiksi. Memori Claude tentang data pribadi tidak lagi dipakai untuk konten game.

### ADR-044 · Server dunia otoritatif: Node.js + Colyseus di Fly.io Singapura, voice LiveKit, Supabase untuk akun & data (riset P1C-04, 2026-12-09)
- **Status**: Diterima (riset; angka kapasitas & biaya dikonfirmasi lewat uji beban P6-11). **Mengganti** ADR-006 (host dari pemain) dan rencana WebRTC P2P + TURN untuk voice.
- **Konteks**: ADR-043 menjadikan game satu dunia online untuk ±100–200 pemain per server. Supabase Realtime (Broadcast/Presence) tidak punya logika server: tidak bisa memvalidasi aksi, menjalankan jam & NPC bersama, atau memilih siapa menerima posisi siapa. WebRTC P2P tidak bisa dipakai untuk voice banyak orang (tiap pemain harus mengirim suaranya ke semua pemain lain).
- **Pilihan yang dibandingkan**:

  | Pilihan | Kelebihan | Kekurangan |
  |---|---|---|
  | **Colyseus** (Node.js, TypeScript, MIT) | Bahasa sama dengan game: logika murni `src/systems/*/logic.ts` & Command dipakai ulang di server tanpa ditulis ulang. Room, matchmaking, reconnect, sinkron state delta (`@colyseus/schema`), dan `StateView` per klien sudah ada | Satu Room jalan di satu proses (satu inti CPU), jadi kapasitas per server dibatasi CPU. `StateView` belum dioptimalkan untuk data besar, sehingga posisi pemain dikirim lewat pesan biner sendiri |
  | Nakama (Go, Apache 2.0) | Sangat cepat, fitur sosial lengkap (teman, chat, grup) | Logika match ditulis dalam Go/Lua/TS runtime terbatas: logika game harus ditulis dua kali. Butuh CockroachDB/Postgres sendiri. Lebih berat dioperasikan |
  | Server WebSocket sendiri (`uWebSockets.js`) | Paling ringan & paling bebas | Reconnect, room, matchmaking & serialisasi delta dibuat sendiri: kerja berbulan-bulan |
  | Supabase Realtime saja | Tanpa server tambahan | Tidak otoritatif (mudah dicurangi), tanpa interest management, ada kuota pesan |
- **Keputusan**:
  1. **Server dunia** = proses Node.js 24 + **Colyseus** (versi stabil terbaru saat P5-06), folder `server/` di repo yang sama, memakai ulang `src/core` (Command, dispatcher, RNG), `src/systems/*/logic.ts` & `src/content` (zod). Satu **Room `world`** = satu salinan Bandung ("Bandung 1", "Bandung 2", …).
  2. **Hosting**: **Fly.io region `sin` (Singapura)**, latensi ±15–40 ms dari Indonesia. Satu server dunia = satu Fly Machine **performance-1x 2 GB** (CPU khusus, ±US$33/bulan). Staging & uji = shared-cpu (±US$2–6/bulan, mati sendiri saat sepi). Deploy otomatis dari CI dengan `flyctl` (token di GitHub secrets), health check HTTP `/health`. Cadangan bila biaya Fly naik: VPS Hetzner Singapura dengan Docker yang sama.
  3. **Kapasitas**: target **150 pemain per server**, batas keras **200**. Tick server **20 Hz** (simulasi), posisi dikirim **10 Hz** hanya saat bergerak, NPC 4 Hz. Server penuh → pemain memilih server lain; server baru dibuat dengan skrip `npm run ops:server -- add` (tidak ada autoscaling di tahap awal).
  4. **Interest management** memakai **grid chunk 64 m** yang sudah dipakai streaming dunia (ADR-032): klien hanya menerima pemain, NPC & objek di **cincin 3×3 chunk** di sekitarnya (±96 m), maksimal **40 pemain terdekat** dikirim tiap tick. Pemain di luar cincin hanya tampil di app Peta (teman).
  5. **Supabase** tetap untuk **Auth** (email + password, kode undangan), **Postgres** (akun, profil, save, sosial, laporan, log audit) & **Storage** (voice note, foto). Server dunia memverifikasi **JWT Supabase** saat pemain bergabung dan menulis save memakai service role. Klien tidak pernah menulis save langsung.
  6. **Voice** = **LiveKit** (SFU WebRTC, open source Apache 2.0): mulai dari **LiveKit Cloud** (paket gratis untuk uji, paket berbayar saat rilis), bisa pindah ke LiveKit self-host di Fly bila lebih murah. Token LiveKit dibuat server dunia, hanya untuk pemain yang sudah login & tidak diblokir. TURN sudah termasuk LiveKit, jadi rencana TURN Metered dihapus. Detail `31`.
  7. **Anti-curang (server otoritatif)**: klien hanya mengirim **niat** (gerak, Command); server memvalidasi semua Command dengan handler yang sama + cek kepemilikan, jarak (pemain harus dekat objek), energi & isi inventori; uang, diamond & item **hanya diubah server**; kecepatan gerak dicek (maks. kecepatan × dt + toleransi 20%, lewat batas → posisi dikoreksi & dicatat); rate limit pesan per klien (gerak 15/dtk, Command 10/dtk, chat 1/dtk); payload divalidasi zod; pelanggaran berulang → kick + catatan untuk backoffice.
  8. **Jam bersama** dihitung dari waktu nyata server (`epoch` per server), bukan disimpan sebagai angka yang berjalan: semua pemain & semua server melihat jam yang sama walau server di-restart. Detail `11` §1.
- **Perkiraan biaya bulanan** (US$, harga publik Desember 2026, cek ulang sebelum P5-06):

  | Tahap | Isi | Perkiraan |
  |---|---|---|
  | Uji tertutup (≤ 30 pemain) | Fly shared-cpu 1 mesin, Supabase Free, LiveKit Cloud gratis, Vercel Hobby | ±5 |
  | Rilis, 1 server (≤ 200 pemain) | Fly performance-1x (33) + egress ±300 GB (±12), Supabase Pro (25), LiveKit Cloud paket berbayar (±50, naik sesuai menit voice), Vercel Pro (20, wajib untuk pemakaian komersial/monetisasi) | ±140 |
  | Tiap server dunia tambahan | Fly performance-1x + egress, menit voice bertambah | ±45–100 |
- **Alasan**: satu bahasa di klien & server membuat aturan game hanya ditulis sekali (Command yang sama dijalankan klien untuk prediksi dan server untuk kebenaran). Colyseus sudah menyelesaikan bagian sulit (room, reconnect, delta state) tanpa mengikat ke layanan berbayar. Fly.io bisa diatur penuh lewat CLI (sesuai aturan otomasi `51`) dan punya region Singapura. LiveKit menyelesaikan voice banyak orang + TURN dalam satu layanan dengan jalur pindah ke self-host.
- **Konsekuensi**: dokumen `01`, `02`, `11`, `30`, `31`, `32` ditulis ulang untuk dunia publik. Task P5-06 membuat prototipe server (Room `world`, JWT Supabase, health check, deploy Fly dari CI). P6-02 memakai grid chunk untuk interest management. P6-11 menguji beban dengan ratusan klien bot dan menetapkan angka kapasitas final; kalau 150 tidak tercapai di performance-1x, Room dipecah per wilayah pulau (tetap satu dunia bagi pemain, pindah Room saat menyeberang batas). Dependensi baru (`colyseus`, `@colyseus/sdk`, `livekit-client`, `livekit-server-sdk`) baru dipasang di task yang memakainya.

### ADR-045 · Isi pulau ringan: semak, batu & baris teh digabung per sel 32 m (2026-12-09; P1B-10c3)
- **Status**: Diterima. **Melengkapi** ADR-030 poin 5 ("geometri statis digabung per chunk & per material").
- **Konteks**: P1B-10c3 mengisi pulau (semak, batu, kebun teh, kampung, pohon). Geometri statis digabung satu mesh per material per chunk 64 m, sehingga hampir semua semak & batu di cincin 3×3 chunk ikut digambar walau di luar layar: segitiga terlihat naik ke 670 rb (anggaran ADR-039: 400 rb).
- **Keputusan**: (1) Prop isian alam yang banyak & kecil (`STATIC_CELL.models`: `bush`, `rock`, `tea_row`) digabung per **sel 32 m** di dalam chunk; prop lain (pagar, lampu, tiang, papan, jalan) tetap satu gabungan per chunk supaya draw call kota tidak naik. (2) Kebun teh memakai prop prosedural **`tea_row`** (satu baris gumpalan daun halus, ±100 segitiga per gumpalan) alih-alih ratusan semak aset (474 segitiga/semak). (3) Isian pulau ditempatkan oleh penyebar berseed (`scripts/world/scatter.ts`) dengan zona larangan, jadi hasil panggang selalu sama.
- **Alasan**: pemangkasan frustum per sel kecil menekan segitiga tanpa instancing baru (instancing tetap di P1B-11); draw call naik sedikit saja karena hanya 3 model yang dipecah.
- **Konsekuensi**: terukur ≤ 400 rb segitiga di semua desa tes anggaran; Buahbatu 335 draw call (batas sementara 350, diturunkan di P1B-11).

### ADR-046 · Pohon tetap digabung per pohon, bukan instancing; draw call ditekan lewat proksi bayangan & warna verteks (2026-12-09; P1B-11a/11b)
- **Status**: Diterima. Mengubah ADR-039 poin "objek berulang (… pohon …) memakai instancing" khusus untuk pohon; bunga & alang-alang tetap instanced.
- **Konteks**: P1B-11 hendak memasang instancing pohon. Pengukuran `renderBreakdown()` menunjukkan beban utama ternyata **pass bayangan** (Buahbatu: 230 dari 335 draw call) dan bangunan yang materialnya hanya beda warna, bukan pohon. Percobaan instancing pohon (InstancedMesh per jenis × tingkat LOD, per chunk lalu per sel 32 m, LOD dipilih per pohon tiap frame) justru **menaikkan** draw call: Buahbatu 112 → 125–135, Lembang 107 → 120–130 (segitiga Lembang sampai 407 rb), hutan pinus 71 → 80–83. Tiap batch hanya berisi sedikit pohon, sedangkan pohon yang digabung per pohon masih ter-culling satu per satu.
- **Keputusan**: (1) Pohon tetap `LOD` per pohon dengan tiap tingkat digabung per material (P1B-07a2b). (2) Pass bayangan memakai **proksi per sel** (P1B-11a). (3) Warna material dipanggang ke **warna verteks** sehingga bangunan/prop yang hanya beda warna digambar sekali, dan prop pudar tanpa LOD ikut digabung per chunk dengan pudar-oklusi lewat salinan sementara (P1B-11b1). (4) Instancing pohon baru dipertimbangkan lagi bila kepadatan pohon sejenis jauh lebih tinggi (mis. hutan rapat ratusan pohon sejenis per sel), dengan pengukuran ulang.
- **Alasan**: angka terukur; draw call di semua titik uji sekarang ±54–112, jauh di bawah anggaran 200.
- **Konsekuensi**: P1B-11b2 dibatalkan (`[-]` di TODO); hook tes `renderBreakdown()` tetap ada untuk pengukuran berikutnya.

### ADR-047 · Aset berat dilayani Cloudflare Pages, game tetap di Vercel (keputusan user, 2026-12-10; P0-16)
- **Status**: Diterima. Melengkapi baris "Hosting game" di docs/01.
- **Konteks**: Fast Data Transfer Vercel Hobby mencapai 36 GB / 100 GB per 30 hari saat uji (sebagian besar unduhan aset game ±64 MB oleh smoke test CI & pemain uji). Dengan banyak pemain (ADR-043) batas 100 GB cepat habis. User minta dipindah sekarang, bukan menunggu P16.
- **Keputusan**: (1) Folder `public/assets` (tekstur, model, audio, peta) diunggah ke project Cloudflare Pages `highland-days-aset` di setiap deploy (`scripts/assets-cdn.ts`, wrangler disematkan versinya dan dijalankan lewat npx, bukan dependency). (2) Build deploy memakai `VITE_ASSET_ORIGIN` → `assetUrl()`, transcoder KTX2 & service worker mengambil aset dari asal itu; tanpa variabel (dev, E2E lokal) aset tetap dari asal game. (3) Production memakai asal tetap `https://highland-days-aset.pages.dev` supaya cache pemain (`?v=hash`) bertahan antar rilis; preview memakai URL deploy Pages-nya sendiri. (4) `_headers`: CORS `*`, cache 1 tahun `immutable`. (5) Rollback production ikut mengembalikan deploy aset sebelumnya. (6) CI memakai token Cloudflare berizin sempit (Pages Write saja); token akun penuh hanya di `.env.local`.
- **Alasan**: Cloudflare Pages tidak menagih data keluar dan tanpa kartu kredit, alamat `pages.dev` layak production (alamat publik R2 `r2.dev` dibatasi lajunya & R2 butuh domain sendiri), semua file muat (terbesar 11 MB < 25 MB, 193 file < 20 rb). Kecepatan unduh terukur setara Vercel.
- **Konsekuensi**: Vercel kini hanya melayani HTML/JS/font kecil. Risiko kecil yang diterima: selama ±beberapa menit di antara unggah aset dan aktifnya app production baru, pemain yang sedang mengunduh bisa menerima isi berkas baru untuk URL `?v=` lama (path sama). Berkas yang berubah biasanya kompatibel; kalau perubahan format peta/aset tidak kompatibel, path berkas diberi versi baru. Font, ikon & logo tetap dari Vercel (kecil).

## Template ADR Baru
```
### ADR-0XX · Judul singkat
- **Status**: Diusulkan / Diterima / Diganti oleh ADR-0YY
- **Konteks**: masalah apa
- **Keputusan**: pilih apa
- **Alasan**: kenapa
- **Konsekuensi**: dampaknya
```

### ADR-048 · Lampu jalan memakai SpotLight sungguhan dalam jumlah tetap di sekitar pemain (2026-12-11; P1B-16)
- **Status**: Diterima (komplain user 2026-12-10: "cahaya lampu nya masih kurang bagus … kurang kyk cahaya lampu"). Merevisi catatan docs/11 §4 "tanpa PointLight (hemat HP)".
- **Konteks**: Genangan gradien di tanah tidak menerangi pemain, dinding, maupun prop, sehingga terasa seperti noda. Lampu sungguhan untuk setiap tiang terlalu mahal di HP, dan mengubah jumlah lampu membuat semua shader disusun ulang (tersendat).
- **Keputusan**: Sejumlah tetap SpotLight tanpa bayangan per tingkat kualitas (Rendah 2 · Seimbang 4 · Tinggi 6) dipindah tiap frame ke kepala lampu terdekat dengan bobot memudar menurut jarak & antrean, sehingga pergantian tidak terlihat. Genangan gradien dipertahankan lebih lemah untuk lampu jauh. Sorot lebar (±63°) sesuai lampu PJU sungguhan (masukan user: "sorotan lampu memang besar").
- **Alasan**: Cahaya terlihat nyata (aspal, paving, dinding & pemain ikut terang) dengan biaya terukur +0,1–0,2 ms/frame; tanpa penyusunan ulang shader saat bermain.

### ADR-049 · Bencana alam fiksi: kerugian sedang & bisa dipulihkan, jarang & ada peringatan (2026-12-11; P15-13…15)
- **Status**: Diterima (keputusan user 2026-12-11: "biar game ini benar-benar seperti life simulator", opsi "Sedang & pulih" + "Jarang + peringatan"). Memperjelas pilar 2 `00-visi` ("tanpa game over atau hukuman kejam"), tidak menggantinya.
- **Konteks**: User ingin bencana (banjir, gempa) dengan efek kerugian sekaligus cara mitigasi. Pilar game melarang hukuman kejam; dunia bersama berarti bencana mengenai banyak pemain sekaligus.
- **Keputusan**: (1) Kerugian **nyata tapi selalu bisa dipulihkan**: tanaman rusak, perabot basah, rumah perlu diperbaiki (biaya & waktu), toko tutup sementara; **tanpa korban jiwa/cedera dan tanpa kehilangan permanen**. (2) **Jarang**: banjir musiman di musim hujan dengan **prakiraan & sirene 1–2 hari game** sebelumnya; gempa sangat jarang tanpa peringatan pasti tapi bisa disiapkan jauh hari. (3) **Mitigasi mengurangi kerugian secara besar** (tanggul, sumur resapan, rumah panggung, perkuatan bangunan, asuransi, tas siaga). (4) Pemulihan menjadi acara **gotong royong** antar pemain. (5) Semua lokasi & kejadian fiksi, nada edukatif tanpa menyepelekan bencana nyata. (6) **Tujuan utamanya hubungan yang hangat antar pemain** (penegasan user 2026-12-11: "intinya bikin orang-orang di dalam game jadi hangat hubungannya"): mitigasi paling efektif dikerjakan bersama (tanggul satu RT, kerja bakti saluran), menolong tetangga memberi kedekatan & reputasi lebih besar daripada untung pribadi, ada cara kecil untuk peduli (menengok, mengirim makanan, meminjamkan barang, menampung sementara), dan NPC ikut bergotong royong.
- **Alasan**: Menambah kedalaman life-sim & kerja sama antar pemain tanpa melanggar rasa nyaman (cozy) dan tanpa membuat pemain kehilangan hasil kerja berbulan-bulan.

### ADR-050 · Nama & logo asli kampus dan pool travel Bandung (2026-12-11; P12-12, P12-13)
- **Status**: Diterima (keputusan user 2026-12-11: "kampus2 ternama di bdg aja ya, kayak unpad, unikom … posisinya mengikuti asli"; "pool travel daytrans, jackalholiday, lintas shuttle … masukin logo mereka"; dari tiga opsi user memilih "Pasang logo asli sekarang"). Memperluas ADR-023 (nama tempat asli dari OSM) ke logo.
- **Konteks**: Nama tempat asli sudah dipakai (ADR-023). Logo kampus & perusahaan travel adalah merek dagang terdaftar; game ini publik dan direncanakan bermonetisasi, sehingga pemakaian tanpa izin berisiko teguran/gugatan atau kesan sponsor resmi. AI sudah menjelaskan risiko ini dan menawarkan alternatif (nama asli tanpa logo sampai ada izin/kerja sama sponsor, atau nama plesetan).
- **Keputusan**: (1) Kampus & pool travel memakai **nama dan logo asli**, letak relatif mengikuti peta Bandung sungguhan; (2) semua logo merek didaftarkan di **satu file data** (`src/content/brands.json`, divalidasi zod) dan dimuat dari `public/assets/brands/`, sehingga bisa dicabut/diganti satu langkah tanpa mengubah kode; (3) `CREDITS.md` mencatat tiap logo sebagai milik pemilik merek dengan pernyataan **tidak berafiliasi/tidak disponsori**, ditampilkan juga di layar Kredit; (4) isi gedung, tokoh & cerita tetap fiktif (ADR-043), tanpa menggambarkan merek secara negatif; (5) sebelum rilis berbayar (P16) daftar merek ditinjau ulang dan bila memungkinkan diganti kerja sama/izin resmi.
- **Alasan**: Sesuai keinginan user agar Bandung terasa asli, dengan risiko yang sudah disampaikan dan dikelola: pencabutan cepat, atribusi jelas, dan peninjauan sebelum monetisasi.

### ADR-051 · Maksimal 3 frame menunggu di antrean GPU + `freeze` menunggu GPU selesai (2026-12-11; P0-17)
- **Status**: Diterima. Melengkapi ADR-040 (detak render jam manual) dan P1B-15 (`FramePacer`).
- **Konteks**: Di CI (SwiftShader, render CPU) JavaScript menganggap satu frame selesai dalam puluhan milidetik, padahal proses GPU Chrome masih mengerjakannya belasan detik (efek SSAO/bloom, kompilasi shader SwiftShader). Loop rAF terus menumpuk frame baru, sehingga antrean GPU makin panjang. Screenshot Playwright harus menunggu antrean itu habis lalu kena batas waktu 45–60 dtk, gagal, dan diulang (retry). Snapshot Lembang berefek (4 tes) dan menu Suara di layar judul sinematik gagal-lalu-lolos di **setiap** run CI, sehingga bagian (shard) yang terkena molor 20–26 menit, padahal normalnya 13–16 menit. Hal yang sama terjadi di perangkat yang GPU-nya lebih lambat dari layar: input makin telat karena frame menumpuk.
- **Keputusan**: (1) `FramesInFlight` (`src/render/inflight.ts`): setiap frame yang digambar loop waktu nyata diberi fence GPU. Jam manual tes (ADR-040) tidak dibatasi karena sudah merender hanya sesuai permintaan, dan tes yang memajukan waktu wajib langsung melihat frame barunya. Kalau `GRAPHICS.pacing.framesInFlight` (= 3) frame masih belum selesai, tick itu dilewati seluruhnya (langkah logika + render), sama seperti `FramePacer`. Langkah berikutnya menerima `dt` terakumulasi (maks 0,1 dtk), sehingga resolusi dinamis tetap melihat FPS yang benar-benar tampil. Pengecekannya non-blocking (`getSyncParameter`). (2) Hook tes `freeze(true)` kini async: tuntaskan dulu streaming chunk di sekitar pemain (`WorldScene.settleStream`, supaya isi snapshot tidak bergantung pada jumlah frame yang sempat berjalan), gambar sekali, lalu menunggu fence GPU (maks 90 dtk), sehingga screenshot selalu mulai dengan GPU yang sudah diam. Semua pemanggilan di spec wajib `await` (dijaga lint `no-floating-promises`). (3) Snapshot berefek membekukan dunia **sebelum** efek dinyalakan, jadi hanya satu frame berefek yang dirender.
- **Alasan**: Pada GPU normal fence selesai dalam 1–2 frame, sehingga batas 3 tidak pernah aktif: 63 snapshot desktop (D3D11) identik dan FPS tidak berubah. Di SwiftShader, 21 tes yang sama selesai **6,3 menit vs 9,1 menit (−31 %)** dan 5 tes yang selalu goyah menjadi lolos sekali jalan. Diukur lokal dengan `E2E_ANGLE=--use-angle=swiftshader`.
- **Konsekuensi**: Di perangkat yang GPU-nya tertinggal, frame dibuang di sisi CPU, bukan ditumpuk, sehingga latensi input tetap pendek. `E2E_ANGLE` boleh dipakai lokal untuk meniru renderer CI.

### ADR-052 · 11 jalur karier + LDR "Jarak & Rindu" di Kota Rantau (2026-12-11; P4-11, P15-20…23)
- **Status**: Diterima (keputusan user 2026-12-11).
- **Konteks**: User bertanya apakah pekerjaan pemain serabutan atau punya *main job* seperti The Sims, dan meminta bab LDR: meski di game yang sama, pasangan benar-benar tidak bisa bertemu sampai pekerjaannya beres. Misi yang sudah direncanakan tidak boleh dihapus.
- **Keputusan**: (1) Tetap 3 cara cari uang (karier utama, bertani/ternak, serabutan), tetapi karier bertambah 6 jalur ikonik tanpa kekerasan: Pemadam & Relawan, Kesehatan, Penerbangan, Media, Teknologi, Musik (total 11), masing-masing dengan bab cerita karier 5–6 quest. (2) Jalur Hati mendapat bab baru **H4 "Jarak & Rindu"** (bab lama H4–H6 jadi H5–H7). Bab ini **wajib sekali** per pasangan, ditambah **dinas pilihan** berulang dari karier yang butuh persetujuan pasangan. (3) Pemain yang dinas pindah ke **Kota Rantau**, dunia & instance server terpisah yang tertutup bagi pasangannya sampai daftar tugas dinas selesai. Komunikasi tetap lewat telepon/video call, chat, dan paket.
- **Alasan**: Karier ikonik memberi identitas & alasan memilih jalur. LDR wajib sekali membuat momen rindu dan ketemu lagi dialami setiap pasangan, sedangkan dinas berikutnya bersifat pilihan supaya tidak terasa seperti hukuman di game online (pilar tanpa hukuman berat; hubungan hangat ADR-049).
- **Konsekuensi**: Butuh peta & instance server Kota Rantau, syarat masuk/keluar dunia per pemain, dan quest berbasis daftar tugas dengan batas lunak (tidak pernah gagal). Poin hubungan tidak turun selama LDR. Dikerjakan setelah karier, voice, dan pernikahan tersedia (P15).

### ADR-053 · Potongan area dibangun di Web Worker (2026-12-12; P1B-22b1)
- **Status**: Diterima. Melengkapi ADR-032 (streaming potongan 64 m).
- **Konteks**: Laporan tester "di HP cukup berat". Profil P1B-22a (`50` §6) menunjukkan 60–70% waktu CPU saat bergerak di HP habis untuk menghitung mesh tanah, air & sebaran hiasan potongan area baru di thread utama, sehingga gerak tersendat. Efek grafis bukan penyebab utama (tingkat Rendah hampir sama berat dengan Seimbang).
- **Keputusan**: Satu Web Worker modul (`src/world/stream/chunk.worker.ts`) memegang salinan data area yang dibangun dari JSON indeks & potongan yang sama (diteruskan thread utama berurutan, data area tidak berubah saat main). Worker menghitung data mesh lewat fungsi murni yang sama (`partData`), lalu mengirim typed array lewat transfer. Thread utama hanya merakit mesh, jalan, jembatan & prop. Maksimal 2 tugas bangun sekaligus; batas LRU dijaga saat hasil datang; jatuh ke jalur lama bila Worker gagal. Area tanpa streaming (interior, sandbox) tetap dibangun di thread utama saat loading.
- **Alasan**: Hasil identik dengan cara lama (tanpa menurunkan tampilan), beban terberat pindah dari thread utama, dan tidak menambah ukuran unduhan aset (memanggang mesh tanah ke file akan menambah puluhan MB).
- **Konsekuensi**: Potongan area muncul asinkron (layar loading tetap menunggu potongan awal). Tes jam manual memakai `__BB__.settle()` sebelum memeriksa isi potongan. Bundle Worker ±145 KB (±40 KB gzip). Fungsi di `world/map`, `world/nature`, `world/water`, `world/vector` yang dipakai Worker wajib tetap bebas Three.js.

### ADR-054 · Objek diam dibekukan matriksnya (2026-12-12; P1B-22b2)
- **Status**: Diterima. Melengkapi ADR-053.
- **Konteks**: Profil P1B-22b2 (`50` §6) menunjukkan three.js menghitung ulang & menelusuri matriks ±3.000 node area setiap frame (`updateMatrixWorld` ±15–18% CPU HP), padahal hampir semuanya tidak pernah bergerak. Mematikan `matrixWorldAutoUpdate` di grup saja tidak cukup karena anak-anaknya tetap dihitung.
- **Keputusan**: Setelah area atau potongan area dipasang, `freezeStatic` (`src/render/freeze.ts`) menghitung matriks sekali, mematikan `matrixAutoUpdate` di semua node diam, dan subtree yang seluruhnya diam dilewati saat pembaruan matriks biasa (tetap dihitung bila dipaksa). Objek yang bergerak di dalam area **wajib** ditandai `userData.dynamic = true` (mis. panah pintu keluar interior, langit); node itu & anaknya tetap diperbarui tiap frame. Objek bergerak di luar area (pemain, lampu, curug, efek air) tidak terpengaruh. Pemeriksaan error shader sinkron (`renderer.debug.checkShaderErrors`) dimatikan hanya di Production.
- **Alasan**: Tampilan identik, CPU HP turun besar, dan aturannya sederhana untuk objek baru.
- **Konsekuensi**: Objek baru di dalam area yang digerakkan lewat kode tanpa tanda `dynamic` akan tampak diam; dicegah lewat tes unit `freeze.test.ts` + sensus `__BB__.sceneCensus()`. Salinan mesh yang ditambahkan belakangan ke grup beku harus menghitung matriksnya sendiri (`updateMatrixWorld(true)`, seperti salinan pudar oklusi).

### ADR-055 · Tingkat grafis awal dari tes kecepatan perangkat + batas FPS (2026-12-12; P1B-22c1)
- **Status**: Diterima. Melengkapi ADR-039 (tingkat kualitas) & P1B-15 (batas 60 fps layar sentuh).
- **Konteks**: Tingkat Otomatis dulu hanya membaca RAM & jumlah core. iPhone tidak melaporkan RAM, dan HP dengan RAM besar tapi GPU lemah tetap mendapat Seimbang lalu terasa berat (laporan tester).
- **Keputusan**: Sekali per perangkat, di layar persiapan sebelum unduhan aset (ukuran tekstur bergantung tingkat), game menjalankan tes kecepatan ±0,1–0,7 dtk (`src/render/bench.ts`): shader berat di kanvas WebGL2 512² terpisah (median 9 gambar, sinkron lewat `readPixels`) + putaran hitung CPU. Hasil + nama GPU disimpan di `localStorage` (`bb.bench`, ulang hanya jika GPU atau versi tes berganti). `benchTier`: GPU lemah menurut nama (`BENCH.weakGpu`) atau waktu di atas ambang `BENCH.gpuMs/cpuMs` → Rendah/Seimbang; hasil tes **hanya bisa menurunkan** tingkat Otomatis (HP tetap maksimal Seimbang). Pengaturan baru **Batas FPS** (Otomatis/30/60): Otomatis = 30 untuk perangkat lemah (frame rata & HP tidak panas), 60 untuk layar sentuh, tanpa batas untuk PC. Ambang dikalibrasi: GTX 1650 GPU 0,7 ms / CPU 17 ms, CPU ×4 = 80 ms, SwiftShader GPU 29 ms.
- **Alasan**: Ukuran nyata lebih tepat daripada RAM; tes singkat & sekali saja; tidak menaikkan tingkat di atas aturan lama sehingga tidak ada risiko perangkat jadi lebih berat.
- **Konsekuensi**: Build tes melewati tes kecepatan (hasil tes deterministik) kecuali `?bench=1`. Ambang perlu ditinjau dengan data nyata dari laporan performa anonim (P1B-22e). Penyelamat otomatis saat main (turun/naik bertahap) menyusul di P1B-22c2.

### ADR-056 · Penyelamat kualitas otomatis saat main (2026-12-12; P1B-22c2)
- **Status**: Diterima. Menggantikan resolusi dinamis lama (P1B-02); melengkapi ADR-055.
- **Konteks**: Tingkat awal dari tes kecepatan bisa meleset (HP panas, area ramai, efek malam). Resolusi dinamis lama hanya menurunkan resolusi, padahal efek termahal di layar kecil adalah SSAO.
- **Keputusan**: Saat Kualitas = Otomatis, `ReliefGovernor` (`src/render/relief.ts`) membaca FPS tiap 2 dtk terhadap target (`fpsTarget`, patokan 60 bila tanpa batas). Di bawah 80% target → turun satu langkah tangga `GRAPHICS.relief.steps`: SSAO mati → resolusi 0,9 → 0,8 → peta bayangan setengah → hiasan **jauh** 60% (dekat pemain tetap penuh) → resolusi 0,7. Langkah yang tidak mengubah apa pun di tingkat itu dilewati (`reliefLadder`). Naik kembali satu langkah setelah FPS ≥ 95% target stabil 8 dtk; bila turun lagi < 12 dtk sesudah naik, waktu tunggu digandakan (maks. 64 dtk) supaya tidak naik-turun. Jendela tepat sesudah perubahan diabaikan. Tekstur, model, lampu, air & tingkat cahaya tidak pernah disentuh. `profile()` (`render/look.ts`) langsung memuat hasil penyelamat, jadi semua pemakai profil ikut.
- **Alasan**: Urutan dari efek yang paling mahal tapi paling tak terlihat di layar HP; ukuran pembanding (`50` §6) menunjukkan langkah pertama saja melipatgandakan FPS di layar besar, sementara screenshot nyaris tak berbeda.
- **Konsekuensi**: Hanya aktif di mode Otomatis & di luar build tes (tes memakai hook `__BB__.setRelief`). Pilihan tingkat manual pengguna tidak pernah diubah.

### ADR-057 · Gerak pemain dengan langkah waktu tetap + interpolasi (2026-12-12; P1B-22d)
- **Status**: Diterima.
- **Konteks**: Gerak & tabrakan dulu memakai `dt` frame apa adanya (maks. 0,1 dtk). Di HP yang frame-nya naik-turun (30 FPS, sentakan, layar 120 Hz digambar selang-seling) gerak terasa patah dan hasil tabrakan sedikit berbeda menurut FPS. Untuk multiplayer (P6) simulasi juga harus sama di semua perangkat.
- **Keputusan**: Simulasi gerak pemain (`stepMotion`, lompat, renang) berjalan per langkah tetap 1/60 dtk lewat `FixedStepper` (sisa waktu dibawa ke frame berikutnya, maks. 6 langkah per frame, kelebihan dibuang). Tampilan pemain, kamera & titik pudar-oklusi memakai `blendMotion(langkah sebelumnya, langkah terbaru, alpha)`; tertinggal paling banyak satu langkah (±17 ms). Logika interaksi & prompt membaca posisi simulasi. Tombol sekali tekan di-latch supaya tidak hilang di frame tanpa langkah. Pindah posisi > `SIM.snap` (1 m) tidak diinterpolasi.
- **Alasan**: Pola standar game (fix your timestep): kecepatan & tabrakan identik di semua FPS, tampilan tetap mulus; biayanya kecil (langkah gerak murah, maks. 2 langkah di 30 FPS).
- **Konsekuensi**: Tes jam manual memajukan waktu per 1/60 dtk = satu langkah, jadi hasil tes lama tidak berubah. Hook `__BB__.playerShown()` membaca posisi yang tampil.

### ADR-058 · Laporan performa anonim ke Supabase (2026-12-12; P1B-22e)
- **Status**: Diterima (keputusan user: penyimpanan di Supabase, P5-01 dimajukan).
- **Konteks**: Tester melaporkan "di HP cukup berat" tanpa detail. Tanpa angka dari perangkat nyata, ambang tes kecepatan (ADR-055) & penyelamat (ADR-056) hanya bisa ditebak.
- **Keputusan**: `PerfRecorder` memegang `SessionStats` (histogram frame 1 ms, sentakan per penyebab) sepanjang sesi. Saat halaman disembunyikan/ditutup dan tiap 10 menit, `PerfReporter` mengirim satu baris (bila sesi ≥ 30 dtk) ke `perf_reports` lewat REST Supabase (`fetch` + `keepalive`, kunci anon, `Prefer: return=minimal`), lalu mengosongkan ringkasan. Isi hanya data teknis: versi build, area, tingkat, langkah penyelamat, batas FPS, nama GPU, layar sentuh, ukuran layar, durasi, FPS, p95, terlama, sentakan per penyebab. Tabel: RLS insert-only untuk `anon`/`authenticated`, batasan nilai di kolom, tidak bisa dibaca klien; view `perf_summary` untuk backoffice; pg_cron menghapus data > 90 hari. Pengaturan **Laporan performa** (bawaan Nyala); Mati = data sesi dibuang tanpa dikirim. Build tes tidak pernah mengirim (hook tes bisa mengarahkan ke alamat palsu).
- **Alasan**: Data nyata per GPU untuk menyetel ambang tanpa bertanya ke tester; tanpa dependency baru (supabase-js tidak dibutuhkan untuk satu POST); privasi sesuai UU PDP (`32` §6).
- **Konsekuensi**: Siapa pun bisa mengirim baris palsu dengan kunci anon (risiko kecil, data tidak sensitif); batasan kolom + jendela waktu `created_at` membatasi isinya. Pembatasan laju bisa ditambah lewat function bila disalahgunakan.

### ADR-059 · Paving segi enam lewat tekstur PBR, bukan mesh blok (2026-12-12; P1B-07c)
- **Status**: Diterima (pola dipilih user 2026-12-12 dengan foto: hexagon, menggantikan pilihan segi lima topi uskup).
- **Konteks**: P1B-07c meminta paving "blok 3D bervolume" untuk **semua** paving di pulau. Blok hexagon 20 cm = ±29 blok per m²; trotoar Buahbatu saja ±400 m² → ±11 rb blok × ±60 segitiga (bevel) ≈ 700 rb segitiga, lebih dari anggaran seluruh area (ADR-039, Lembang ≤ 400 rb).
- **Keputusan**: Pola dilukis kode (`scripts/textures/pavers.ts` → `pavers()` di `paint.ts`) ke lapisan tanah `paving` (tile 3 m) dan permukaan prop `paving` (tile 1 m) dengan ukuran blok sama (`PAVING`, sisi-ke-sisi 20 cm, nat 1 cm). Volume dibangun di peta normal & albedo: tepi blok membulat (profil seperempat lingkaran), nat cekung berisi tanah/lumut, tiap blok beda tinggi, miring & warna, debu & noda. Hexagon beraturan tidak pas di tile 1 m/3 m; baris dipadatkan ≤ 4% (`PAVING.maxStretch`), tak terlihat.
- **Alasan**: Kamera game memandang dari atas-serong, sehingga normal map + cavity terbaca sebagai blok bervolume. Biaya render tidak bertambah (tekstur menggantikan yang lama di atlas yang sama).
- **Konsekuensi**: Semua paving (trotoar jalan, tambalan `SEAL`, plaza, selasar ruko, parkir minimarket, carport) memakai satu pola. Lantai batu kali (`stone`) tidak lagi dipakai di pulau. Blok tidak menimbulkan bayangan sendiri; bila nanti perlu dari dekat (mode foto), bisa ditambah parallax di shader tanah.

### ADR-060 · Kamera mengikuti arah depan karakter + kunci arah tombol (2026-12-12; P1B-31a)
- **Status**: Diterima (komplain user: "kamera itu jgn fixed, tapi ngikut arah gerak pemain … kayak GTA San Andreas … posisi kamera itu selalu mengikuti pandangan karakter kedepan").
- **Konteks**: Yaw kamera hanya berubah lewat putar manual. Saat berjalan menjauhi kamera ke arah bangunan di belakang kamera (mis. kos Dago), pemain melihat punggung bangunan & tidak melihat yang di depan.
- **Keputusan**: `stepChase` (`src/world/camera/chase.ts`) memutar yaw ke "belakang arah gerak" (`atan2(-vx, -vz)`) dari kecepatan tampil pemain: jeda singkat, pendekatan eksponensial dibatasi kecepatan putar maksimum, lebih pelan bila arah gerak berlawanan kamera (> 137°); tanpa gerak/terhalang dinding/teleport = tidak berputar; putar manual menunda. Kontrol tetap relatif kamera tetapi memakai **yaw yang dikunci** (`steer`) saat input mulai, dikunci ulang saat arah input berubah > `relock` atau dilepas — sehingga kamera yang berputar tidak membelokkan pemain (tanpa lingkaran ala kamera relatif murni). Bawaan "Ikuti arah"; "Tetap" tersedia di Pengaturan (disimpan bersama pengaturan grafis).
- **Alasan**: Pola kamera orang ketiga standar (GTA/action-adventure) yang diminta user; kunci arah mencegah pusing & gerak melingkar saat memakai keyboard/joystick.
- **Konsekuensi**: Posisi kamera rendah/dekat ala GTA SA + pandangan jauh dipisah ke P1B-31b (butuh revisi ADR-042). Snapshot yang diambil setelah pemain berjalan bisa berubah karena yaw ikut berputar.
