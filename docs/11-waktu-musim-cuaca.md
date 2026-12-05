# 11 · Waktu, Musim & Cuaca

## 1. Jam Game
| Parameter | Nilai default (`balance.ts`) |
|---|---|
| 1 menit game | 0,7 detik nyata |
| Hari dimulai | 06:00 |
| Batas tidur | 02:00 (lewat dari ini → pingsan) |
| Durasi 1 hari | 20 jam game ≈ **14 menit nyata** |
| Tick UI | Tiap 10 menit game |

- Waktu **berhenti** saat: menu/HP dibuka (hanya saat solo), dialog, cutscene.
- Saat berdua online, waktu **tidak berhenti** waktu buka menu (seperti Stardew multiplayer).

## 2. Kalender
- 1 minggu = 7 hari (**Senin–Minggu**).
- 1 musim = **28 hari** (4 minggu).
- 1 tahun = 4 musim: **Semi → Panas → Gugur → Dingin**.
- Hari libur (Minggu): toko tertentu tutup, pasar Gasibu buka.

## 3. Tidur & Ganti Hari
- **Solo**: tidur → layar ringkasan hari (penjualan, quest, ulang tahun besok) → 06:00 hari berikutnya.
- **Berdua**: hari berganti hanya jika **dua-duanya tidur**. Yang tidur duluan melihat layar "Menunggu {nama} tidur… 😴" dan masih bisa chat/voice.
- **Pingsan 02:00**: bangun di rumah, energi hanya terisi 50%, kehilangan 5% uang ("biaya ojek pulang"), dan dapat moodlet "Kelelahan".
- Saat ganti hari, host menjalankan **Day Tick** berurutan:
  1. Penjualan Kotak Kirim
  2. Tanaman tumbuh / layu
  3. Ternak menghasilkan produk
  4. Cicilan (setiap Senin)
  5. Cuaca besok di-generate
  6. Jadwal NPC & event hari ini
  7. Autosave

## 4. Siang / Malam
| Jam | Fase | Efek visual |
|---|---|---|
| 06:00–07:00 | Subuh | Tint biru-oranye, kabut (Lembang) |
| 07:00–17:00 | Siang | Normal |
| 17:00–19:00 | Senja | Tint oranye |
| 19:00–02:00 | Malam | Gelap + lampu jalan/jendela menyala (light sprite) |

Implementasi (P1B-02b, ADR-030): titik kunci cahaya per jam di `src/config/lighting.ts` (warna langit atas/cakrawala, kabut, matahari/bulan + arah, ambient, grading exposure/tint/saturasi/kontras/vignette, kekuatan bloom), diinterpolasi halus oleh `lightingAt(jam)` (`src/render/lighting/logic.ts`). Warna atmosfer area (mis. kabut Lembang) dicampur sesuai terang siang. Interior memakai cahaya tetap. Jam diambil dari jam game mulai P2-03 (sebelumnya default 10:00, bisa diatur `?hour=`); lampu jalan/jendela menyusul di P2-03.

**Cahaya realistis (P1B-06f1, ADR-039):** shading toon (wrap lighting) & rim light P1B-03d **dihapus**: material memakai shading PBR three.js apa adanya. Gambar dipetakan dengan **tone mapping filmis AgX** (renderer saat efek mati, `ToneMappingEffect` di akhir `EffectPass` saat efek nyala) dan eksposur dari titik kunci jam. Titik kunci dikalibrasi ulang ke perbandingan nyata: matahari ±2,5–2,75 siang, ambient langit ±0,7–0,8 (dulu hampir sama kuat dengan matahari sehingga datar), grading lebih netral (tint & lift dikurangi separuh, vignette separuh, saturasi mendekati 1). Warna **langit, kabut & latar** disetel sebagai warna layar, jadi dihitung balik lewat **invers AgX** (`beforeAgx()`, `src/render/lighting/agx.ts`, port rumus AgX three.js + unit test) supaya setelah tone mapping tetap tampil sesuai palet (selisih hanya di biru paling pekat & jingga senja di luar jangkauan AgX); pantulan langit di air memakai warna asli. Karena three.js memasang **kabut setelah tone mapping** di shader material (dan warna latar/clear tidak di-tone-map), `Environment` menyiapkan dua versi kabut & latar (`grade.backdrop`: asli & invers AgX) dan engine memilih per frame: tanpa efek → warna asli, dengan efek (AgX di akhir pipeline) → versi invers. Bayangan matahari PCF lembut dengan radius per tingkat kualitas (Rendah 2, Seimbang 4, Tinggi 5).

**Langit atmosfer fisik & peta lingkungan (P1B-06f2, ADR-039):** langit luar memakai model hamburan **Preetham** (`Sky` bawaan `three/examples`, MIT, tanpa dependensi baru) lengkap dengan awan prosedural yang bergerak pelan; shader-nya ditambal (`patchSkyShader()`, `src/render/sky.ts`) supaya bisa diredupkan (`SKY.gain`) dan dicampur ke **palet malam** (warna langit titik kunci, lewat invers AgX) menurut tinggi matahari. **Tinggi matahari fisik** dihitung dari jam (`solarElevation()`, terbit ±05.36, terbenam ±17.57, puncak 72° khas Bandung dekat khatulistiwa; malam negatif), arah mata angin tetap dari titik kunci sehingga bayangan & cahaya langit searah; campuran siang = smoothstep tinggi matahari −4°…8°. **Kabut** diambil dari rumus yang sama: `horizonRadiance()` (`src/render/lighting/atmosphere.ts`, port JS shader Preetham + unit test) merata-rata cahaya cakrawala ke 8 arah, lalu dicampur ke warna kabut palet (termasuk warna khas area) sebesar `SKY.fog.physical` × terang siang, sehingga cakrawala langit & kabut menyatu; versi tanpa efek = hasil AgX dari versi yang sama. **Peta lingkungan PMREM** dibuat dari langit yang sama (tanpa piringan matahari, supaya tidak dobel dengan cahaya matahari) + piringan tanah berwarna ambient bawah, ukuran 128, dibuat ulang tiap 15 menit game; dipakai semua material PBR sebagai cahaya tidak langsung & pantulan (`SKY.env.intensity` 0,12; hemisphere dikurangi ke 0,8× supaya total ambient tetap). Interior memakai `RoomEnvironment` three (0,15). SSAO disetel ulang 2,6 → 2,2 karena cahaya langit kini ikut menerangi celah; bloom tetap. **Kedalaman fokus tidak dipasang**: dari kamera atas, blur kejauhan menghasilkan tampilan miniatur yang sama dengan tilt-shift yang sudah dihapus atas keputusan user (ADR-039 menyebutnya opsional). Angka di `SKY` (`src/config/lighting.ts`).

## 5. Musim
| Musim | Nuansa | Tanaman unggulan | Festival (lihat `19`) |
|---|---|---|---|
| 🌸 **Semi** | Bunga, segar | Stroberi, sawi, wortel, kentang | Festival Bunga · Pesta Teh |
| ☀️ **Panas** | Cerah, ramai | Tomat, cabai, jagung, semangka | Lomba 17-an · Malam Kembang Api |
| 🍂 **Gugur** | Hangat, panen | Labu, ubi cilembu, kol, padi | Seren Taun (panen) · Festival Kuliner |
| ❄️ **Dingin** | Sejuk, salju tipis | Hanya di greenhouse | Festival Lampion · Malam Tahun Baru |

Hari terakhir musim: tanaman yang tidak cocok untuk musim berikutnya akan **layu**, dengan notifikasi H-3.

## 6. Cuaca
| Cuaca | Efek gameplay |
|---|---|
| Cerah | Normal |
| Berawan | Ikan tertentu muncul |
| Hujan | Tanaman otomatis tersiram; NPC di dalam ruangan; moodlet "Kehujanan" kalau tanpa payung |
| Badai | Sebagian toko tutup; ada risiko pagar rusak (perbaikan murah); bonus hangat kalau berdua di rumah 💗 |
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

## 7. Waktu Nyata (Real-World Date)
Game membaca tanggal asli perangkat untuk event spesial (ultah, anniversary, dll.), lihat `19-quest-event-festival.md` §6. Tanggal asli **tidak** mengubah musim/kalender game.

## 8. Catatan Multiplayer
- Jam dijalankan **host** dan dikirim tiap menit game (`world:tick`). Klien melakukan interpolasi.
- Waktu dunia **hanya berjalan saat ada minimal 1 pemain online**. Dunia membeku saat keduanya offline.
