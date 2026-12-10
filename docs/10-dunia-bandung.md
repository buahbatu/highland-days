# 10 · Dunia: Bandung

## 1. Konsep
Bandung versi 2.5D low-poly (ala Back to Nature) yang hangat dan sedikit "fantasi" (ada 4 musim, salju tipis di musim dingin). Dunia dibagi menjadi **area** yang saling terhubung, seperti Harvest Moon: jalan ke ujung peta/pintu → layar fade → masuk area lain.

**Tempat ibadah, aula & urusan nikah (masukan user 2026-12-08)**: ada **masjid**, **gereja**, **gedung serbaguna/aula**, **KUA** & **Catatan Sipil**; tempat ibadah & aula bisa dipakai untuk nikah, dan berkas nikah diurus dulu di KUA/Catatan Sipil (`16`).

**Lapak pancing di sungai (masukan user 2026-12-08)**: di dekat sungai besar atau curug ada penjual pancing (lapak kecil: alat pancing & umpan air tawar), selain toko nelayan di Pantai.

**Peta padat isi (masukan user 2026-12-08)**: lahan yang isinya cuma rumput hijau boleh ada, tapi **secukupnya**. Sebagian besar wilayah harus ada isinya: rumah, kebun/sawah, pohon, jalan, toko, warung, bangku, pagar, tanda jalan. Berlaku saat mengisi pulau (P1B-10) & peta final (P12).

**Peta rapi & tertata secara masuk akal (prinsip user 2026-12-10)**: "mapnya harus rapih dan tertata … kalopun dibikin berantakan, bikin lah yang masuk akal … biar realistis dan enak mainnya." Tata kota mengikuti logika kota sungguhan: **hierarki jalan** jelas (jalan utama → jalan lingkungan → gang/setapak) yang tersambung wajar di persimpangan; blok & kavling teratur, rumah menghadap jalan dengan halaman/pagar; permukaan tidak saling memotong (setapak berhenti di tepi aspal); benda tidak saling menembus atau menumpuk (jendela vs pintu, prop vs dinding). Kesan "berantakan" hanya boleh yang punya alasan dunia nyata (kampung padat, gang sempit, warung menempel rumah, kabel listrik), bukan acak. Dipakai saat menata & menilai screenshot peta (P1B, P12). **Hiasan juga ikut aturan ini (P1B-17)**: tanaman hiasan otomatis (alang-alang, bunga, batu) tidak tumbuh di permukaan yang diinjak (setapak, tanah, batu, aspal, paving) dan memberi ruang bebas di sekitar benda (alang-alang ≥ 0,9 m dari kotak tabrakan bangku/tiang/pagar, jalan & jembatan), supaya tempat duduk dan jalan tidak terhalang; hiasan manual juga tidak boleh ditaruh di atas jembatan/lantai.

## 2. Daftar Area

### Area awal (v1)
| ID | Area | Fungsi utama | Isi penting |
|---|---|---|---|
| `lembang` | **Lembang** | Pertanian & peternakan | Kebun Warga (plot sewa), peternakan sapi perah, toko bibit, rumah Kang Asep (mentor) |
| `dago` | **Dago** | Hunian & kencan | Deretan kos & rumah pemain, kafe bukit (city light malam), Tahura (hutan, mancing sungai, serangga) |
| `buahbatu` | **Buahbatu** | Hunian & kuliner | Kompleks perumahan pemain, deretan jajanan & kafe Jl. Buahbatu, taman kompleks, warung, rumah Pak RT |
| `cihampelas` | **Cihampelas** | Belanja baju | Deretan toko jeans/outlet, jalan layang (skywalk) |
| `braga` | **Braga** | Pusat kota & kerja | Kafe tempat kerja barista, galeri, toko perhiasan (cincin), toko furnitur, bank |
| `gedung_sate` | **Gedung Sate & Gasibu** | Balai kota & festival | Lapangan festival, kantor kelurahan, Museum Geologi (donasi), pasar minggu Gasibu |
| `alun_alun` | **Alun-alun & Asia-Afrika** | Sosial & transport | Papan permintaan warga, halte angkot utama, Gedung Merdeka, jajanan malam |
| `pantai` | **Pantai** (selatan pulau) | Mancing laut & santai | **Rumah & toko pancing nelayan** (alat pancing, umpan, dll.; masukan user 2026-12-08), perahu & dermaga kecil, warung ikan bakar |

### Area lanjutan (dibuka lewat progres / Proyek Revitalisasi)
| ID | Area | Fungsi | Cara buka |
|---|---|---|---|
| `pasar_baru` | Pasar Baru | Penjahit, kain, bahan masak murah | Bab 2 cerita |
| `ciwidey` | Ciwidey · Kebun Teh · Kawah Putih | Kencan, petik stroberi, lamaran | Proyek "Ciwidey Asri" |
| `situ_patenggang` | Situ Patenggang | Mancing danau, perahu, legenda cinta | Proyek "Ciwidey Asri" |
| `tangkuban` | Tangkuban Perahu | Eksplorasi gua kawah (mineral, fosil) + **pemandian air hangat** di lerengnya (kolam berbatu beruap, berendam pulihkan stamina, berendam berdua) | Proyek "Kawah Lestari" |
| `udjo` | Saung Angklung Udjo | Minigame ritme angklung, festival musik | Proyek "Angklung Lestari" |
| `kampus` | Kawasan Kampus | Karier pendidikan, perpustakaan | Tahun 1 Gugur |
| `sekolah` | Sekolah (TK/SD) | Sekolah anak | Saat punya anak |
| `bulan_madu` | Pantai (one-off) | Bulan madu | Setelah menikah |

## 3. Peta Hubungan Area
```
                 [tangkuban]
                      │
 [ciwidey]──angkot──[lembang]───────[dago]──────[kampus]
     │                               │
[situ_patenggang]              [cihampelas]
                                     │
       [pasar_baru]──[alun_alun]──[braga]──[gedung_sate]
                          │                     │
                    (halte angkot pusat)   [buahbatu]
```

### Kawasan Hunian Pemain (ADR-043)
Saat membuat karakter, pemain memilih **asal kawasan** (mis. Buahbatu, Dago, Lembang) dan mendapat rumah awal di sana (`14` §1).
- Setiap kawasan hunian punya **kompleks rumah pemain**: deretan kavling rumah sungguhan yang terlihat semua orang dari luar, dengan jalan, taman, warung & tetangga NPC.
- Jumlah kavling per kawasan cukup untuk kapasitas server (±200 pemain, ADR-044) ditambah cadangan; kavling ladang terpisah di Lembang & pinggir kota.
- **Buahbatu**: kawasan hunian & kuliner (jajanan & kafe Jl. Buahbatu jadi lokasi kencan kuliner, alternatif Alun-alun), dikelola Pak RT & Bu RT.
- Tidak ada area milik pemain tertentu dan tidak ada tempat dari kisah orang sungguhan; detail bangunan mengikuti suasana umum kawasan Bandung (ADR-023 untuk nama tempat).
- Jalan kaki antar area yang bersebelahan.
- **Angkot** dari halte untuk fast travel berbayar (lihat `14-properti-kendaraan.md`).
- Kendaraan pribadi mempercepat gerak di jalan raya.

## 4. Interior
| Interior | Area |
|---|---|
| Rumah pemain (interior per pemilik, `14`) | Semua kawasan hunian |
| Rumah Kang Asep, kandang, toko bibit | Lembang |
| Kafe Braga, bank, toko furnitur, toko perhiasan, galeri | Braga |
| Toko baju (3 toko) | Cihampelas |
| Museum Geologi, kantor kelurahan | Gedung Sate |
| Rumah lebih besar → rumah impian | Pindah kavling atau bangun di tanah sendiri (lihat `14`) |
| Gua lantai 1–20 | Tangkuban |

## 5. Landmark yang Digambar Custom
Gedung Sate · Jalan Braga (fasad kolonial + lampu jalan) · Gedung Merdeka · Masjid Raya/alun-alun (taman rumput sintetis) · Kebun teh · Kawah Putih (air hijau toska) · Tangkuban Perahu · Skywalk Cihampelas · Saung Angklung Udjo.

Gaya: 2.5D low-poly + tekstur pixel, palet hangat, ikuti `42-aset-lisensi.md` (ADR-022).

### Aturan detail peta (permintaan user, 2026-11-24)
- **Peta luas dan detail**, bukan petak kosong. Setiap area punya **identitas visual sendiri** (palet, material jalan/atap, vegetasi, properti jalanan) sehingga pemain langsung tahu sedang di mana. Contoh: Lembang = kayu, kebun, kabut; Braga = fasad kolonial krem, lampu jalan kuning, trotoar batu; Buahbatu = rumah kompleks, warung, gerobak jajanan.
- **Setiap bangunan berbeda.** Tidak ada bangunan "copy-paste": bentuk, warna, atap, pintu/jendela, papan nama, dan detail depan (pot, sepeda, jemuran, kursi) divariasikan. Kalau memakai komponen modular, kombinasinya harus unik per bangunan.
- Detail kecil yang membuat hidup: tanda jalan, tiang listrik, pot bunga, gerobak, kucing liar, bayangan pohon.
- **Nama tempat (ADR-023)**: nama jalan, landmark, dan kafe/warung/toko lokal memakai **nama asli** (data OpenStreetMap + cek manual); merek besar/waralaba memakai **plesetan** (contoh: SPBU "Pertamani", minimarket "Alfamurah"/"Indomart-mart", kopi waralaba "Starbaks"). Bentuk bangunan bebas.
- Konsekuensi: kebutuhan art besar; dikerjakan bertahap per area (P1-02 prototipe, P12 & P15 final) dan bergantung pada keputusan gaya grafik (`42`).

> **Sejak P1B-10d semua area memakai format dunia vektor** (ADR-031/032): pemuat petak `.tmj`, skema Tiled, atlas petak `tilesets/ground.png`, objek `edge` dan generator `scripts/maps/` sudah dipensiunkan. Bagian di bawah mempertahankan daftar jenis objek, properti & model prop yang masih berlaku untuk sumber vektor.

## 6. Konvensi Peta (WAJIB)
Setiap area ditulis sebagai **sumber vektor** di `scripts/world/areas/<areaId>.ts` (`VectorBuilder`, `scripts/world/lib.ts`); kawasan pulau di `scripts/world/kawasan/<id>.ts`. `npm run world` memanggang semuanya ke `public/assets/world/<areaId>.json` (+ chunk untuk pulau) dan menulis daftar area `public/assets/maps/index.json` (`scripts/world/manifest.ts`). Grid 1 m hanya untuk logika (ladang, air, tabrakan); bentuk tanah halus dari heightfield.
- Validasi: `bakeVector` (skema zod `src/world/vector/schema.ts`) saat bake, lalu `tests/maps.test.ts` memeriksa **semua** area hasil bake (lihat "Aturan dunia" di bawah). Peta yang melanggar → tes gagal.
- Aturan dunia (dites, P1B-10d): `index.json` = semua area di `public/assets/world/`; tidak ada lagi `.tmj`/atlas petak/`scripts/maps`; setiap area terdaftar di `AREA_IDS`; setiap pintu menuju area terdaftar dan, kalau area tujuannya sudah ada, `targetSpawn` wajib ada; **setiap area (kecuali `sandbox`) terjangkau lewat pintu** dari titik mulai game (`TITLE_START`); setiap dataran & spawn terjangkau jalan kaki dari `start`.
- **Urutan cat permukaan (P1B-12)**: `paintAt` (`src/world/vector/bake.ts`) mengecat `patch` & `path` dalam dua kelompok: permukaan alami dulu (`GROUND.organic`: rumput, tanah, setapak, pasir, ladang, air), lalu permukaan keras (aspal, paving, batu, lantai kayu, dll.). Di dalam kelompok tetap urutan data. Jadi setapak tanah yang berawal di tengah jalan aspal atau melintasi paving **berhenti di tepinya**, tidak memotong; grid logika (`logicGrid`) ikut karena memakai `paintAt`.
- Layer `GroundDetail`, `Decor`, `Above` dari konsep 2D dihapus: hiasan & benda tinggi kini jadi **prop 3D** (objek `prop`), dan "di atas karakter" ditangani kedalaman 3D.
- Properti objek (`OBJECT_RULES`):

| `type` | Properti wajib |
|---|---|
| `spawn` | `id` (unik; minimal satu per peta) |
| `door` | `targetArea`, `targetSpawn` |
| `hill` | `height` (satuan tinggi; negatif = lembah), `flat` opsional (0–1, bagian puncak yang datar, bawaan 0,35). Objek elips/persegi = jangkauan bukit. **Kontur campuran (P1-12, ADR-026)**: lereng halus ditambahkan di atas undakan `Height` |
| `interact` | `action` (misal `shop:seed_shop`, `bed`, `shipping_bin`, `board`) |
| `npc_anchor` | `id` (titik referensi jadwal NPC) |
| `zone` | `name` (misal `fishing:river`, `music:cafe`) |
| `waterfall` | `dir` (`n`/`s`/`e`/`w`, arah aliran). **P1-13**: kotak di tepi tebing; wajib ada petak air di atas & di bawah, dan air di atas lebih tinggi (dites `tests/maps.test.ts`). Digambar tirai air bertekstur mengalir + bibir melengkung, buih menggelembung, riak & kabut di kaki air terjun (`WATERFALL`, `src/world/water/`) |
| `bridge` | `style` (`wood` desa / `concrete` kota). **P1-13b**: kotak di atas air; lantai otomatis setinggi tepian kedua ujung (`BRIDGE.deck`), pemain berjalan di lantai (di atas jembatan tidak dihitung ngarung/berenang). Jembatan vektor dibuat pemanggang dari jalan yang menyeberangi sungai (pagar = kotak tabrakan). Wajib melintasi air & kedua ujung di darat (dites). **Melengkung (P1B-05c1)**: jembatan kayu berbentuk busur, tinggi pijakan = lantai + `arch` × sin(π·t) sepanjang jembatan (`deckAt`), bawaan `BRIDGE.arch.wood`, beton datar; properti `arch` (angka) bisa mengganti; tinggi busur dibatasi `BRIDGE.maxSlope` × panjang / π supaya tetap bisa didaki. Papan, balok, pagar & tiang mengikuti busur |
| `road` | — (area yang bisa dilewati kendaraan). **P1-14**: kotak jalan digambar sebagai lapisan 3D: aspal bertekstur (abu hangat, butiran, retak, tambalan, noda oli; `TEX.asphalt` 4×4 petak), marka **garis tengah putus-putus** + **garis tepi**, dan **kanstin** belang hitam-putih di kedua sisi panjang (`ROAD` di `config/world.ts`, logika `src/world/road/logic.ts`). Opsional: `markings` (bawaan `true`), `curb` (bawaan `true`), `sidewalk` (lebar trotoar dalam petak). Jalan yang menyentuh tepi peta **diteruskan ke luar peta** sejauh `WORLD_SKIRT` bersama marka, kanstin & trotoarnya, jadi dunia tidak terasa buntu |
| `bus_stop` | `stopId` |
| `prop` | `model` ∈ `PROP_MODELS` (lihat tabel prop di bawah); opsional `rotation` (derajat) |

- Posisi objek titik = pusat prop/spawn, dalam meter.
- **Properti peta** (`settings` sumber vektor, opsional): `sky`, `fog` (warna hex), `fogNear`, `fogFar` untuk suasana area (mis. Lembang berkabut), `cameraDistance`, `interior` (bool), dan `relief` (skala gelombang alami tanah, bawaan 1; 0 = datar; interior selalu datar).
- **Interior**: peta seukuran ruangan; prop `room` (`w`, `d`, `wallColor`, `trim`) di tengah peta membangun dinding belakang & samping di luar tepi peta, plus **dinding depan rendah** (`INTERIOR.frontWall`) yang menyisakan celah pintu (`doorX` relatif tengah ruangan, `doorW`) supaya batas ruangan terbaca tanpa menutupi isi (P1-09b). **Pintu keluar** dibuat dengan helper `exit(cx, wallY, area, spawn, place?)` di `scripts/world/lib.ts` (`place` = nama tempat kartu transisi bila tujuannya kawasan di pulau): objek `door` + prop `exit_door` (kusen rendah, ambang, keset, lingkaran cahaya, panah kuning naik-turun). Sekat `partition` (`length`, `rotation`). Latar gelap, tanpa tanah lanjutan, kamera melihat seluruh ruangan (pusat peta, sedikit ke belakang). Lantai: `wood_floor`, `ceramic` (keramik), `carpet`.
- **Daftar area** `AREA_IDS` (`src/config/world.ts`): setiap file peta wajib terdaftar. Pintu boleh menuju area yang belum dibuat asalkan terdaftar; kalau petanya sudah ada, `targetSpawn` wajib ada di sana (dicek `tests/maps.test.ts`).

| Model prop | Properti opsional |
|---|---|
| `building` | `w`, `d`, `floors` (1–2), `wall` (`planks`/`plaster`/`brick`/`bamboo`), `wallColor` (plester), `roof` (`gable`/`hip`/`flat`; datar dapat toren), `roofColor`, `zinc` (atap seng), `trim`, `doorColor`, `doorX`, `windows`, `shutters`, `awning` (warna kanopi belang), `sign` (kunci i18n), `signColor`, `porch`, `bars` (teralis jendela), `ac` (unit AC di dinding samping). Otomatis: lisplang, talang + pipa turun (kecuali seng), bubungan atap perisai; rumah berdinding plester/bata tanpa kanopi toko dapat roster di atas pintu & jendela, kotak meteran PLN, dan kanopi beton di atas pintu (kalau tanpa teras) |
| `farmhouse` | — (rumah pertanian detail, layar judul & sandbox) |
| `tree`, `pine`, `bamboo`, `banana`, `rock` | `scale` (varian model & putaran dipilih deterministik dari posisi) |
| `bush` | `scale`, `flowers` (warna) |
| `fence` | `length`, `style` (`wood`/`bamboo`/`wall` tembok kompleks) |
| `strawberry_plot` | `cols`, `rows` |
| `stairs` | `w`, `d` (tapak di tanah bawah), `dir` (`n`/`s`/`e`/`w` arah naik), `rise` (jumlah tingkat); tinggi pijakan naik bertahap di atas tapaknya; model dipasang di dasar tanjakan + pondasi masuk tanah (P1B-07a3a). Undakan depan pintu & teras `building`/`farmhouse` juga pijakan (`stepsOf`, ukuran `DOOR_STEP`) |
| `pot` | `flower` (warna) |
| `food_cart` | `color`, `label` (kunci i18n) |
| `sign` | `text` (kunci i18n), `color` |
| `haystack`, `bench`, `street_lamp`, `power_pole` (tiang PLN custom) | — |
| `room`, `partition`, `exit_door` | lihat Interior |
| `wall_window` | `curtain` (warna gorden) |
| `wall_frame`, `bed`, `wardrobe`, `chair`, `sofa` | `color` |
| `rug` | `w`, `d`, `color` |
| `desk`, `tv`, `coffee_table`, `bookshelf`, `kitchen`, `fridge`, `dining_table`, `vanity` | — |

- **Tampilan ala PS1 (P1-04b)**: bayangan matahari (`SHADOW`, shadow map dasar yang tajam, mengikuti kamera), air = **cekungan** sedalam `WATER_DEPTH` dengan tepi menurun + **permukaan transparan beriak** (`WATER`, mesh `water`, riak bergerak pelan), tanah alami = rotasi tekstur acak per petak untuk tanah organik + variasi terang tipis (rumput 3D P1B-06a dihapus di P1B-07a4a, ADR-041). Semua angka di `config/world.ts`.
- **Aset 3D CC0 (P1-04c, ADR-025)**: `tree`, `pine`, `bush`, `rock`, `fence` (kayu/bambu), `pot`, `street_lamp` dan **perabot interior** (P1-04d, tabel `FURNITURE`: tiap perabot = bagian model Kenney Furniture Kit dengan ukuran tapak tetap, warna kain/kayu dari properti `color`) memakai model Kenney (`public/assets/models/`), dipramuat per peta (`PROP_ASSETS`), material Lambert berwarna alami + tekstur pixel proyek (`ASSET_LOOK`), ukuran diseragamkan. Tetap custom: tembok kompleks, tiang PLN, gerobak, papan nama, petak stroberi, jerami (sampai P3), dinding ruangan/sekat/jendela/bingkai foto, bangunan (P1-04e).
- **Tabrakan (P1-05)**: badan pemain kotak ±`PLAYER.radius` (`balance.ts`). Terhalang oleh: kotak layer `Collision` (generator: `building`, `item`, `solid`, `tree`, `fence` otomatis menambah kotak), petak air, tepi peta, dan **beda tinggi pijakan > `PLAYER.maxStep`** (tebing tidak bisa dipanjat/diturun; pakai prop `stairs`). Gerak dipecah langkah ≤0,1 supaya tidak menembus pagar tipis, dan meluncur sepanjang dinding saat diagonal. Spawn wajib di tempat bebas (dicek `tests/maps.test.ts`).
- **Transisi area (P1-09)**: pintu (`door`) dipakai dengan E, tepi peta (`edge`) dipensiunkan di P1B-10d karena kawasan luar menyatu di satu pulau. Layar memudar gelap (`TRAVEL.fadeMs`), peta tujuan dimuat, pemain muncul di `targetSpawn`, lalu layar terang lagi. **P1-09b**: selama gelap tampil kartu **"Menuju… <nama tempat>"** + titik loading (nama dari i18n `place.*`, wajib ada untuk setiap `AREA_IDS`), minimal `TRAVEL.holdMs` supaya terbaca; setelah sebuah area dimuat, peta tetangga (tujuan pintu yang sudah tersedia) **di-preload** di belakang layar (JSON, atlas, model prop) sehingga pindah area hampir instan. Area yang petanya belum ada di `public/assets/maps/index.json` (dibuat otomatis oleh `npm run world`) → pesan ramah "Tempat ini belum dibuka", pemain tetap di area. Logika murni `src/world/travel/logic.ts`.
- **Interaksi (P1-07)**: objek `door` & `interact` dalam jangkauan `INTERACTION.reach` dari tepi kotaknya bisa dipakai; kalau beberapa, yang terdekat & di depan pemain menang. Prompt "[E] …" melayang di atas objek (teks dari `INTERACT_PROMPTS` → i18n `prompt.*`: `bed` Tidur, `shipping_bin` Kirim, `board:*` Baca, `shop:*` Belanja, pintu Masuk/Keluar, lainnya Pakai). Tekan E mencatat interaksi; efeknya dikerjakan sistem masing-masing (pintu P1-09, tidur P2, kirim P3).
- **Air & nyebur (P1-05b)**: (area vektor sejak P1B-05a: dangkal/dalam ditentukan **kedalaman air sungguhan** di tengah petak, dalam = ≥ `WATER.deep` 0,35 m, jadi sungai lebar yang dangkal bisa diarungi dan alur sempit yang dalam menghalangi; aturan jarak tepi di bawah tetap untuk area tanpa heightfield, mis. fixture tes) petak air yang berjarak ≤ `PLAYER.shallowTiles` dari daratan = **dangkal** (bisa dimasuki, gerak × `PLAYER.wadeFactor`, badan turun ke dasar cekungan sehingga terendam sebagian); lebih jauh = **dalam** (menghalangi). Masuk air → cipratan + cincin riak; di air sambil bergerak → riak berkala; karakter tampak basah (warna menggelap) dan mengering pelan; setelah naik ke darat air menetes dari badan selama beberapa detik. Cipratan & tetesan berupa **tetes bulat** (ikosahedron halus, agak bening, ukuran acak per tetes) yang mengecil lalu hilang di akhir umurnya (`dropScale`, `WATER_FX.dropFade`), bukan kotak (P1B-05g). Angka visual di `WATER_FX`, logika murni `src/entities/player/wet.ts`.
- **Bebas masuk air: ngarung + berenang (P1B-06c, permintaan user)**: air **dalam tidak lagi menghalangi**; pemain bisa ke mana saja di kolam & sungai, sampai ke tengah. Dangkal = ngarung seperti di atas (gerak × `PLAYER.wadeFactor`); dalam (penentu dangkal/dalam sama seperti di atas, di luar jembatan) = **berenang** otomatis: bergerak → pose `swim` (badan dimiringkan `SWIM.pitch` di pinggul, pinggul `SWIM.lie` di bawah permukaan, kaki menjulur di air, kepala & bahu muncul), diam → `tread` (mengapung tegak sebatas bahu, `SWIM.tread`, tidak menembus dasar); gerak × `PLAYER.swimFactor`; tidak bisa melompat; riak & basah seperti ngarung; tanpa tenggelam atau hukuman. Pijakan di air dalam peta vektor diratakan ke `permukaan − WATER.deep` (`walkLevel`) sehingga dasar alur yang curam tidak menahan; air terjun & tebing tetap menahan karena beda tingginya melebihi langkah maksimum. Animasi renang sementara memakai klip jalan/diam model sekarang (final ikut karakter baru P1B-08). Logika murni `swimPose()`/`bodyHeight()` (`src/entities/player/logic.ts`).
- **Pemain tetap terlihat (P1-05)**: prop yang memotong garis kamera → dada/kepala pemain dipudarkan transparan (`OCCLUSION`, `src/world/occlusion.ts`), kembali pelan saat tidak menutupi; `room`, `rug`, `stairs`, `exit_door` tidak ikut.
- **Papan nama**: teks dari i18n (`sign.*`), **maksimal ±10 huruf** supaya terbaca di resolusi rendah (font Press Start 2P 8px, papan dimiringkan menghadap kamera). Nama panjang → papan berdiri (`sign`) yang lebih lebar.
- Peta prototipe yang ada: `sandbox` (40×30), pulau `bandung` (320×320, berisi kawasan **Lembang** sejak P1B-10c1 & **Buahbatu** sejak P1B-10c2), interior `kos_a` (7×6) & `rumah_pemain` (15×9: kamar, ruang tamu, dapur; "Rumahku").

## 7. Atmosfer per Area
| Area | Musik | Ambience | Ciri khas |
|---|---|---|---|
| Lembang | Akustik santai | Ayam, sapi, angin | Kabut pagi |
| Dago | Lo-fi | Burung, sungai Tahura | City light malam |
| Braga | Jazz kafe | Keramaian, langkah kaki | Lampu jalan kuning |
| Cihampelas | Pop ceria | Pengamen, motor | Ramai siang |
| Buahbatu | Akustik hangat | Kompleks rumah, anak main, tukang jualan lewat | Lampu teras sore, wangi jajanan malam |
| Gedung Sate | Orkestra ringan | Burung merpati | Festival |
| Alun-alun | Angklung modern | Anak-anak main | Jajanan malam |

## Air Antar-Ketinggian (P1-13)
- Permukaan air mengikuti tingkat petaknya (`waterSurface`): sungai bisa mengalir di dataran tinggi lalu jatuh lewat objek `waterfall` ke kolam di bawah. Pemain bisa mengarungi/berenang di sungai atas, tapi tidak bisa ikut jatuh atau berenang naik lewat air terjun.
- **Sungai tidak boleh buntu** (keputusan user): air setinggi tanah dasar yang menyentuh tepi peta diteruskan ke luar peta sebagai alur sungai (dasar & tepian dari medan pinggir peta, P1B-04b) sejauh `WORLD_SKIRT`, sampai hilang di kabut; sungai dari dataran tinggi di tepi peta tampil sebagai mata air (tanah di luarnya naik ke permukaan, bukan parit kosong). Nanti di dunia pulau, sungai antar-area menyambung & bermuara ke laut.
- **Pinggir peta menyatu (P1B-04b)**: di luar peta ada medan lanjutan `terrain-skirt` (`src/world/map/skirt.ts`) bermaterial tanah PBR yang sama dengan medan, grid tensor (`WORLD_EDGE.rings`: rapat 0,5 m di samping peta, makin jarang sampai `WORLD_SKIRT`) sehingga sambungannya tepat tanpa celah. Tinggi tepi peta diteruskan ke luar (dataran tinggi tetap tinggi, tanpa dinding ke langit), lapisan tanah tepi memudar ke rumput, gelombang alami muncul lagi menjauhi tepi, lalu naik jadi **perbukitan** (`WORLD_EDGE.hill`) yang hilang di kabut. Jalan, jembatan & alur sungai yang menyentuh tepi tetap rata keluar (perbukitan melandai di sekitarnya).
- Lembang punya **dua sungai**: sungai curug (ke barat) dan sungai di sisi jalan setapak utara yang memotong jalan utama di bawah **jembatan kayu**, masuk kolam selatan lalu keluar peta lewat sisi selatan. Sandbox: contoh **jembatan beton** di atas kolam.
- Lembang: **curug dua tingkat** (dataran 2 → 1 → kolam di samping Toko Bibit), sungainya mengalir ke barat keluar peta; zona `fishing:curug`.
- **Arah arus (P1B-03c)**: dihitung otomatis dari bentuk air (`flowField`): hulu = petak air tertinggi (atau, kalau datar, petak pertama dari kiri atas), muara = tepi peta terendah yang paling jauh dari hulu. Sungai Lembang mengalir utara → selatan, sungai curug ke barat; kolam tanpa muara tetap tenang. Pengecualian arah per peta belum dibutuhkan (sungai vektor P1B-05 akan membawa arah sendiri).
- **Padang rumput (P1B-06a → P1B-07a4a, ADR-041)**: padang rumput **cukup tekstur tanah rumput**. Rumput 3D P1B-06a dihapus atas keputusan user ("malah kayak spam"). Agar tidak tampak berulang dari jauh, shader tanah mencampur lapisan alami (`GROUND.organic`) dengan salinan dirinya yang diputar & diskalakan (`GROUND.macro.detail`) dan memberi variasi warna skala besar (`GROUND.macro`). Helper `src/world/nature/grass.ts` (bobot lapisan, area bebas, lereng, angin & menyibak `grassSway`, kerapatan + LOD jarak) tetap dipakai bunga, batu, alang-alang & teratai. Kerapatan tampil hiasan = `TierProfile.grass` × LOD jarak `GRASS.lod`. Anggaran ≤ 400 rb segitiga di Seimbang tetap diuji E2E.
- **Riak & cipratan realistis (P1B-07d3)**: riak langkah/renang tidak lagi cincin putih datar; `WaterFx.ripple(x, z)` mengirim ≤ `WATER_FX.ripples.max` sumber riak (posisi, umur, kekuatan memudar) ke shader air (`setWaterRipples`), yang menambah **gelombang melingkar pada normal permukaan** (muka gelombang menjalar `speed`, lebar `width`, jumlah lingkar `waves`, kuat `strength`), sehingga cahaya, pantulan langit & pantulan sekitar ikut beriak. Cipratan = butir air lebih kecil (`dropRadius` 0,045), lebih banyak, lebih bening & hampir tanpa pendar (`dropOpacity`, `dropGlow`).
- **Pantulan & pembiasan sekitar (P1B-07d2, ADR-039)**: mesh air berada di layer sendiri (`WATER.view.layer`; kamera dunia & cahaya matahari/langit ikut layer itu). Saat efek menyala, `PostPipeline` merender scene **tanpa air** lebih dulu, lalu `WaterPass` menyalin gambar itu dan menggambar air di atasnya dengan akses ke **gambar & kedalaman scene**: air di belakang benda dibuang (uji kedalaman manual), **pembiasan** = dasar & benda di bawah air digeser normal riak (`WATER.view.refract`, makin dalam makin kuat; titik yang menabrak benda di depan air tidak digeser), dan di tingkat **Tinggi** ada **pantulan ruang layar** (sinar pantul dimarch ≤ `ssr.steps` langkah di ruang pandang, kena benda → warna benda menggantikan pantulan langit, memudar di tepi layar). Mode per tingkat di `GRAPHICS.tiers.*.fx.water`: Rendah `sky` (pantulan langit saja, tanpa pass tambahan), Seimbang `refract`, Tinggi `mirror`. Efek mati (termasuk build tes) = jalur 07d1. Draw call air dihitung masuk `renderStats`; bayangan tidak dirender ulang di pass air.
- **Air realistis (P1B-07d1, ADR-039)**: warna air kini alami (`look.shallow` hijau keruh bening → `look.deep` toska gelap), dangkal jauh lebih bening (`look.clear` 0,22) sehingga dasar terlihat. **Fresnel** (Schlick, `look.fresnel`): dilihat tegak dari atas air tembus pandang, di sudut landai makin buram & memantul. **Pantulan langit** diambil dari peta lingkungan langit per jam (`getIBLRadiance`, normal riak ikut memengaruhi), ditambahkan tanpa ikut diredupkan transparansi (`look.reflect`: minimum, kekasaran, kekuatan); tanpa peta lingkungan memakai warna langit. Buih kartun dikurangi (`foam.amount`, `look.shore.amount`), kilau titik diredam, roughness 0,06 untuk kilau matahari asli. Pantulan benda sekitar & pembiasan = P1B-07d2; riak & cipratan = P1B-07d3.
- **Permukaan air ala ACNH (P1B-05b)**: mesh air dipecah `WATER.look.subdiv`² sel per petak (0,5 m, sama dengan heightfield), termasuk alur muara di luar peta (dipecah juga melintang alur), sehingga garis air mengikuti lengkung tanah, bukan kotak. Tiap titik membawa **kedalaman** (`aDepth` = permukaan − tanah) dan **arus yang dihaluskan bilinear** antar petak (`smoothFlow`, tanpa sambungan kotak). Shader (`src/render/water.ts`): warna **toska di dangkal → biru di dalam** (`look.shallow`/`deep`, penuh di `look.range`), air dangkal lebih bening (`look.clear`) sehingga dasar kerikil/pasir terlihat; **buih tepi** = bibir putih di garis air + pita buih yang bergerak pelan ke darat (`look.shore`: lebar, jumlah pita, kecepatan, noise); **kilau** = titik kecil berkelip acak, lebih terang di puncak riak dan meredup malam hari (`look.sparkle`). Pantulan langit & riak/normal map dari P1B-03c tetap.

## Kontur Tanah (P1-12, ADR-026)
- **Campuran**: undakan/tebing (`Height`) + bukit & lembah landai (objek `hill`). Tinggi lereng dihitung per **sudut petak** (`hillGrid`, cache per area) lalu diinterpolasi persis mengikuti 2 segitiga mesh (`elevation`), jadi kolisi, tinggi pemain, prop, rumput, & overlay debug ikut lereng tanpa celah.
- Tampilan: petak di lereng dibelah 2 segitiga dengan normal sendiri (facet ala PS1), puncak lebih terang (`TERRAIN_LOOK.hillTint`), lereng lebih gelap sesuai kemiringan (`slopeShade`). Dinding tebing ikut terangkat bila tebing berada di lereng.
- **Aturan peta (dites `tests/maps.test.ts`)**: petak ladang datar, air & tepi peta tanpa lereng, tapak bangunan/benda besar (≥1,5 petak) datar, beda tinggi antar sudut ≤ `HILL.maxGrade` (0,9) supaya lereng tetap bisa didaki. Lereng yang lebih curam dari batas langkah pemain otomatis tidak bisa didaki.
- **Heightfield halus (P1B-04a, ADR-031)**: tinggi tanah tidak lagi berundak per petak. `heightfieldOf(area)` (`src/world/map/logic.ts` + logika murni `height.ts`) memanggang **heightfield sel 0,5 m** dari peta: tingkat petak (sisi atas dataran utuh sampai tepi petak, lerengnya turun ke petak bawah dalam 0,5 m → curam = tebing batu), bukit (rumus kontinu), tangga (ramp), lalu **gelombang alami** dua skala (`TERRAIN_SHAPE.relief`: besar ±0,32 m per ±12 m, kecil ±0,07 m per ±2,6 m) yang meredam sampai nol dalam `falloff` 2 m dari petak landai: ladang, jalan/trotoar/batu/lantai, air, serta jalan, jembatan, pintu, spawn, tangga & semua kotak tabrakan (bangunan, pagar, pohon) + margin 0,6 m. `elevation`/`standHeight` membaca heightfield (interpolasi dua segitiga = sama persis dengan mesh); `walkLevel` di petak air tetap setinggi daratan petaknya supaya masuk air tetap mulus. Batas langkah `PLAYER.maxStep` tetap menentukan bisa/tidaknya lewat; **menanjak melambat** (`climbFactor`, `PLAYER.climbSlow`, kecuali di atas jembatan). Mesh tanah = 2×2 sub-petak per petak dengan normal halus; sub-petak dengan kemiringan > `TERRAIN_SHAPE.rockGrade` bertekstur batu. **Tebing batu alami (P1B-04b)**: sub-petak curam dipecah `TERRAIN_SHAPE.rock.subdiv`² dan titik di dalamnya digeser mendatar tak beraturan (`rockPoint`, noise ±`rock.amp`) tanpa retak (titik di tepi peta & tepi yang bersebelahan dengan sub-petak landai tidak digeser); bobot batu per vertex memudar ke lapisan tanah di sekitarnya (rumput menjuntai di bibir tebing); shader tanah memproyeksikan tekstur batu **triplanar** sehingga garis lapisan batu mendatar di dinding tebing. **Tepi air**: vertex dekat permukaan air digelapkan (pasir basah) dan dasar air makin gelap makin dalam (`TERRAIN_SHAPE.shore`). **Anggaran**: medan + skirt ≤ `TERRAIN_SHAPE.budget.triangles` segitiga & 2 mesh per area (diuji unit untuk semua peta & E2E).

## Format Dunia Vektor (P1B-04c1, ADR-031)
Pengganti `.tmj` untuk dunia luar (sandbox dipindah di P1B-04c2, Buahbatu/Lembang di P1B-10). Sumber ditulis sebagai data TypeScript (`scripts/world/`, P1B-04c2) dan divalidasi skema zod `vectorAreaSchema` (`src/world/vector/schema.ts`). Satuan meter, sumbu `x` ke timur & `z`/`y` ke selatan (sama dengan petak lama).

| Bentuk (`shapes[].kind`) | Isi | Hasil |
|---|---|---|
| `plateau` | poligon + `height` (tingkat, boleh pecahan mis. 0,7) + `edge` `cliff`/`slope` (+ `width`) + `edges` opsional | puncak rata sampai tepi poligon; di luar tepi turun ke tingkat di bawahnya: tebing 0,5 m (`WORLD_VECTOR.edge.cliff`, jadi batu otomatis) atau lereng rumput halus 3 m. **Tepi campuran** (P1B-04d1): `edges: [{ edge, points }]` mengganti jenis tepi di dalam poligon wilayah itu (mis. lereng rumput di utara, tebing batu di timur), peralihannya halus selebar `WORLD_VECTOR.edgeBlend`. Dataran bertingkat memakai tinggi absolut. |
| `hill` | pusat `x`,`z`, jari-jari `rx`,`rz`, `height` (negatif = lembah), `flat` | sama dengan bukit lama (`hillShape`) |
| `pond` | poligon garis air + `shore` (material, bawaan pasir), `shoreWidth`, `depth` | tepian landai ke garis air lalu dasar sedalam `depth`; petak yang titik tengahnya di dalam poligon = air |
| `river` | garis titik `[x, z, lebar?, dalam?]` urut **hulu → hilir** + `width`/`depth` bawaan (`WORLD_VECTOR.river`), `shore`, `shoreWidth` | **sungai berkelok** (P1B-05a): garis dihaluskan Catmull-Rom (sampel `river.sample`), lebar & kedalaman berubah halus antar titik; alur bertepian landai (lereng dalam = min(`pond.slope`, setengah lebar × `river.bank`) supaya tengah sungai sempit tetap sedalam `depth`), tepian pasir tipis `river.shore`; petak yang titik tengahnya di dalam alur = air. **Tidak boleh buntu**: titik terakhir (muara) wajib di tepi peta, di dalam kolam/danau, atau di dalam sungai lain (ditolak pemanggang) |
| `coast` | poligon **garis pantai** (daratan) + `beach`, `shelf`, `depth` opsional (bawaan `WORLD_VECTOR.coast`) | di luar poligon jadi **laut**: dasar melandai sejauh `shelf` sampai sedalam `depth`, tepi daratan selebar `beach` dicat pasir; sungai boleh bermuara ke laut (P1B-09a) |
| `path` | garis + `width` + `material` | jalan/setapak bertepi lembut |
| `patch` | poligon + `material` | tambalan material (teras batu, pasir, dsb.) |
| `field` | kotak `x,y,w,h` (petak bulat) | ladang `tilled` & bisa ditanami |
| `flowers` | `density` 0–1 (+ poligon opsional) | bunga tersebar alami (noise deterministik) |

Selain bentuk: `base` (material dasar, bawaan rumput), `settings` (sama seperti properti peta lama, termasuk `relief`), `collisions` (kotak), `objects` (jenis & properti wajib sama dengan `OBJECT_RULES`; `id` otomatis kalau kosong; bukit ditulis sebagai bentuk, bukan objek).

**Pemanggang** (`bakeVector`, `src/world/vector/bake.ts`, logika murni) menghasilkan `BakedArea` (skema `bakedAreaSchema`):
- **heightfield 0,5 m** lewat `bakeHeights` yang sama (gelombang alami tetap, dilandaikan di ladang, jalan aspal/paving/batu, air, tapak tabrakan & objek datar), plus tangga (ramp);
- **splat** per titik 0,5 m: dua lapisan teratas + bobot (3 byte), jadi tepi material mengikuti bentuk vektor, bukan petak;
- **grid logika 1 m**: jenis tanah (lapisan dominan di tengah petak, air dari kolam & sungai), tingkat dataran, bisa ditanami;
- **arus per petak** (`grid.flow`, 2 × Int8 per petak, skala `river.flowScale`): petak sungai mengalir searah garis sungai (hulu → hilir) secepat `WATER.flow.speed`, jadi arus ikut kelokan; arus memudar `river.fade` petak ke dalam kolam/danau yang dimasukinya, sisa kolam tenang. Runtime (`flowField`) memakai arus ini untuk area vektor;
- dipotong per **chunk 64 m** (`WORLD_VECTOR.chunk`), data biner di-base64 di JSON.

`loadBaked`/`readBaked` (`src/world/vector/load.ts`, terpisah dari pemanggang supaya bundle game ringan) memvalidasi & merakit lagi heightfield, splat & `AreaData` (API gameplay lama tetap jalan). Tes: `src/world/vector/{geometry,bake}.test.ts`.

**Bisa/tidak dilewati (P1B-04d1)**: lereng landai (≤ ±0,9) bisa didaki; **undakan rendah** (tebing ≤ `PLAYER.ledge` 0,85 m, dipakai 0,7 m) hanya bisa dinaiki/dituruni **sambil melompat**; **tebing ≥ 1 m** tidak bisa dipanjat maupun dilompati (naik atau turun) dan jadi pembatas alami, dipakai hanya di spot tertentu. Pemanggang menulis **pita tebing** `grid.ledges` (per sel heightfield 0,5 m, tinggi tebing ×20) dari bentuknya langsung, karena heightfield 0,5 m membuat undakan di tikungan tampak seperti lereng; pita dikosongkan di sekitar tangga (`WORLD_VECTOR.ledge`). `bodyBlocked(..., lift)` menerima tinggi lompatan saat itu. **Setiap dataran wajib punya akses** (lereng, tangga, jalan, jembatan, atau undakan rendah): `tests/maps.test.ts` menelusuri semua area dari spawn `start` (kisi 0,25 m, `src/world/map/reach.ts`, aturan tabrakan & lompatan yang sama) dan gagal kalau ada kantong ≥ 0,5 m² atau spawn yang tak terjangkau.

**Jembatan otomatis (P1B-05c1)**: pemanggang memasang `bridge` sendiri di setiap ruas `path` yang memotong `river`: sepanjang bagian basah + `BRIDGE.landing` di kedua ujung, selebar jalan (min. `BRIDGE.minWidth`), gaya beton untuk aspal/paving/batu dan kayu (melengkung) untuk jalan tanah; properti `auto: true`. Jembatan manual (`m.bridge`) yang sudah menutupi persilangan tidak digandakan.

**Jembatan presisi ikut jalan (P1B-24)**: jembatan berorientasi bebas (`angle`, `length`, `width` di properti; x/y/w/h hanya kotak pembungkus untuk streaming). Jembatan otomatis searah persis ruas jalan yang dipotongnya (bukan lagi dibulatkan ke sumbu X/Z). Pagar (`rails: true`) dihitung di koordinat lokal jembatan (`railBlocked`), bukan kotak tabrakan sumbu. Supaya pemain keyboard/joystick tidak tersangkut pagar miring, `bridgeGuide` membelokkan gerak ke arah sumbu jembatan bila arah input masih dalam kerucut `BRIDGE.guide.cone` dan pemain berada dalam jarak `BRIDGE.guide.reach` dari ujung jembatan. Uji permanen `tests/bridges.test.ts`: setiap jembatan (manual & otomatis) di semua area wajib punya jalan di kedua ujungnya dan menyimpang ≤2° dari jalan itu.

**Curug otomatis (P1B-05c2)**: pemanggang menelusuri garis tiap `river`; di titik petak air turun tingkat (petak hulu lebih tinggi dari petak hilir), ia memasang objek `waterfall` (`dir` = arah aliran mata angin, lebar = lebar sungai di titik itu, garis jatuh di batas petak) yang digambar sistem curug lama (tirai, buih, kabut). Turunan **wajib lewat tebing** (`cliffness` ≥ 0,5 dari dataran dalam `WORLD_VECTOR.fall.near`); sungai yang turun tingkat lewat lereng ditolak karena permukaannya akan melayang/tenggelam. Petak tepian air hanya memakai permukaan air **dari tingkat yang sama**, jadi air dataran atas tidak menjalar melayang di atas tanah rendah di kaki tebing. Sandbox: dataran 1 m di tepi timur (sisi barat & sisi tepi peta tebing, sisi utara lereng untuk naik), sungai hulu jatuh jadi curug kecil.

**Grid saat memegang sesuatu (P1B-04d2)**: grid logika 1 m tidak terlihat sehari-hari. Overlay halus (`src/render/gridOverlay.ts`, satu mesh 8×8 m mengikuti heightfield, garis anti-alias di shader, memudar sejauh `GRID_OVERLAY.radius` dari pemain, ikut lengkung dunia) hanya muncul saat pemain memegang **alat**, **benih**, atau di **mode dekor** (`HeldKind`, `src/world/grid/logic.ts`). Petak sasaran = petak di depan arah hadap (`targetTile`, jangkauan `GRID_OVERLAY.reach`), disorot hijau kalau bisa dipakai, merah kalau tidak (`usable`: alat = tanah bebas; benih = petak ladang; dekor = tanah bebas & datar). Grid tidak digambar di atas air, jembatan, atau pita tebing. Sekarang bisa dicoba lewat tombol **Mode Dekor (G)**; memegang alat & benih disambungkan di P3-03/P3-04.

**Alur (P1B-04c2)**: sumber area ditulis di `scripts/world/areas/<id>.ts` memakai `VectorBuilder` (`scripts/world/lib.ts`: `shape`, `object`, `prop`, `decor`, `block`, `bridge`, `tree`, `fence`, plus bentuk bantu `ellipse` & `roundedRect`). `npm run world` memanggang semua area (lewat Vite) ke `public/assets/world/<id>.json` lalu memperbarui `public/assets/maps/index.json` (`areas` = semua area, `vector` = area berformat vektor). Game memuat area vektor dari `world/<id>.json` (`readBaked`); heightfield & splat hasil panggang dipakai langsung (`AreaData.field`/`splat`): mesh tanah membaca splat per titik, bidang air kolam diperluas 1 petak di sekelilingnya (tanah di atas permukaan menutupinya) supaya garis air mengikuti lengkung kolam, dan petak di sekeliling kolam dilandaikan saat dipanggang. Tepi material dilembutkan `WORLD_VECTOR.soft` (lebih lebar dari sel 0,5 m supaya tidak bergerigi); ladang tidak dicat lewat splat lagi (P1B-04e): petak `farmable` digambar sebagai **bedengan** terpisah (`buildBeds`, `src/world/map/bed.ts`, mesh `field-beds` dengan material tanah & lapisan `tilled`) yang naik `FIELD_BED.raise` dengan tepi miring `bevel`, jadi tepinya tegas tepat di garis petak tanpa luntur atau lempengan di luar ladang; overlay grid ikut naik (`bedTop`). Objek `decor` (`m.decor('flower' | 'rock' | 'reed' | 'lily', x, y, { color, scale, bloom })`) meletakkan bunga/batu/alang-alang/teratai hiasan manual di samping sebaran otomatis (P1B-06b1, P1B-06b2); jenis lain ditolak saat dipanggang. **Sandbox** (P1B-04c2), **interior** `kos_a` & `rumah_pemain` (P1B-10a), serta **Lembang & Buahbatu** (P1B-10b) sudah pindah ke format ini (`.tmj`-nya dihapus; tidak ada lagi area berformat petak); keduanya menjadi kawasan di pulau `bandung` pada P1B-10c.

**Kawasan di pulau (P1B-10c1)**: isi sebuah kawasan ditulis sebagai sumber vektor biasa di `scripts/world/kawasan/<id>.ts` (koordinat lokal, tidak dipanggang sendiri) lalu disalin ke pulau dengan `m.include(sumber, ox, oz, lift)` di `scripts/world/areas/bandung.ts`: semua bentuk, objek & tabrakan digeser `(ox, oz)`, tinggi dataran ditambah `lift`, sebaran bunga global kawasan dibuang (pulau punya sendiri). Asal & `lift` tiap kawasan ada di `KAWASAN` (`src/config/world.ts`) dan dipakai juga oleh E2E (`lembang(x, y)`, `spot(area, x, y)` di `e2e/fixtures.ts`). **Lembang**: asal (140, 72), `lift` 2 (di atas dataran tinggi pulau); tebing undakannya hanya di dalam kotak kawasan (`edges`), di luar itu jadi lereng 4 m yang menyatu ke pulau & bukit Tangkuban; sungai lembah menjadi hulu sungai besar pulau (curug ke-3 di tebing selatan dataran tinggi), anak sungai curug bermuara ke danau kecil di barat kawasan, dan kedua sungai yang dulu bermula di tepi peta kini bermula dari mata air (kolam kecil); spawn `lembang` (dulu `start`) jadi titik masuk kawasan; jalur kamera judul ikut digeser ke pulau.

**Buahbatu (P1B-10c2)**: asal (206, 196), `lift` 0, di dataran rendah tenggara pulau; jalan aspal pulau dari Braga bersambung ke ujung barat Jl. Buahbatu (tepi peta ke Gedung Sate dihapus). Spawn `buahbatu` (dulu `start`) jadi titik awal permainan baru (`TITLE_START`). Pintu keluar interior boleh membawa `targetPlace` (nama kawasan untuk kartu perjalanan), mis. keluar dari Rumahku menampilkan "Buahbatu", bukan "Pulau Bandung".

**Isi pulau (P1B-10c3)**: lahan di antara kawasan diisi otomatis tapi tetap (seed tetap) oleh `scripts/world/scatter.ts` di `bandung.ts`: `Keepout` menjaga jarak dari pantai, sungai, kolam, jalan, papan tempat, ladang, kawasan & rumah; isinya hutan pinus di lereng Tangkuban, rumpun pohon campuran, bambu di tepi sungai, **kebun teh** (prop `tea_row`, satu baris gumpalan daun ringan) di dataran tinggi & lereng Ciwidey, kampung kecil (rumah acak dari palet) di 8 lahan datar, sawah, padang bunga, semak & batu. Semak, batu & baris teh digabung per sel 32 m (`STATIC_CELL`), bukan per chunk 64 m, supaya ikut dipangkas frustum (anggaran ≤ 400 rb segitiga). Mata air di hulu sungai barat. Jalur kamera judul: kebun Lembang → curug → menyusuri sungai → pantai → Buahbatu → Dago → kembali ke Lembang. Permainan baru mulai di spawn `buahbatu` (`TITLE_START`). Bentuk akhir kota Dago/Braga/Cihampelas tetap di P12-01. Lembang: undakan lama jadi `plateau` bertebing (sisi yang dataran atasnya di barat/utara memakai tepi x,5 supaya titik tepi peta jatuh di bagian datar; tepi bawah dataran barat melengkung ke y 8,5 di curug), aliran curug & sungai jadi `river` (air terjun otomatis), kolam curug & kolam sungai jadi `pond` (air tenang). Buahbatu: jalan, trotoar & gang jadi `patch` bertepi 0,25 m, taman jadi `flowers` + `path`, kolam taman jadi `pond` lengkung dengan pita pasir tipis supaya air penuh sampai bibir. Interior memakai pembantu `floor(material)` (lantai dasar), `patchRect(material, x, y, w, h, soft?)` (`soft` per patch, bawaan `WORLD_VECTOR.soft`), `exit`, `building`, `item`, `solid`; area `interior` merender lantai **bertepi tegas**: tiap sel 0,5 m memakai satu lantai dominan (`splatBlend(..., hard)`), jadi sambungan kayu–keramik jatuh tepat di garis sel tanpa luntur. `tests/maps.test.ts` memeriksa area `.tmj` maupun vektor.

**Pulau & file per chunk (P1B-09a, ADR-032)**: dunia luar disatukan jadi pulau `bandung` (`scripts/world/areas/bandung.ts`, 320 × 320 m = 5 × 5 chunk, jarak Bandung **dipadatkan**). Tata letak kasar (peta final per desa tetap P12): **Tangkuban Parahu** (bukit tinggi di utara), **Lembang** (dataran tinggi +2 m berladang, tepi lereng landai), **Dago** (lereng timur), **Braga** (alun-alun paving di tengah, titik `start`), **Cihampelas** (barat), **Buahbatu** (tenggara), **Ciwidey** (bukit & danau di barat daya), **Pantai** (selatan). Sungai besar mulai di Lembang, jatuh lewat curug di tepi dataran, lalu berkelok ke selatan sampai laut; anak sungai Ciwidey bergabung di tengah. Jalan aspal Lembang–Dago–Braga–Buahbatu & Braga–Cihampelas, setapak ke Ciwidey & Pantai; jembatan dipasang otomatis. Area yang `settings.stream = true` dipanggang `npm run world` jadi **indeks** `world/<id>.json` (`version: 2`, tanpa grid & data tinggi; skema `streamIndexSchema`) + **satu file per chunk** `world/<id>/<cx>-<cz>.json` (skema `streamChunkSchema`: tinggi & splat chunk itu + potongan grid logika: jenis tanah, tingkat, ladang, arus per petak 1 m, pita tebing per sel 0,5 m). `splitBaked`/`joinBaked`/`pasteChunk` (`src/world/vector/stream.ts`) membelah & menyambung tanpa mengubah isi; chunk yang belum dimuat diisi nilai bawaan. File chunk tidak masuk unduhan inti layar "Mengunduh aset game" melainkan diunduh di latar (`DOWNLOAD.later`). Anggaran segitiga medan per area tidak berlaku untuk area streaming; gantinya ≤ 40 rb segitiga medan **per chunk**. LOD jauh & batas laut menyusul di P1B-09c.

**Streaming chunk (P1B-09b)**: `openStream` (`load.ts`) membaca indeks jadi area dengan grid bawaan. `applyChunk` menulis tinggi, splat & potongan grid satu chunk langsung ke data area, lalu menghapus cache tepi air. Aturannya ada di `STREAM` (`src/config/world.ts`):

- **cincin mesh** radius 1 (3×3 chunk);
- **cincin data** radius 2, ditambah cincin di sekitar titik **pramuat** 24 m ke arah gerak;
- mesh disimpan paling banyak **12** (LRU, `evict`);
- dibangun **1 chunk per frame**.

Logika murni ada di `src/world/stream/logic.ts` (`wanted`, `ring`, `evict`). `ChunkStreamer` (`streamer.ts`) mengatur unduhan, pembangunan, dan pembuangan. Mesh chunk baru dibangun kalau data **8 tetangganya** sudah ada, karena tinggi tepi, garis pantai & sebaran hiasan membaca petak tetangga; hasilnya tepi tanpa celah. `buildChunk` (`src/world/build.ts`) memanggil pembangun medan, air, bedengan & hiasan dengan **wilayah** chunk. Sebaran hiasan ditentukan per sel, jadi hasil per wilayah persis potongan hasil penuh. Jalan, jembatan & prop dimiliki chunk tempat titik tengahnya berada. Saat masuk area, `prime` menunggu data di sekitar titik muncul lalu membangun cincin pertama; selebihnya tanpa layar loading. Hook tes `stream()` melaporkan jumlah mesh, data, unduhan tertunda, dibangun & dibuang.

**Laut sebagai batas pulau (P1B-09c1)**: pemanggang menulis grid `sea`. Isinya jarak petak laut dari garis pantai `coast` dalam meter (0 = darat, kolam, atau sungai di darat), dan ikut dibelah per chunk. Area yang punya `coast` diberi `settings.sea = true`.

- **Batas renang**: petak laut yang lebih jauh dari `WORLD_VECTOR.coast.limit` (10 m) tidak bisa dimasuki (`beyondSea`, `bodyBlocked`). Saat pemain mendorong ke sana, muncul pesan "Ombaknya makin gede, balik ke pantai yuk!" sekali; pesan aktif lagi setelah pemain mundur `rearm` m. Di darat tidak ada tembok, dan tes peta memastikan batas laut selalu tercapai sebelum tepi peta.
- **Tampilan laut**:
  - teratai tidak tumbuh di petak laut, dan alang-alang tidak tumbuh dalam `REEDS.search` dari laut (pantai pasir bersih);
  - air laut diberi atribut `aSea`, jadi garis buih **ombak pantai** bergulir ke darat (`WATER.look.sea`);
  - air sedalam `abyss` 1,6–2,5 m ke atas jadi pekat penuh;
  - arus sungai memudar dalam `coast.mouth` m setelah masuk laut;
  - pola air mengalir & air diam kini berbaur menurut kecepatan arus (`WATER.flow.blend`), tidak lagi berganti mendadak.
- **Tanpa LOD jauh (P1B-09c2, ADR-042)**: kamera game tidak pernah melihat melewati cincin 3×3. Ini dijaga `viewReach()`, `STREAM.drop` & tesnya. Anggaran `RENDER_BUDGET` (≤ 200 draw call, ≤ 400 rb segitiga) diuji di tiap tingkat kualitas.
- **Cakrawala**: area berlaut tidak memakai rok tanah. Gantinya bidang air dalam (`buildHorizon`, `horizonMesh`) mengelilingi peta sejauh `horizon` m, berlubang tepat seukuran peta, lalu memudar ke kabut.
