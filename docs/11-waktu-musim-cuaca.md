# 11 · Waktu, Musim & Cuaca

## 1. Jam Bersama (ADR-043, ADR-044)
Semua pemain di semua server melihat jam, hari, musim & tahun yang **sama**. Jam tidak disimpan sebagai angka yang berjalan, tetapi **dihitung dari waktu nyata**:

```ts
const menitGame = Math.floor((sekarangMs - EPOCH_MS) / MS_PER_GAME_MINUTE); // MS_PER_GAME_MINUTE = 2500
const jam = Math.floor(menitGame / 60) % 24; // 1 hari game = 24 jam game = 60 menit nyata
const hariKe = Math.floor(menitGame / 1440); // hari sejak epoch
```

| Parameter | Nilai default (`balance.ts`) |
|---|---|
| 1 menit game | **2,5 detik nyata** |
| 1 hari game (24 jam game) | **60 menit nyata** |
| 1 minggu | 7 jam nyata |
| 1 musim (28 hari) | 28 jam nyata |
| 1 tahun (4 musim) | ±4,7 hari nyata |
| Tick UI | Tiap 10 menit game |

- `EPOCH_MS` tetap (satu angka di `balance.ts`), sama untuk semua server, sehingga jam tidak bergeser walau server di-restart.
- Klien memakai jam server: saat bergabung, klien mengukur selisih jam perangkat dengan jam server (rata-rata beberapa ping, ala NTP) lalu menghitung jam sendiri. `world:tick` dari server (tiap menit game) hanya mengoreksi selisih. Sebelum server dunia ada (P2–P4), klien memakai jam perangkat dengan rumus yang sama.
- Waktu **tidak pernah berhenti**: tidak ada pause saat membuka menu, dialog, atau cutscene (dunia dipakai bersama).
- **Implementasi (P2-01)**: logika murni `src/systems/time/logic.ts` + unit test. `gameTimeAt(ms)` → jam, menit, hari ke-, hari dalam musim (1–28), hari pekan (Senin–Minggu), musim, tahun; **hari kalender berganti pukul 06:00 game** (`TIME.dayStartMinute`), jadi 00:00–05:59 masih milik hari sebelumnya. `uiMinutes`/`msUntilUiTick` untuk detak UI tiap 10 menit game, `nextDayStartMs` untuk Day Tick, `clockOffset` (median selisih jam server dari beberapa sampel ala NTP, sampel rusak dibuang) dan `SharedClock` (jam perangkat + selisih). Angka di `TIME` (`balance.ts`): `epochMs` (Senin 5 Jan 2026 00:00 UTC), `msPerGameMinute` 2500, `uiTickMinutes` 10, `clockSamples` 5. State jam (`world.clock`) diubah lewat Command `world/syncClock { nowMs }` yang memancarkan event `world/dayStarted` saat hari berganti (dipakai Day Tick P2-04).

## 2. Kalender
- 1 minggu = 7 hari (**Senin–Minggu**).
- 1 musim = **28 hari** (4 minggu).
- 1 tahun = 4 musim: **Semi → Panas → Gugur → Dingin**.
- Hari libur (Minggu): toko tertentu tutup, pasar Gasibu buka.

## 3. Tidur & Ganti Hari
- **Tidur memulihkan energi tanpa melompati waktu** (ADR-043). Tidur di kasur memulihkan energi dengan cepat, karakter tampil tidur di rumah, dan pemain bisa bangun kapan saja.
- **Lelah di malam hari**: setelah 24:00 game energi turun lebih cepat dan muncul moodlet "Ngantuk". Tidak ada pingsan, denda uang, atau hukuman lain (pilar cozy).
- **Implementasi energi & tidur (P2-04b)**: `players[id].needs = { energy, sleeping, settledMinute }` (0–100). Logika murni `src/systems/needs/logic.ts` + unit test: energi dihitung dari menit game absolut sejak `settledMinute`; terjaga turun `ENERGY.drainPerHour` (4/jam game), pukul 00:00–06:00 ×`lateFactor` (2,5); tidur naik `sleepPerHour` (60/jam game, dari kosong ±1 jam 40 menit game ≈ 4 menit nyata); dibatasi 0–100. Jeda lebih dari `maxSettleMinutes` (30 menit game, mis. offline atau tab tidur) **tidak menguras** energi, waktu mundur diabaikan. Status **Ngantuk** = terjaga pada 00:00–06:00 atau energi < `sleepyBelow` (25). Energi 0 → jalan ×`exhaustedWalk` (0,6), tanpa pingsan. Command `player/settleNeeds { nowMs }` (semua pemain; dikirim `WorldClock.sync()` tiap detak 10 menit), `player/sleep` & `player/wake { by, nowMs }` (menghitung energi dulu, memancarkan `player/sleepChanged`); **waktu tidak pernah dilompati**. Di dunia: E di kasur → karakter berbaring di kasur (`SLEEP` di `src/config/world.ts`), prompt berubah "Bangun"; bergerak, lompat, atau E lagi → bangun di tempat semula. HUD: bar ⚡ energi kecil di bawah jam + status "Ngantuk" / "Tidur… Zzz" (`EnergyHud`). Angka di `ENERGY` (`src/config/balance.ts`).
- Pemain offline tidak kehilangan apa pun: tanaman & ternak **tidak mati** selama pemiliknya offline. Tanaman naik tahap mengikuti hari bersama hanya kalau sudah disiram (tanpa siram, tanaman berhenti tumbuh, tidak layu).
- Setiap pergantian hari (06:00 game, sekali per jam nyata) server menjalankan **Day Tick** berurutan:
  1. Penjualan Kotak Kirim semua pemain
  2. Tanaman tumbuh (yang disiram kemarin)
  3. Ternak menghasilkan produk (kalau diberi makan kemarin)
  4. Cicilan (setiap Senin game)
  5. Cuaca besok di-generate (seeded per server & hari)
  6. Jadwal NPC & event hari ini
  7. Simpan dunia ke database
- **Implementasi kerangka (P2-04a)**: `src/systems/time/dayTick.ts` + unit test. Urutan langkah `DAY_TICK_STEPS` (`shipping` → `crops` → `animals` → `installments` → `weather` → `npcSchedule` → `saveWorld`), masing-masing handler murni `(draft, hari) => event[]` di `DAY_TICK_HANDLERS` (masih kosong; diisi oleh sistemnya: P3 tanaman, P2-05 cuaca, P2-08 simpan, dst.). `hari` = waktu 06:00 hari itu (tanggal, hari pekan, musim). State `world.lastTickDay` (indeks hari terakhir yang sudah diproses, `null` untuk dunia baru) + Command `world/dayTick { nowMs }`: hari setelah `lastTickDay` sampai hari ini dijalankan berurutan, maks. `DAY_TICK.maxCatchUpDays` (7) hari terakhir, sisanya dihitung `skipped` (diringkas); hari tidak pernah diproses dua kali dan waktu mundur diabaikan; dunia baru hanya mencatat hari ini. Setelah selesai memancarkan `world/dayTicked { days, skipped }` (dipakai ringkasan hari P2-04c). `WorldClock.sync()` mengirim `world/dayTick` setelah `world/syncClock` (saat mulai & tiap detak 10 menit), jadi Day Tick jalan otomatis saat 06:00. Sampai server dunia ada (P6), Command ini dijalankan klien; nanti server yang menjalankannya dengan handler yang sama.
- Ringkasan hari (penjualan, quest, ulang tahun warga) muncul sebagai notifikasi saat pemain online pada pergantian hari, atau sekali saat login berikutnya (ringkasan sejak terakhir main).
- **Implementasi ringkasan hari (P2-04c)**: `summarizeDays(world/dayTicked)` (`src/systems/time/summary.ts`, murni + unit test) → tanggal hari ini (hari pekan, tanggal, musim, tahun), jumlah hari berlalu (hari yang dijalankan + yang diringkas), baris "Selama kamu pergi, N hari berlalu" bila lebih dari 1 hari, "Musim X dimulai!" bila musim berganti dalam rentang itu ("Wilujeng Tahun N!" bila tahun berganti), selain itu salam pagi. `connectDaySummary` (`src/ui/daySummary.ts`) memasang ringkasan ke `uiStore.daySummary` dan menghapusnya setelah `DAY_SUMMARY.durationMs` (8 detik, `src/config/ui.ts`); ringkasan baru menggantikan yang lama. Kartu `DaySummaryCard` di atas tengah layar (garis atas berwarna musim, tombol × dengan area sentuh lebar, `role=status`), disembunyikan saat dialog terbuka. Dunia baru (`lastTickDay` null) tidak memunculkan ringkasan. "Sekali saat masuk" otomatis berlaku setelah save (P2-08) memulihkan `lastTickDay`: Day Tick pertama setelah masuk menjalankan hari yang terlewat dan memancarkan satu `world/dayTicked`. Baris penjualan/tanaman/ulang tahun ditambahkan oleh sistemnya masing-masing.

## 4. Siang / Malam
| Jam | Fase | Efek visual |
|---|---|---|
| 06:00–07:00 | Subuh | Tint biru-oranye, kabut (Lembang) |
| 07:00–17:00 | Siang | Normal |
| 17:00–19:00 | Senja | Tint oranye |
| 19:00–02:00 | Malam | Gelap + lampu jalan/jendela menyala (light sprite) |

Implementasi (P1B-02b, ADR-030): titik kunci cahaya per jam di `src/config/lighting.ts` (warna langit atas/cakrawala, kabut, matahari/bulan + arah, ambient, grading exposure/tint/saturasi/kontras/vignette, kekuatan bloom), diinterpolasi halus oleh `lightingAt(jam)` (`src/render/lighting/logic.ts`). Warna atmosfer area (mis. kabut Lembang) dicampur sesuai terang siang. Interior memakai cahaya tetap. Jam diambil dari jam game mulai P2-03 (sebelumnya default 10:00, bisa diatur `?hour=`).

**Siang/malam dari jam bersama (P2-03):** `WorldScene.useClock(() => hourOf(jam bersama))` membuat cahaya mengikuti jam game secara halus (diperbarui tiap ±0,01 jam). Jam tetap (`?hour=` atau `setHour` di tes) menang atas jam bersama; hook `setWorldTime` mengembalikan dunia mengikuti jam. **Cahaya malam**: material bertanda `userData.glow` (`markGlow`, `src/render/glow.ts`) menyala sebanding `Environment.nightGlow` = 1 − terang matahari (smoothstep tinggi matahari yang sama dengan langit, jadi menyala bertahap saat senja & padam saat subuh; 0 di dalam ruangan): **kaca jendela** (emissive hangat `NIGHT_GLOW.window`), **lensa lampu jalan** (dipisah dari tiang, `NIGHT_GLOW.lamp`, berpendar dengan bloom), **huruf neonbox toko** (P1B-26: material `neon`, putih × `SHOP_SIGNS.neon.glow`; siang padam), dan **genangan cahaya** di tanah di bawah tiap lampu jalan (bidang gradien radial buatan kode, blending aditif, `NIGHT_GLOW.pool`; siang hari `visible=false` sehingga tanpa draw call). Tanda glow ikut kunci material gabungan sehingga kaca tidak tergabung dengan material lain. **Cahaya lampu jalan sungguhan (P1B-16, ADR-048)**: `LampLights` (`src/render/lamps.ts`) memegang sejumlah **SpotLight tetap tanpa bayangan** per tingkat kualitas (`GRAPHICS.tiers.*.lamps`: Rendah 2 · Seimbang 4 · Tinggi 6) yang tiap frame dipasang di kepala lampu jalan terdekat dari pemain (posisi dari simpul `prop:street_lamp` + `lampHead()`), menyorot lurus ke bawah dengan sudut lebar ±63° (`LAMP_LIGHT`), warna natrium hangat, intensitas × `nightGlow`. Cahaya ini mengenai semua material PBR (aspal, paving, dinding, pemain). Bobot memudar menurut jarak (`fade` 9→20 m) dan menurut jarak ke kandidat berikutnya (`handoff` 3 m), sehingga lampu yang digeser ke tiang lain sudah redup lebih dulu (tanpa kedip). Jumlah lampu tidak pernah berubah saat bermain (hanya saat ganti kualitas) sehingga shader tidak disusun ulang; siang hari intensitas 0. Genangan gradien tetap ada (lebih lemah, 0,4) sebagai pendar lampu yang jauh. Biaya terukur +0,1–0,2 ms/frame.

**Cahaya realistis (P1B-06f1, ADR-039):** shading toon (wrap lighting) & rim light P1B-03d **dihapus**: material memakai shading PBR three.js apa adanya. Gambar dipetakan dengan **tone mapping filmis AgX** (renderer saat efek mati, `ToneMappingEffect` di akhir `EffectPass` saat efek nyala) dan eksposur dari titik kunci jam. Titik kunci dikalibrasi ulang ke perbandingan nyata: matahari ±2,5–2,75 siang, ambient langit ±0,7–0,8 (dulu hampir sama kuat dengan matahari sehingga datar), grading lebih netral (tint & lift dikurangi separuh, vignette separuh, saturasi mendekati 1). Warna **langit, kabut & latar** disetel sebagai warna layar, jadi dihitung balik lewat **invers AgX** (`beforeAgx()`, `src/render/lighting/agx.ts`, port rumus AgX three.js + unit test) supaya setelah tone mapping tetap tampil sesuai palet (selisih hanya di biru paling pekat & jingga senja di luar jangkauan AgX); pantulan langit di air memakai warna asli. Karena three.js memasang **kabut setelah tone mapping** di shader material (dan warna latar/clear tidak di-tone-map), `Environment` menyiapkan dua versi kabut & latar (`grade.backdrop`: asli & invers AgX) dan engine memilih per frame: tanpa efek → warna asli, dengan efek (AgX di akhir pipeline) → versi invers. Bayangan matahari PCF lembut dengan radius per tingkat kualitas (Rendah 2, Seimbang 4, Tinggi 5). **Tepi bayangan stabil (P1B-21b)**: fungsi `getShadow` PCF bawaan three hanya mengambil 5 sampel yang diputar noise posisi piksel layar (`interleavedGradientNoise(gl_FragCoord)`), sehingga tepi bayangan berbintik dan berkilau saat kamera/karakter bergerak. `src/render/shadows.ts` mengganti potongan itu (sekali, sebelum shader disusun; gagal keras kalau shader three berubah) dengan `SHADOW.taps` = 12 sampel spiral Vogel **tetap** tanpa noise: tepi halus bergradasi & diam saat bergerak. Biaya tidak terukur di uji (±0,1 ms).

**Langit atmosfer fisik & peta lingkungan (P1B-06f2, ADR-039):** langit luar memakai model hamburan **Preetham** (`Sky` bawaan `three/examples`, MIT, tanpa dependensi baru) lengkap dengan awan prosedural yang bergerak pelan; shader-nya ditambal (`patchSkyShader()`, `src/render/sky.ts`) supaya bisa diredupkan (`SKY.gain`) dan dicampur ke **palet malam** (warna langit titik kunci, lewat invers AgX) menurut tinggi matahari. **Tinggi matahari fisik** dihitung dari jam (`solarElevation()`, terbit ±05.36, terbenam ±17.57, puncak 72° khas Bandung dekat khatulistiwa; malam negatif), arah mata angin tetap dari titik kunci sehingga bayangan & cahaya langit searah; campuran siang = smoothstep tinggi matahari −4°…8°. **Kabut** diambil dari rumus yang sama: `horizonRadiance()` (`src/render/lighting/atmosphere.ts`, port JS shader Preetham + unit test) merata-rata cahaya cakrawala ke 8 arah, lalu dicampur ke warna kabut palet (termasuk warna khas area) sebesar `SKY.fog.physical` × terang siang, sehingga cakrawala langit & kabut menyatu; versi tanpa efek = hasil AgX dari versi yang sama. **Peta lingkungan PMREM** dibuat dari langit yang sama (tanpa piringan matahari, supaya tidak dobel dengan cahaya matahari) + piringan tanah berwarna ambient bawah, ukuran 128, dibuat ulang tiap 15 menit game; dipakai semua material PBR sebagai cahaya tidak langsung & pantulan (`SKY.env.intensity` 0,12; hemisphere dikurangi ke 0,8× supaya total ambient tetap). Interior memakai `RoomEnvironment` three (0,15). SSAO disetel ulang 2,6 → 2,2 karena cahaya langit kini ikut menerangi celah; bloom tetap. **Kedalaman fokus tidak dipasang**: dari kamera atas, blur kejauhan menghasilkan tampilan miniatur yang sama dengan tilt-shift yang sudah dihapus atas keputusan user (ADR-039 menyebutnya opsional). Angka di `SKY` (`src/config/lighting.ts`).

## 5. Musim
| Musim | Nuansa | Tanaman unggulan | Festival (lihat `19`) |
|---|---|---|---|
| 🌸 **Semi** | Bunga, segar | Stroberi, sawi, wortel, kentang | Festival Bunga · Pesta Teh |
| ☀️ **Panas** | Cerah, ramai | Tomat, cabai, jagung, semangka | Lomba 17-an · Malam Kembang Api |
| 🍂 **Gugur** | Hangat, panen | Labu, ubi cilembu, kol, padi | Seren Taun (panen) · Festival Kuliner |
| ❄️ **Dingin** | Sejuk, salju tipis | Hanya di greenhouse | Festival Lampion · Malam Tahun Baru |

Pergantian musim: tanaman yang tidak cocok untuk musim berikutnya **berhenti tumbuh (dorman)** sampai musimnya kembali atau dicabut pemiliknya, tidak layu (tanaman tidak mati saat pemilik offline, ADR-043). Notifikasi H-3.

## 6. Cuaca
| Cuaca | Efek gameplay |
|---|---|
| Cerah | Normal |
| Berawan | Ikan tertentu muncul |
| Hujan | Tanaman otomatis tersiram; NPC di dalam ruangan; moodlet "Kehujanan" kalau tanpa payung |
| Badai | Sebagian toko tutup; ada risiko pagar rusak (perbaikan murah); bonus hangat kalau pasangan serumah sama-sama di rumah 💗 |
| Kabut | Hanya Lembang/Dago pagi; serangga & ikan langka |
| Berangin | Festival layang-layang, kincir angin berputar |
| Salju | Hanya musim Dingin; kebun luar tidak bisa ditanami |

### Peluang per musim (default)
| | Cerah | Berawan | Hujan | Badai | Kabut | Berangin | Salju |
|---|---|---|---|---|---|---|---|
| Semi | 45 | 20 | 25 | 3 | 5 | 2 | 0 |
| Panas | 55 | 15 | 15 | 8 | 0 | 7 | 0 |
| Gugur | 35 | 25 | 25 | 5 | 5 | 5 | 0 |
| Dingin | 25 | 25 | 10 | 0 | 10 | 0 | 30 |

- Cuaca di-generate memakai RNG seeded (deterministik).
- Hari festival selalu **Cerah** (override).
- Prakiraan cuaca besok dilihat di **app Cuaca** di HP atau TV rumah.
- **Implementasi generator (P2-05)**: `src/systems/weather/logic.ts` (murni + unit test). Cuaca **tanpa state**: `weatherFor(seed, { dayIndex, season })` = angka acak dari hash `(seed dunia, indeks hari)` (`dayRoll`, mulberry32 dua putaran) dipetakan ke tabel peluang musim di atas (`WEATHER.chances`, `src/config/balance.ts`; `pickWeather` memakai batas kumulatif), jadi semua klien & server dengan seed sama mendapat cuaca sama tanpa sinkron, dan cuaca hari mana pun (termasuk besok) bisa dihitung tanpa mengubah state. Unit test memeriksa sebaran 400 tahun per musim (selisih < 2,5 poin dari tabel), salju hanya Dingin, kabut tidak pernah Panas. Hari festival → `WEATHER.festival` (Cerah) lewat opsi `isFestival` (diisi kalender festival P15). State: `world.seed` (seed dunia tetap, terpisah dari `rngState` yang maju) & `world.weather = { dayIndex, today, tomorrow }` diisi langkah Day Tick `weather` (`forecastFor`); `weatherOn(state, hari)` memakai hasil Day Tick bila harinya sama, selain itu menghitung langsung (dunia baru sebelum Day Tick pertama). Seed dunia = seed server nanti (P6). **Kabut** global hanya tampil di Lembang/Dago pada pagi hari; di area lain dianggap berawan (diterapkan di efek visual P2-06).

## 7. Tanggal Nyata
Game membaca tanggal asli (jam server) untuk event dunia nyata yang sama bagi semua pemain, misalnya Tahun Baru, Agustusan, atau Ramadan (`19`). Tanggal asli **tidak** mengubah musim/kalender game. Tidak ada event yang memakai tanggal pribadi pemain selain ulang tahun karakter yang dipilih pemain sendiri.

## 8. Catatan Online
- Jam & musim dihitung dari waktu nyata (§1), sehingga semua server sama. **Cuaca** di-generate per server dengan RNG seeded `(serverId, hari)`, jadi tiap salinan Bandung boleh punya cuaca berbeda.
- Dunia tetap berjalan walau tidak ada pemain online: saat server hidup kembali, Day Tick yang terlewat dijalankan berurutan (maks. 7 hari terakhir, sisanya diringkas).
