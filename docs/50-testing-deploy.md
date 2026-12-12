# 50 · Testing, Performa & Deploy

> **Semua tes dijalankan oleh AI agent**, bukan manual. Manusia hanya ikut playtest untuk menilai "rasa main" (lihat §8).

## 1. Piramida Test
| Lapisan | Tool | Cakupan | Kapan dijalankan AI |
|---|---|---|---|
| Unit | Vitest | Semua `logic.ts`: waktu, cuaca, tanaman, ekonomi, kredit, quest, hubungan, migrasi save | Setiap task |
| Validasi konten | zod + script | Semua JSON di `src/content/` (ID unik, referensi valid) | Setiap task |
| Integrasi | Vitest | Command → handler → event (tanpa Phaser) | Setiap task |
| **E2E gameplay** | Playwright | Skenario main di browser sungguhan (headless) | Setiap task yang menyentuh gameplay/UI |
| **E2E multiplayer** | Playwright (2 browser context) | Dua pemain A & B di dunia yang sama | Setiap task fase P6 ke atas yang menyentuh sinkronisasi |
| **Visual** | Playwright screenshot | Snapshot layar penting + dicek AI secara visual | Setiap task yang mengubah tampilan |
| **Mobile** | Playwright device emulation | Landscape HP (viewport & sentuh) | Task UI/kontrol |
| **Performa** | Playwright + overlay FPS | FPS & ukuran load sesuai budget §6 | Akhir setiap fase |
| Simulasi balancing | Script headless | Kurva ekonomi (§2) | Task ekonomi & akhir fase |

Perintah:
| Perintah | Isi |
|---|---|
| `npm run test` | Unit + integrasi + validasi konten |
| `npm run e2e` | Semua E2E (butuh `npm run build` + preview server otomatis). Lewat `scripts/e2e.ts`: baseline snapshot yang belum ada di perangkat ini **dibuat** dan dilaporkan "📸 dibuat" (bukan gagal), lalu tes pembuatnya dijalankan ulang untuk membandingkan baseline baru dengan tangkapan berikutnya (P1B-05h) |
| `npm run e2e:mp` | E2E multiplayer saja |
| `npm run e2e:update` | Perbarui snapshot visual (hanya kalau perubahan tampilan memang disengaja) |
| `npm run verify` | format otomatis (Prettier `--write`, P1B-05h) + lint + typecheck + test + build + E2E desktop **yang terdampak** (dipakai sebelum task ditandai selesai; ADR-035): spec yang diubah, spec yang snapshot-nya berubah, spec yang mengimpor file yang berubah (`--only-changed`), plus `smoke.spec.ts`; perubahan infrastruktur tes (`playwright.config.ts`, `e2e/fixtures.ts`/`clock.ts`/`chromium-args.ts`, `src/testing/`, `vite.config.ts`, `package.json`) → E2E desktop lengkap. Perubahan tampilan (`src/render|world|scenes|ui|engine|entities|content|config/`, `public/`, CSS) → juga semua spec yang punya snapshot desktop, plus spec yang punya snapshot **khusus HP** (kontrol sentuh, petunjuk putar layar) di proyek HP-nya, supaya baseline Windows semua tampilan yang sengaja berubah ikut diperbarui dan CI tahu snapshot Linux mana yang basi (P1B-05h). E2E lengkap semua perangkat tetap wajib hijau di CI |
| `npm run verify:full` | sama, tapi E2E **semua perangkat** (desktop, Android, iPhone, HP tegak); wajib untuk task yang menyentuh UI/HUD, kontrol sentuh, atau tata letak layar HP |
| `npm run e2e:desktop` | E2E proyek desktop saja |
| `npm run verify:desktop` | seperti `verify`, tapi E2E desktop lengkap (perilaku lama ADR-034) |
| `npm run durations:pull <run-id>` | Ambil durasi nyata tiap tes dari run CI (artifact `e2e-timing-*`) ke `e2e/durations.json`; CI membagi tes ke 16 bagian menurut durasi ini (P1B-05i) |
| `npm run snapshots:pull <run-id>` | Salin snapshot Linux baru hasil CI branch ke `e2e/__screenshots__/` (lewat akun proyek) |

## 2. Test Hook (supaya AI bisa "main" game)
Saat build mode `test` (atau `?test=1` di non-production), game mengekspos API kecil di `window.__BB__`:
```ts
interface TestApi {
  ready(): Promise<void>;                       // tunggu scene & konten siap
  getState(): GameState;                        // snapshot state (read-only)
  dispatch(cmd: Command): CommandResult;        // jalankan Command langsung
  press(action: Action, ms?: number): Promise<void>;  // simulasi input
  walkTo(tile: TilePos): Promise<void>;         // jalan dengan pathfinding
  setTime(t: Partial<Clock>): void;             // atur jam/hari/musim
  setWeather(w: WeatherId): void;
  setSeed(seed: number): void;                  // RNG deterministik
  freeze(on: boolean): Promise<void>;           // bekukan animasi + tunggu GPU selesai (snapshot stabil, ADR-051)
  teleport(area: AreaId, spawn: string): Promise<void>;
}
```
- **Tidak ikut** di build production (dibuang lewat `import.meta.env`).
- Dengan seed + waktu beku, screenshot selalu identik, jadi snapshot visual stabil.

**Status implementasi (P0-11):** `src/testing/{types,hook}.ts`. Sudah ada: `ready`, `getState`, `dispatch`, `setSeed`, `freeze`, plus `emit(event)` (memicu event UI seperti toast), `scene()`, `view()`, `actions()` & `move()` (P1-03: Action yang sedang ditahan & vektor gerak), `player()` & `placePlayer(x, y, facing)` (P1-04), `occluding()` (P1-05: nama prop yang sedang dipudarkan karena menutupi pemain), `travel()` (P1-09: `{ travelling, trips }`), `dialog()` (P1-08: `{ open, dialogId, line, done }`), `prompt()` & `interactions()` (P1-07: prompt "E …" yang tampil & log interaksi), `camera()` & `setCamera({ yaw?, zoom? })` (P1-06: `{ yaw, zoom, focus, pan }`), `water()` (P1-05b: `{ inWater, wetness, particles, ripples, splashes }`), `renderStats()` (P1B-02a: draw call & segitiga **scene**, tanpa pass efek), `lighting()`/`setHour(h)`/`setFx(on)` (P1B-02b: jam cahaya, fase, pass efek aktif), `graphics()`/`setGraphics({ tier?, fx?, curve? })` (P1B-02c: pengaturan grafis aktif & besar lengkung saat ini), `audio()` (P1B-02d: pengaturan suara, status AudioContext, format, jumlah tiap suara diputar, level loop suasana), `terrain()`/`surfaces()` (P1B-03a/b: material tanah & jumlah mesh PBR), `textures()` (P1B-06g1: ukuran, lapis, level mipmap, & apakah tekstur tanah/permukaan terkompresi GPU + file KTX2 yang dipakai), `models()` (P1B-06g2: memuat **semua** model `.glb` di manifest lewat loader bersama → jumlah file, mesh, animasi, daftar gagal), `trees()` (P1B-07a2a: jumlah prop pohon/semak, mesh bergoyang angin, mesh daun, mesh berwarna verteks, kunci program shader pohon), `showGrass(on)` (P1B-07a2a: sembunyikan rumput & hiasan kecil supaya gerak pohon bisa diuji sendiri), `waterSurface(x?, z?)` (P1B-03c: material air, jumlah titik mengalir, waktu shader air, arus di titik terdekat), `shading()` (P1B-03d: warna & kekuatan rim, wrap, jumlah material per peran, peran material pemain/tanah/air), dan `enterArea(id, spawn?)` (P1-01b: masuk area, mengembalikan ringkasan `{ id, width, height, props }` atau `null` kalau gagal). Pratinjau area tanpa hook: `/?area=<id>` (semua build; tanpa pemain sampai P1-04). Menyusul bersama sistemnya: `press`/`walkTo` (P1-03/P8-04), `setTime` (P2-01), `setWeather` (P2-05), `teleport` (P1-09).
- **Jam tes terkendali (P1B-05e1)**: `manualTime(on)` menghentikan jam game mengikuti jam dinding (layar tetap dirender, tapi logika tidak maju sendiri) dan `advance(detik)` memajukannya dengan langkah tetap 1/60 detik tanpa menunggu render tiap langkah. Helper `e2e/clock.ts`: `manual(page)`, `step(page, detik)`, `hold(page, tombol, detik)` (tekan → majukan → lepas), `until(page, cek, detik)` (majukan sedikit demi sedikit sampai kondisi terpenuhi). **Aturan**: tes yang menguji gerak, lompat, kamera, air, suara langkah, atau hal lain yang bergantung waktu game **wajib** memakai jam terkendali, bukan `waitForTimeout`/`expect.poll` + jam dinding; hasilnya sama persis di laptop maupun CI berrender software yang lambat (dulu tes semacam ini gagal bergantian di CI). Saat jam manual, layar **hanya dirender ulang kalau ada perubahan** (setiap panggilan `window.__BB__`, `advance`, ganti ukuran, efek selesai dimuat) plus detak untuk aset yang telat: tiap 0,5 dtk, atau `MANUAL_HEARTBEAT.frames` × lama frame terakhir kalau GPU lambat (P1B-05i, ADR-040): dulu loop rAF merender terus di SwiftShader dan merebut thread utama dari perintah tes. Setelah tiap tes, fixture memanggil `shutdown()` (hentikan loop render, lepas konteks WebGL) supaya proses GPU sudah lega saat tes berikutnya membuka browser. `waitForTimeout` hanya untuk hal di luar jam game (render stabil). Sejak P1B-05h, **masa tampil UI (toast) ikut jam game** saat `manualTime` aktif (`src/ui/clock.ts`, `SwitchClock`): dulu toast kedaluwarsa memakai jam dinding 3,5 dtk, sehingga di CI yang lambat pesan bisa hilang sebelum sempat dicek (tes `travel` di iPhone goyah). Jeda fade perjalanan (`WorldScene`) juga memakai `uiClock` (P1B-05i). **Aturan**: penundaan logika game/UI memakai `uiClock`, bukan `setTimeout` langsung.
- **Petunjuk kontrol otomatis** (P1B-02f) tidak muncul sendiri di build test supaya tidak menutupi snapshot lain; diuji lewat `/?hint`.
- **Latar judul sinematik** (P1C-06b): fixture `game` membuka `/?cinematic=0` (latar judul polos, tanpa memuat & merender Lembang) supaya setiap tes tidak menanggung beban kamera sinematik; tes yang memang menguji layar judul memakai `test.use({ cinematic: true })` (`title.spec`, `visual.spec`, snapshot menu grafis & suara). Hook `showcase()` → `{ active, area, camera, player }`.
- **Efek pasca-proses (SSAO, bloom, grading, tone mapping AgX) mati bawaan di build mode test** supaya ratusan tes tetap cepat di runner tanpa GPU; tampilan lengkapnya diuji di `e2e/lighting.spec.ts` lewat `setFx(true)` (snapshot pagi/siang/sore/malam). Di game asli efek aktif; `?fx=on|off` memaksa.
- Hook dimuat lewat dynamic import hanya kalau `MODE === 'test'` (`npm run build:test` → `dist-test/`) atau dev + `?test=1`. E2E berjalan di **build produksi mode test**, bukan dev server.
- Project Playwright: `desktop` (1280×720), `android-landscape` (Galaxy S24, 780×360 DPR 3), `iphone-landscape` (iPhone 15 734×343, diemulasikan di Chromium). Plus `android-portrait` (Galaxy S24 tegak) khusus `e2e/orientation.spec.ts`: game tersembunyi, ajakan putar HP tampil, lalu diputar → game jalan.
- Snapshot: `e2e/__screenshots__/<spec>/<nama>-<project>-<os>.png` (Windows: `<os>` = `win32-<hostname>`, baseline **per perangkat** karena GPU laptop & PC beda; Linux: `linux`; ADR-036), dengan `reducedMotion: 'reduce'` + `freeze(true)`. Baseline Windows dibuat lokal; baseline Linux dibuat oleh **CI branch itu sendiri** (ADR-035) karena render font beda antar OS: snapshot Windows yang berubah di branch → versi Linux-nya (semua perangkat) dibuat ulang saat E2E, dirender ulang dari awal di mesin lain (job `recheck`), lalu AI menyalinnya (`npm run snapshots:pull <run-id>`), menilai gambarnya, dan meng-commit-nya tanpa perubahan lain.
- **Snapshot cepat & tidak goyah di CI (P0-17, ADR-051)**: `freeze(true)` menuntaskan streaming chunk di sekitar pemain, menggambar sekali, lalu **menunggu GPU benar-benar selesai** (fence), jadi screenshot tidak lagi kena batas waktu karena antrean render SwiftShader. Wajib di-`await` (lint `no-floating-promises` menjaganya). Engine menahan frame baru kalau 3 frame masih di antrean GPU (`GRAPHICS.pacing.framesInFlight`). Snapshot yang memakai efek berat dibekukan **sebelum** efek dinyalakan. Untuk meniru renderer CI di Windows: `E2E_ANGLE=--use-angle=swiftshader npx playwright test …` (hanya untuk mengukur waktu; baseline Windows tetap dibuat dengan D3D11).
- **Satu halaman baru per tes** (isolasi penuh, standar Playwright): game tidak dipakai bersama antar tes. Opsi berbagi halaman per file (P1B-05e2) dibatalkan karena state yang tertinggal (±30 state dunia, audio yang sudah 'unlock') bisa membuat hasil tes bergantung urutan.
- **Nol error & warning** (prinsip proyek): fixture E2E & smoke deploy menggagalkan tes kalau console browser berisi `error` **atau** `warning`. Chromium dijalankan dengan `e2e/chromium-args.ts`: Windows `--use-angle=d3d11` (GPU asli, cepat), Linux/CI `--use-angle=swiftshader` (tanpa GPU), karena jalur render software default memunculkan warning driver "GPU stall due to ReadPixels" bahkan di halaman WebGL kosong tanpa Phaser (dibuktikan saat P0-13). Vercel CLI di CI dipin `65.12.1` dengan `--allow-scripts=esbuild` (versi lama memunculkan `npm warn deprecated`), `engines.node` = `24.x` dan Node project Vercel diselaraskan oleh `npm run setup`.
- Lokal 1 worker & trace hanya saat retry: WebGL headless dirender CPU (SwiftShader) dan perangkat dev hanya 2 core / 4 GB.

### Contoh skenario E2E
```ts
// e2e/farming.spec.ts
test('tanam → siram → tumbuh → panen → jual', async ({ page }) => {
  await page.goto('/?test=1');
  await page.evaluate(() => window.__BB__.ready());
  await page.evaluate(() => window.__BB__.setSeed(42));
  // ... cangkul, tanam stroberi, siram 8 hari, panen, masukkan Kotak Kirim, tidur
  const money = await page.evaluate(() => window.__BB__.getState().players.A.wallet);
  expect(money).toBeGreaterThan(0);
  await expect(page).toHaveScreenshot('farm-day8.png');
});
```
Skenario minimal per fase dicantumkan di kriteria selesai fase di `TODO.md`, dan ditulis sebagai bagian dari task (`e2e/*.spec.ts`).

## 3. Simulasi Balancing
`scripts/simulate-economy.ts`: menjalankan 1–3 tahun game secara headless dengan strategi pemain sederhana (bertani saja / kerja saja / campuran), lalu mencetak kurva uang per minggu. Bandingkan dengan target di `13` §7. Dijalankan AI setiap ada perubahan harga besar.

## 4. E2E Multiplayer (otomatis)
- `npm run e2e:mp` menyalakan **server dunia lokal** (`server/`, port acak) + Supabase project **dev**, lalu Playwright membuka **3+ browser context** yang login memakai akun tes otomatis (P5-10, `51` §4).
- Skenario wajib (mengotomasi checklist `30` §13):
  - Saling melihat gerak di chunk yang sama (toleransi < 0,5 m), tidak menerima pemain di luar cincin 3×3 chunk
  - Cangkul/tanam/panen tersinkron; panen ladang orang lain ditolak server
  - Rumah terkunci; masuk setelah izin pemilik
  - Putus koneksi 10 detik (`context.setOffline(true)`) → tersambung ulang, antrean terkirim
  - Putus 1 menit → overlay → bergabung ulang dengan progres utuh
  - Blokir: pemain yang diblokir tidak terlihat, tidak bisa chat/ajak/telepon
  - Bot curang (gerak terlalu cepat, Command tanpa hak) dikoreksi/ditolak dan tercatat
- Lag disimulasikan dengan routing/throttle Playwright.
- **Voice**: Chromium dijalankan dengan `--use-fake-ui-for-media-stream --use-fake-device-for-media-stream` terhadap server LiveKit lokal (`livekit-server --dev`) untuk menguji langganan proximity & indikator bicara.
- **Uji beban** (P6-11): skrip bot Node (klien Colyseus tanpa render) menyambung ratusan pemain bergerak acak ke server staging; dicatat tick time, CPU, memori, bandwidth per klien. Angka kapasitas final ditulis ke ADR-044.
- Data tes dibersihkan setelah tes (`afterAll`) dan akun tes memakai awalan khusus supaya bisa dihapus massal.

## 5. Uji Visual oleh AI
- Snapshot disimpan di `e2e/__screenshots__/` dan dibandingkan otomatis.
- Untuk perubahan tampilan, AI **membuka sendiri gambar screenshot** dan menilai: teks terpotong, elemen bertumpuk, pixel blur (scaling non-integer), kontras, dan tampilan HP landscape.
- Screenshot penting dilampirkan di laporan task supaya user bisa lihat tanpa menjalankan game.

## 6. Budget Performa
| Metrik | Target |
|---|---|
| FPS desktop | 60 |
| FPS HP menengah | ≥ 30 |
| Load awal (sampai title) | < 5 MB, < 4 detik di 4G |
| Load per area | < 1,5 MB |
| Memori | < 400 MB |

Diukur otomatis oleh `e2e/perf.spec.ts` (CPU throttling ×4 untuk meniru HP), lalu dilaporkan di akhir fase.

### Pengukur performa `?fps=1` (P1B-22a)
Bisa dibuka di **Production** (beda dari `?debug=1` yang dikunci): panel kecil di bawah tombol kiri atas berisi FPS & ms rata-rata, **p95** frame time, **kerja** CPU per frame (update + gambar), jumlah **sentakan** (> 50 ms) & yang terlama, serta penyebabnya: **bangun area** (potongan dunia dibangun), **susun shader** (program GPU baru), **lainnya**. Jendela 300 frame terakhir; hitungan sentakan dimulai ulang setiap selesai masuk area (layar loading tidak dihitung). Logika murni `src/debug/perf.ts` (`PerfRecorder`, selalu mencatat, tanpa alokasi per frame), angka `PERF` di `config/graphics.ts`, panel `src/ui/debug/PerfPanel.tsx`, hook tes `__BB__.perf()`.

**Angka dasar 2026-12-12** (sebelum P1B-22b–d; Chromium + GPU laptop, layar Pixel 7 mendatar, Bandung kota, CPU diperlambat ×4 lewat CDP untuk meniru HP menengah; 5 dtk per fase):

| Fase | Tingkat | FPS | ms rata | p95 | kerja CPU/frame | sentakan |
|---|---|---|---|---|---|---|
| desktop tanpa perlambatan, jalan 20 dtk | Tinggi | 60 | 16,7 | 16,7 | 7,2 | 17 (area 9, shader 7) |
| HP ×4 diam | Rendah | 21 | 46,5 | 50 | 29,7 | 11 |
| HP ×4 jalan | Rendah | 12 | 81,7 | 66,6 | 61,5 | 18 (area 3) |
| HP ×4 lari | Rendah | 9 | 109,7 | 183,4 | 86,2 | 27 (area 6) |
| HP ×4 jalan + lari 20 dtk | Seimbang | 10 | 100,2 | 66,8 | 102,5 | 117 (area 7) |

Kesimpulan profil CPU (sampling, dipetakan lewat sourcemap): **beban HP ada di CPU, bukan efek grafis** (tingkat Rendah hampir sama berat dengan Seimbang). Saat bergerak 60–70% waktu habis untuk **membangun mesh tanah potongan area baru di thread utama** (`splatBlend`, `buildTerrain`, `lerpWeights`, `flowField`, `quadBlend`, `shoreSurface`, `touchingQuads`; satu potongan ±0,3–0,4 dtk di ×4). Saat diam ±20% habis untuk **pencarian sumber suara terdekat tiap frame** (`nearest` di `systems/audio/logic.ts`, dipanggil `cueSound`), sisanya `updateMatrixWorld`/`traverse` Three.js. Sasaran P1B-22b: data tanah dipanggang saat `npm run world` atau dibangun di Web Worker + dicicil, sumber suara dicari dengan grid/berkala, tanpa menurunkan tampilan.

**Sesudah P1B-22b1 (2026-12-12, Web Worker, cara ukur sama, tingkat Rendah HP ×4):** jalan: kerja CPU/frame 61,5 → **32 ms**, FPS 12 → **20**, ms rata 81,7 → 51,2, p95 66,6 → 50,1; lari: kerja 86,2 → **44,8 ms**, FPS 9 → **14**, p95 183,4 → **100,1**. Fungsi bangun tanah, air & hiasan hilang dari profil thread utama; sisa teratas: pencarian suara terdekat (±14–20%), penyusunan shader saat potongan baru tampil (`getProgramInfoLog` ±6–7%), `updateMatrixWorld`/`traverse` Three.js → sasaran P1B-22b2. Catatan: pada 20 fps frame jatuh tepat di ±50 ms, jadi angka sentakan > 50 ms naik karena pembulatan vsync, bukan karena lebih patah.

**Web Worker potongan area (P1B-22b1):** `src/world/stream/chunk.worker.ts` menjalankan `ChunkService` (salinan data area dari JSON indeks & potongan yang sama, diteruskan thread utama berurutan) dan menghitung data mesh tanah, bedengan, air & sebaran hiasan lewat `partData` (`chunkData.ts`, fungsi murni yang sama dengan jalur lama, arus air dihitung sekali per versi data). Hasil dikirim sebagai typed array lewat transfer; thread utama (`build.ts`) hanya merakit mesh, jalan, jembatan & prop. `ChunkStreamer` membangun asinkron (maks. `STREAM.parallel` = 2 tugas, batas LRU tetap dijaga saat hasil datang), layar loading tetap menunggu potongan awal; bila Worker tak tersedia/gagal jatuh ke jalur lama. Hook tes `__BB__.settle()` menunggu potongan yang sedang dibangun (tes jam manual).

**Sesudah P1B-22b2 (2026-12-12, cara ukur sama, tingkat Rendah HP ×4):** diam: FPS 20 → **41**, kerja 31,8 → **14,8 ms**, p95 50 → 33,3; jalan: FPS 20 → **37**, kerja 32 → **18,5 ms**, p95 50,1 → **33,4**; lari: FPS 14 → **33**, kerja 44,8 → **22,1 ms**, p95 100,1 → **33,4**. Penyebab yang dihapus: pencarian suara terdekat (grid `BoxIndex`, `systems/audio/logic.ts`), `updateMatrixWorld` seluruh scene tiap frame (±15–18%, objek diam dibekukan lewat `render/freeze.ts`, sensus `__BB__.sceneCensus()`: area Bandung 2.963 node → 0 dihitung per frame), penelusuran `curve.attach` tiap frame (subtree beku dilewati), hitung ulang kotak oklusi semua bangunan tiap potongan baru (disimpan per bagian mesh). Shader disusun lebih dulu dengan `renderer.compileAsync` (loading & sebelum potongan tampil); `getProgramInfoLog` masih tampak di build tes karena pemeriksaan error shader hanya dimatikan di Production. Pengumpul sampah < 1% CPU. Sisa teratas: penyusunan daftar gambar three.js (±11–14%) → kualitas adaptif P1B-22c.

**Tes kecepatan & Batas FPS (P1B-22c1, ADR-055):** `PreloadScene` memanggil `GraphicsRuntime.calibrate()` sebelum rencana unduhan: hasil tersimpan (`bb.bench`, per nama GPU & versi) dipakai ulang, kalau belum ada `measureBench()` mengukur GPU (kanvas WebGL2 512², `BENCH.gpu`) & CPU (`BENCH.cpu`) lalu `benchTier()` menurunkan tingkat Otomatis bila perlu. `fpsTarget()` memilih batas frame (Otomatis: 30 perangkat lemah, 60 layar sentuh, 0 = tanpa batas PC; atau pilihan 30/60 di Pengaturan). Build tes melewati tes ini kecuali `?bench=1`; hook `__BB__.graphics()` memuat `bench`, `benchRuns`, `fpsTarget`.

**Penyelamat kualitas (P1B-22c2, ADR-056):** `ReliefGovernor` di `GraphicsRuntime` (hanya Otomatis, bukan build tes). Pembanding per langkah, Lembang siang, Tinggi + efek, GTX 1650 pada 3840×2160 (`?fps=1`): langkah 0 penuh 16 FPS / 64 ms; 1 SSAO mati 37 FPS / 27 ms; 2 resolusi 0,9 50 FPS; 3 resolusi 0,8 66 FPS / 15 ms; 4 bayangan 1024 66 FPS; 5 hiasan jauh 60% 66 FPS; 6 resolusi 0,7 84 FPS / 12 ms. Screenshot langkah 0 vs 6 nyaris sama (sedikit kurang tajam & bayangan kontak SSAO hilang); dikunci snapshot `lembang-penyelamat-terberat`. Hook tes: `__BB__.setRelief(n)`, `graphics().relief/reliefLevels`, `lighting().shadowMap/grass`.

**Laporan performa anonim (P1B-22e, ADR-058):** `engine.perf.session` (`SessionStats`, `src/debug/report.ts`) mengumpulkan frame sepanjang sesi; `PerfReporter` (`src/debug/reporter.ts`) mengirim baris ke `perf_reports` saat `visibilitychange`→hidden, `pagehide`, & tiap `PERF_REPORT.everyMs`. Ringkasan per hari ada di view `perf_summary` (Supabase SQL editor / backoffice P6B). Build tes tidak mengirim; hook `perfFeed`, `perfReport`, `sendPerfReport(url)` dipakai E2E dengan alamat palsu yang dicegat.

## 7. Mode Debug
URL `?debug=1` mengaktifkan (untuk angka performa di Production pakai `?fps=1`, §6): overlay FPS, collision, grid, tombol cheat (tambah uang, majukan hari, ganti musim/cuaca, unlock tahap). **Dinonaktifkan** di build produksi kecuali untuk akun A (dev).

**Status (P1-11):** panel kanan atas (FPS & ms rata-rata 0,5 dtk, draw call, segitiga, area, posisi, petak, tinggi; diperbarui 4×/dtk) + overlay 3D yang bisa dinyalakan/dimatikan: **Grid** (garis putih per petak mengikuti tinggi tanah) dan **Kolisi** (kotak tabrakan merah, tepi tebing oranye, tangga kuning, petak air dalam biru, kotak badan pemain kuning). Aktif di dev, build test, & Vercel **Preview**; build **Production** dikunci lewat `__DEBUG_ALLOWED__` (`VERCEL_ENV !== 'production'`, `vite.config.ts`). Pengecualian akun A & tombol cheat menyusul setelah ada login/sistem waktu. Kode: logika murni `src/debug/logic.ts`, overlay `src/debug/overlay.ts`, panel `src/ui/debug/DebugPanel.tsx`, angka `DEBUG` (`config/world.ts`). Hook tes: `__BB__.debug()`.

## 8. CI & Deploy
Otomatis penuh, lihat **`51-otomasi-akun-env.md` §6**. Ringkasnya:
- Push → GitHub Actions menjalankan `verify` lengkap: cek (gitleaks, lint, typecheck, unit, build) + E2E **semua perangkat** dibagi **16 mesin paralel** (`--shard`, ADR-035). CI adalah gerbang resmi: task belum selesai sebelum CI hijau.
- Commit yang **identik** (SHA sama, mis. merge fast-forward ke `main`) dengan commit yang sudah hijau penuh di branch tidak dites ulang: job `reuse` menemukan run hijaunya lalu langsung lanjut deploy. Begitu juga push yang sejak CI hijau penuh leluhur terdekat **hanya** berisi snapshot Linux yang isinya persis hasil run itu. Kalau ada juga dokumen (`TODO.md`, `CHANGELOG.md`, `docs/`) atau snapshot lokal non-Linux → **CI ringan** (cek tanpa E2E, ADR-038), jadi commit snapshot + tanda selesai di-push bersamaan. Selain itu (atau kalau pengecekan gagal) → CI lengkap.
- Branch fitur → deploy **Preview** + E2E ke URL preview.
- `main` → deploy **Production** hanya kalau semua hijau, lalu smoke test production (gagal → rollback otomatis).
- Cron keep-alive di `vercel.json` (`32` §8).

## 9. Versi & Rilis
- Semver: `0.x` selama pengembangan, `1.0.0` saat semua fase inti selesai.
- Versi tampil di layar judul & Pengaturan.
- **Milestone**:
| Versi | Isi |
|---|---|
| v0.1 | Fondasi: jalan-jalan di peta, waktu, save lokal |
| v0.2 | Bertani + ekonomi dasar (solo playable) |
| v0.3 | **Bisa main berdua** (backend + multiplayer) |
| v0.4 | Karakter & outfit |
| v0.5 | NPC, quest, cerita bab 1–3 |
| v0.6 | Hubungan & kebutuhan (sampai pacaran) |
| v0.7 | Aktivitas (mancing, masak, gua, foto) |
| v0.8 | Voice lengkap |
| v0.9 | Kendaraan + peta Bandung lengkap |
| v0.10 | Properti, kredit, nikah |
| v0.11 | Keluarga & anak |
| v0.12 | Festival, endgame, proyek kota |
| v1.0 | Polish & rilis |

### Checklist Rilis
- [ ] Semua task fase `[x]`
- [ ] Test, lint, build hijau
- [ ] Migrasi save dari versi sebelumnya diuji dengan save asli
- [ ] Backup DB (export snapshot) sebelum deploy
- [ ] Main 30 menit berdua tanpa bug blocker
- [ ] `CHANGELOG.md`: pindahkan `[Unreleased]` → versi baru + tanggal
- [ ] Tag git `vX.Y.Z`
- [ ] Rilis final (v1.0): ubah repo GitHub ke **private** (ADR-010)

## 10. Yang Tidak Bisa Dinilai Penuh oleh AI
AI menjalankan semua tes di atas, tapi beberapa hal tetap butuh manusia (cukup **playtest santai**, bukan ngetes satu-satu):
- **Rasa main**: seru atau tidak, terlalu lambat atau terlalu cepat, lucu atau garing
- **HP asli**: performa & kenyamanan sentuh di HP sungguhan (emulator tidak 100% sama)
- **Jaringan seluler asli**: voice chat lewat TURN di jaringan operator
- **Konten cerita**: apakah dialog & quest fiksi terasa pas & tidak menyinggung

Feedback dari playtest diberikan ke AI pakai prompt #5 (bug) atau #8 (ubah desain).

