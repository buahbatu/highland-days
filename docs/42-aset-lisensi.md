# 42 · Aset, Art Direction & Lisensi

## 1. Art Direction
- **Gaya (ADR-039, mengganti gaya ACNH ADR-030)**: **realistis PBR**: material & tumbuhan tampak nyata (tekstur foto/scan: albedo, normal, ORM), cahaya HDRI & air natural, tanpa shading toon/rim light/tilt-shift, dunia datar (lengkung opsional); karakter **karikatur semi-realistis bertubuh lengkap**. Ringan di HP lewat glTF + meshopt + tekstur KTX2, LOD 3 tingkat, instancing, dan anggaran per tingkat kualitas (tabel ADR-039). Bukan pixel kasar, bukan kotak ala Minecraft. *(Aset bergaya bulat/ACNH & PS1 yang masih ada diganti bertahap: P1B-06f/06g/07/07d/08.)*
- **Konsistensi > kemewahan**: semua aset harus terlihat dari "dunia yang sama". Jangan campur aset 16px dan 32px.
- **Palet utama**: hijau daun Lembang, krem kolonial Braga, merah stroberi, biru langit Bandung, oranye senja.
- Landmark & bangunan Bandung dibentuk **custom** (model low-poly modular + tekstur), setiap bangunan berbeda (`10` §5).

## 2. Sumber Aset Gratis
| Kebutuhan | Sumber | Lisensi umum |
|---|---|---|
| Karakter 3D bertulang + animasi | **Kenney Mini Characters** (sementara); target P1B-08 karakter **karikatur semi-realistis bertubuh lengkap** (gaya dipilih user dari render pembanding; model & animasi CC0/buatan sendiri, Mixamo dihindari) | CC0 |
| HDRI, tekstur PBR, model realistis | **Poly Haven** (HDRI, tekstur, model) & **ambientCG** (tekstur) — sumber utama ADR-039 | CC0 |
| Bangunan, prop, alam 3D | **Target P1B-07: aset realistis PBR** (Poly Haven/ambientCG + model khas Bandung buatan sendiri bertekstur CC0, LOD 3 tingkat). Saat ini paket 3D Kenney: **Nature Kit** (alam, dipakai), **City Kit Roads** (lampu jalan, dipakai), **Furniture Kit** (perabot interior, dipakai), City Kit Suburban/Commercial sudah dicoba untuk bangunan tetapi **tidak dipakai** (keputusan user, ADR-025: bangunan tetap rakitan kode); alternatif Quaternius, KayKit | CC0 |
| Landmark Bandung | Dirakit custom dari potongan aset / AI text-to-3D lalu dirapikan | Milik proyek (cek ketentuan tool AI) |
| Ikon item | OpenGameArt, aset LPC item | Beragam |
| UI pixel | Kenney (pixel UI), OpenGameArt | CC0 |
| Audio | Freesound (filter CC0), OpenGameArt, Kenney | CC0 / CC-BY |
| Font | Google Fonts (pixel) | OFL |

## 3. Kewajiban Lisensi
| Lisensi | Kewajiban |
|---|---|
| **CC0** | Tidak ada (kredit tetap disarankan) |
| **CC-BY** | Cantumkan nama pembuat + link + lisensi |
| **CC-BY-SA** | Kredit + **turunan aset** harus dibagikan dengan lisensi sama |
| **GPL** | Kredit + aset turunan ikut GPL |
| **OGA-BY** | Kredit (mirip CC-BY tanpa larangan DRM) |
| **OFL** (font) | Boleh dipakai, jangan menjual font-nya |

**Aturan proyek:**
- Setiap aset baru → **wajib** dicatat di `CREDITS.md` (nama file, pembuat, sumber URL, lisensi, modifikasi).
- Simpan lisensi asli di `public/assets/licenses/`.
- Layar **Kredit** di game menampilkan isi `CREDITS.md`.
- ❌ **Dilarang**: sprite hasil rip dari Harvest Moon, Stardew Valley, The Sims, GTA, atau game komersial lain.
- ❌ Hindari logo/merek asli (Persib, merek toko asli). Pakai nama plesetan atau generik.
- ⚠️ Aset buatan AI: hanya untuk konsep/placeholder kecuali hasilnya dirapikan manual dan konsisten gaya. Periksa ketentuan tool yang dipakai.

## 4. Tools Pixel Art
LibreSprite (gratis), Piskel (browser), Aseprite (berbayar / compile sendiri). Untuk potret dari foto: konversi otomatis (Pixel It), lalu **wajib** dirapikan manual.

## 5. Pipeline
```
Sumber (.ase/.png per frame)
  → export spritesheet PNG
  → free-tex-packer → atlas (.png + .json) per kategori
  → public/assets/<kategori>/
  → daftarkan key di src/config/assets.ts
  → catat di CREDITS.md
```
- Penamaan: `kategori_nama_varian` (contoh `crop_strawberry_stage3`, `npc_teh_rina_walk`).
- Ukuran atlas maksimal 2048×2048.
- Gambar besar (potret, foto) → WebP.

### 5b. Tekstur material (P1B-03a)
- **Dibuat lewat kode, bukan diunduh**: `npm run textures` menjalankan `scripts/textures/build.ts`. Pelukis murni TypeScript (`scripts/textures/paint.ts`, noise periodik `noise.ts`) menghasilkan per lapisan: **albedo** bergaya lukis, **peta tinggi → normal map** (Sobel, bisa diulang), dan **ORM** (AO=R putih, kekasaran=G, logam=B 0). *(P1B-06g1: tidak lagi WebP lewat Chromium; lihat butir KTX2 di bawah.)*
- Hasil: `public/assets/textures/ground/{albedo,normal,orm}-<ukuran>.ktx2` (tekstur array, 1 lapis per jenis tanah, urutan = `GROUND_LAYERS` di `src/config/ground.ts`). Di game dimuat sebagai `CompressedArrayTexture` (`src/render/ground.ts`), shader membaca kekasaran dari kanal G ORM.
- **KTX2 per tingkat kualitas (P1B-06g1, ADR-039)**: encoder = **libktx wasm** resmi KTX-Software (`npm run tools` mengunduh `KTX-Software-<versi>-Web-libktx.zip` ke `.tools/libktx` dan mencocokkan SHA-1 resmi; sama dengan inti `toktx`, jalan di Windows/Linux tanpa admin; `scripts/lib/ktx.ts`). Sumber dilukis sekali di ukuran terbesar (`GROUND.size`/`SURFACES.size` = 1024), mipmap dibuat sendiri (`scripts/textures/mips.ts`: rata-rata 2×2, normal dinormalkan ulang tiap level), lalu tiap ukuran tingkat (`texture` di `GRAPHICS.tiers`: Rendah 512, Seimbang 1024, Tinggi 2048, dibatasi ukuran sumber) ditulis sebagai file `-<ukuran>.ktx2` dari rantai mipmap yang sama: **albedo & ORM = ETC1S** (Basis LZ), **normal = UASTC + RDO + zstd**. Runtime: `KTX2Loader` + transcoder Basis bawaan three (disalin ke `public/assets/libs/basis/`, tes memastikan sama dengan `node_modules`) memilih format GPU terbaik (ASTC/BC7/ETC2/BC1, cadangan RGBA). `sizedPath()` & `planDownload(…, profile().texture)` memastikan **hanya satu ukuran per tekstur** yang diunduh & dipakai; ganti tingkat kualitas berlaku untuk tekstur setelah game dimuat ulang (ukuran lama dibuang dari cache). Tes: header KTX2 (ukuran, lapis, mipmap lengkap, ETC1S/UASTC, sRGB hanya albedo), memori GPU per tingkat ≤ anggaran ADR-039 (`TEXTURE_BUDGET`), unduhan inti per tingkat ≤ `DOWNLOAD.budgetMb`.
- **Tanah tidak memakai atlas per petak lagi**: UV = posisi dunia ÷ `GROUND.worldScale`, setiap sudut petak membawa campuran jenis tanah organik di sekitarnya (`src/world/map/blend.ts`), shader memadukan ≤ 4 lapisan dengan tepi alami (bobot × kecerahan, dipertajam). Permukaan buatan (aspal, paving, keramik, kayu, karpet, batu) bertepi tegas. Atlas `tilesets/ground.png` tinggal untuk editor peta.
- **Batu triplanar (P1B-04b)**: lapisan `cliff` di shader tanah diproyeksikan dari tiga sumbu (X/Z memakai tinggi dunia sebagai v) dan dipadukan menurut normal (`TERRAIN_SHAPE.rock.sharp`), jadi pita lapisan batu tampil mendatar di dinding tebing; normal & roughness memakai proyeksi dominan (kerangka tangen ikut UV batu). Lapisan lain tetap UV dunia datar.
- Tes: tekstur wajib bisa diulang tanpa sambungan (`tests/textures.test.ts`).
- **Permukaan prop & bangunan (P1B-03b)**: `SURFACE_NAMES` (`src/config/surfaces.ts`): papan kayu, plester krem/putih, bata, genteng tanah liat & abu, seng gelombang, bilik bambu anyam, batu, tebing, tanah, rumput, aspal, paving, kanstin. Dibuat oleh generator yang sama (`scripts/textures/surfaces.ts`, `npm run textures surfaces`) ke `public/assets/textures/surfaces/*.webp`, dimuat sekali (`src/render/surfaces.ts`) lalu `TEX.<nama>()` otomatis mengembalikan tekstur resolusi tinggi. `textured()` di `props/kit.ts` membuat `MeshStandardMaterial` (albedo + normal + roughness dengan ulangan sama); penggabungan geometri (`render/merge.ts`) ikut menyatukan normal/roughness map sehingga draw call tidak bertambah. Detail kecil (pintu, jendela, tenda, papan nama, air terjun) masih tekstur kode kecil → P1B-07/07b.
- **Rumput 3D (P1B-06a, user: "rumput = aset 3D sungguhan, bukan garis/bidang tipis")**: gerumbul rumput **dibuat lewat kode** (`clumpData()` di `src/render/foliage.ts`, milik proyek): `GRASS.clump.blades` bilah lebar yang meruncing & melengkung keluar, tiap bilah berpunggung (lipatan V) sehingga bervolume, gradasi warna pangkal gelap → ujung terang, normal condong ke atas supaya menyatu dengan cahaya tanah; satu geometri dipakai ulang lewat **InstancedMesh per blok 16 m** (ikut frustum culling). Variasi per gerumbul tanpa geometri tambahan: tinggi, lebar, putaran, jumlah bilah tampil (gerumbul jarang menyembunyikan sebagian bilah), rona & sedikit kering. Material `grass` (Standard, dua sisi tanpa sisi gelap, rim mati) menggoyang bilah di shader: **angin** (gelombang + hembusan searah `GRASS.wind`) dan **menyibak** menjauhi pemain (`GRASS.part`, sampai 2 aktor untuk P6), tetap ikut lengkung dunia; logika yang sama ada di `grassSway()` untuk unit test. Rumput tidak menjatuhkan bayangan (hemat), hanya menerima.
- **Hiasan alam darat (P1B-06b1)**: **bunga 3D** & **batu kecil** dibuat lewat kode, tanpa aset luar. Bunga (`flowerData()` di `src/render/decor.ts`): tangkai prisma + 2 daun + `FLOWERS.petals` kelopak + putik; warna kelopak per bunga (palet `FLOWERS.colors`: putih, kuning, merah muda, ungu, jingga) lewat atribut instance, jadi semua warna satu InstancedMesh per blok 16 m. Material `flower` memakai potongan shader angin & menyibak yang sama dengan rumput, ikut kerapatan tingkat kualitas & LOD jarak rumput, tanpa bayangan. Disebar `scatterFlowers()` (`src/world/nature/decor.ts`, logika murni + unit test) di tanah `grass_flowers` (zona `flowers` peta vektor / petak `.tmj`), warna mengelompok per petak noise (`FLOWERS.patch`) dengan sedikit campuran; tidak di ladang, jalan, titik terhalang, lereng terjal. Batu (`rockGeometry()`: ikosahedron bergelombang beralas rata, gradasi warna, satu InstancedMesh per area, menjatuhkan bayangan) disebar `scatterRocks()`: **kaki tebing** (titik landai yang dalam `ROCKS.reach` m ada lereng > `ROCKS.cliff`) dan sesekali di padang; tidak di air/ladang/jalan. Keduanya bisa **diletakkan manual** sebagai objek `decor` (`type: flower|rock`, opsional `color`, `scale`).
- **Hiasan alam air (P1B-06b2)**: **alang-alang** & **teratai** juga dibuat lewat kode. Alang-alang (`reedData()`): `REEDS.blades` daun runcing bergradasi hijau + `REEDS.cattails` tangkai berkepala cokelat; memakai material `grass` (atribut `aBend`/`aGrass`) jadi ikut angin, tersibak pemain, kerapatan tingkat kualitas & LOD jarak rumput; satu InstancedMesh per blok 16 m. Disebar `scatterReeds()` di **pita tepi air**: area vektor memakai kedalaman halus (`REEDS.dry`..`REEDS.wet` dari permukaan air), area `.tmj` memakai pita `REEDS.band` m di sisi darat garis petak air (kolam petak kecil tidak tertutup); mengelompok per petak noise. Teratai (`lilyPadData()` daun bulat berlekuk + `lilyFlowerData()` dua lapis kelopak merah muda): material `lily`, mengapung `LILIES.lift` di atas permukaan, hanya di **air tenang** (kecepatan medan arus < `LILIES.calm`), sedalam ≥ `LILIES.depth` dan ≥ `LILIES.margin` m dari tepi; sebagian mekar (`LILIES.bloom`). Karena petak air terhitung terhalang, hiasan air hanya menghindari kotak tabrakan (`obstacle()`). Keduanya bisa diletakkan manual (`type: reed|lily`, opsional `scale`, `bloom`).
- **Air hidup (P1B-03c, masukan user "air sungai dibikin ngalir, ga diem")**: permukaan air memakai `waterMaterial()` (`src/render/water.ts`): PBR dengan normal map riak (`water` di `SURFACE_NAMES`: tinggi = gelombang sinus periodik yang dibengkokkan noise, albedo = topeng buih), roughness rendah (kilau matahari), dan pantulan langit tipis di puncak riak (warna cakrawala dari `Environment`). **Arus** dihitung per petak oleh `flowField()` (`src/world/water/flow.ts`, logika murni + unit test): badan air yang menyentuh tepi peta atau punya beda tinggi mengalir dari petak tertinggi (hulu/curug) ke muara terendah di tepi peta, arah = turunan jarak BFS ke muara lalu dihaluskan; makin tinggi petak makin deras. Kolam tertutup & datar (mis. kolam taman Buahbatu) = diam. Arus disimpan per titik mesh (`aFlow`, rata-rata petak sebadan di tiap sudut) dan shader memakai teknik *flow map* dua fase (tanpa melar) untuk riak + **buih memanjang searah arus**; air diam hanya beriak pelan (`WATER.still`). Angka di `WATER` (`config/world.ts`). Bentuk sungai berkelok, buih tepi & kedalaman tetap P1B-05.
- **Langit & peta lingkungan (P1B-06f2)**: tidak memakai file HDRI/tekstur langit: langit atmosfer Preetham + awan (`Sky`) dan ruangan interior (`RoomEnvironment`) dari `three/examples` (MIT, bagian three.js yang sudah terpasang) dihitung di GPU lalu dijadikan peta lingkungan PMREM, jadi **unduhan inti tidak bertambah**. Rincian di `11`.

### 5b2. Model 3D (P1B-06g2, ADR-039)
- **Sumber vs hasil**: file `.glb` asli (unduhan CC0 apa adanya, plus folder `Textures/` yang dirujuknya) disimpan di `assets-src/models/<kategori>/` dan **tidak ikut diunduh pemain**. `npm run assets` (`scripts/models/build.ts`, gltf-transform + meshoptimizer, devDependency) menulis hasilnya ke `public/assets/models/<kategori>/`. Setelah menambah/mengganti model sumber, jalankan `npm run assets` lalu commit sumber & hasilnya; hasil tanpa sumber dibuang otomatis.
- **Langkah**: buang data ganda (`dedup`), buang yang tak terpakai (`prune`, **atribut verteks tetap**: UV karakter dipakai palet runtime), susun ulang verteks untuk transmisi (`reorder`), lalu **EXT_meshopt_compression** mode lossless (posisi & normal tetap float, tanpa kuantisasi: `projectUVs()` & penggabung geometri membaca array mentah). Tekstur di dalam model (PNG/JPEG, wajib persegi pangkat 2) diubah jadi **KTX2 tertanam** (`KHR_texture_basisu`) dengan encoder & rantai mipmap yang sama seperti tekstur tanah: slot normal → UASTC, warna sRGB → ETC1S sRGB, sisanya (ORM) → ETC1S linear. Model yang teksturnya lebih besar dari ukuran tingkat terkecil ditulis per ukuran (`<nama>-512.glb`, `-1024.glb`, …) dan dipilih seperti tekstur (`modelPath()` + `forTextureSize()`); tekstur kecil/tanpa tekstur = satu file. Kategori di `MODEL_PIPELINE.dropTextures` (`characters`) teksturnya dibuang karena warnanya dibuat saat runtime dari `colormap.png` terpisah.
- **Runtime**: semua model dimuat lewat satu `GLTFLoader` bersama (`src/render/gltf.ts`) dengan `MeshoptDecoder` bawaan three dan `KTX2Loader` yang sama dengan tekstur tanah.
- **Sumber `.gltf` & penyederhanaan (P1B-07a1)**: sumber boleh `.gltf` + `.bin` + folder tekstur (format unduhan Poly Haven). Model sumber yang terlalu rapat untuk HP disederhanakan saat build: `MODEL_PIPELINE.simplify` berisi `<path tanpa ekstensi>: rasio segitiga`, dijalankan `weld()` + `simplify()` (MeshoptSimplifier, galat maks. `simplifyError`). Material PBR model (punya normal map) **dipakai apa adanya** di runtime (`look()` di `props/assets.ts`); model bergaya lama tetap diubah ke Lambert berwarna. Material daun (alpha mask + dua sisi) diberi patch shader `faceDirection = 1.0` supaya sisi belakang daun tidak menggelap.
- Hasil awal (model Kenney): 3,6 MB → ±1,7 MB.

### 5b3. Pembangkit pohon (P1B-07a1, ADR-039)
- Pohon & semak realistis **dibuat oleh kode proyek** (`scripts/models/trees/`), bukan diunduh: `growTree()` menumbuhkan kerangka cabang rekursif per spesies (`TREE_KINDS` di `species.ts`: tinggi, jari-jari, tingkat cabang, sudut, lengkung, kartu daun). Varian = benih berbeda, hasilnya deterministik. `barkMesh()` membuat tabung kulit kayu yang mengecil ke ujung (UV ulang mengikuti keliling & panjang), `leafMesh()` membuat **kartu ranting berdaun** menghadap keluar tajuk (normal bulat supaya tajuk terang merata).
- **Atlas ranting** (`scripts/models/foliage/cluster.ts`): daun satuan diambil dari atlas foto **ambientCG LeafSet** (CC0) lewat pemisahan komponen opasitas (`findSprites()`), lalu disusun berselang-seling di ranting gambar sendiri jadi atlas 2×2 (warna, normal yang ikut diputar, ORM). Kekasaran daun dipaksa ≥ 215/255 supaya daun tidak memantulkan langit jadi biru. Kulit kayu memakai **ambientCG Bark** (warna, normal, AO+kekasaran dikemas ORM).
- Sumber ambientCG diunduh `scripts/models/sources.ts` (paket 1K PNG) dan **dipatok SHA-256** (`AMBIENTCG`), di-cache di `.cache/ambientcg/` (tidak di-commit). Pohon yang dibangun dipilih di `MODEL_PIPELINE.generated.kinds`; `npm run assets` menulis `trees/<jenis>_<n>-<ukuran>.glb` lewat pipeline yang sama (meshopt + KTX2).
- **Satu file per jenis (P1B-07a2a)**: `trees/<jenis>-<ukuran>.glb` berisi semua varian sebagai node `<jenis>_<n>` yang memakai material & tekstur yang sama, jadi tekstur hanya diunduh sekali per jenis. Prop memilih varian dengan rujukan `file#bagian` (`'trees/mango#mango_2'` di `PROP_ASSETS`; `assetFile()`/`assetNode()`). Daftar jenis: `MODEL_PIPELINE.generated.kinds`.
- **Warna per ranting (P1B-07a2a)**: tiap kartu daun membawa `COLOR_0` (`leafTint()`): makin ke dalam tajuk makin gelap (oklusi sederhana), dan sebagian ranting sedikit menguning. Jadi satu atlas tetap tampak bervariasi tanpa tekstur tambahan.
- **Angin (P1B-07a2a)**: atribut `_SWAY` (x = lentur menurut tinggi, nol di pangkal; y = getar daun, pucuk kartu 1). Shader `treeMaterial()` (`render/foliage.ts`) memakai jam, arah & hembusan angin yang sama dengan rumput, plus `TREE_WIND` (`config/world.ts`); cermin TypeScript `treeSway()` (`world/nature/trees.ts`) untuk unit test. Patch shader ikut terbawa saat material disalin (`cloneMaterial()` di `render/material.ts`) untuk penggabungan statis & pemudaran oklusi; patch lengkung dunia tidak dipasang dua kali.
- **Batas kerapatan daun (P1B-07a2a)**: biaya terbesar pohon adalah piksel kartu daun yang bertumpuk, bukan segitiga. `leafOverdraw()` = total luas kartu ÷ luas tajuk dari atas, dibatasi `MAX_LEAF_OVERDRAW` (35) oleh unit test. Material daun hanya memakai tekstur warna (tanpa normal map/ORM) dan dirender **Lambert** (`leafMaterial()`, ±30% lebih murah dari PBR; daun bertekstur kasar tidak mengilap, jadi bedanya nyaris tak terlihat): pengukuran SwiftShader menunjukkan normal map daun ±40% biaya pikselnya, sedangkan bayangan, alpha test & AO kecil. Detail cahaya normal map dipanggang ke warna atlas (`bakeShading()`, cahaya dari atas-depan, ambien 0,55). Kulit kayu tetap PBR lengkap. Biaya daun per frame sandbox (SwiftShader): ±3,2 → ±1,05 dtk. Ranting di bawah tingkat daun tidak diberi tabung kulit kayu karena sudah tergambar di kartu ranting.
- **Keputusan user dari render pembanding (2026-12-06)**: pohon realistis dipakai di semua peta (P1B-07a2: + angin, LOD, jenis khas Bandung, tekstur dipakai bersama antar varian); semak/pakis/batu Poly Haven CC0 dipakai lalu dirapikan (07a2/07a3); lampu jalan Poly Haven bergaya Eropa **ditolak**: lampu PJU & tiang PLN khas Bandung dirakit sendiri (07a3). Tes: tiap model hasil ber-meshopt, gambar hanya KTX2 tertanam bermipmap, karakter tetap punya UV/tulang/animasi, total hasil < 60% sumber, memori GPU tekstur model per tingkat ≤ anggaran; E2E memuat **semua** model di manifest tanpa error.

### 5c. Unduhan aset & cache (P1B-06e, ADR-039)
- **Manifest saat build**: `scripts/lib/assets.ts` mendaftar semua file `public/assets/` (kecuali `licenses/` & `.gitkeep`) sebagai `[path, ukuran, hash 10 karakter]` → `__ASSET_MANIFEST__`; `__ASSET_VERSION__` = hash dari semua hash file.
- **Rencana** (`planDownload()`, `src/systems/download/logic.ts`): audio hanya format yang bisa diputar browser (ogg/m4a), pola `DOWNLOAD.later` (musik selain lagu judul) diunduh **di latar** setelah layar judul, sisanya **inti**. Unit test menjaga aset inti ≤ anggaran HP rendah (`DOWNLOAD.budgetMb.low` = 20 MB).
- **Unduh** (`src/systems/download/runtime.ts`): cache `bb-aset` (Cache Storage) dengan kunci URL `?v=<hash file>`, jadi setelah update hanya file yang berubah yang diunduh ulang; isi lama dibuang dulu (`pruneAssets`). `DOWNLOAD.concurrency` unduhan paralel, progres per potongan data, coba ulang `DOWNLOAD.retries` kali dengan jeda berlipat dari `DOWNLOAD.backoffMs`. Gagal → layar menampilkan pesan + tombol **Coba lagi** (`DownloadScreen`). Tanpa Cache Storage (mis. http di jaringan lokal) unduhan dilewati.
- **Service worker** (`src/sw/worker.ts` → `/sw.js`, hanya build produksi, header `no-cache`): GET ke `/assets/` dijawab dari cache (abaikan `?v`), termasuk `Range` → 206 (`byteRange()`); tidak ada di cache → jaringan. Didaftarkan setelah unduhan inti selesai.
- Aset baru di `public/assets/` otomatis ikut manifest; aset besar yang hanya dipakai area/fitur tertentu ditambahkan ke `DOWNLOAD.later` (nanti per chunk dunia, ADR-032).

## 6. Daftar Aset Custom Prioritas
1. Potret pemain A & B (8 ekspresi)
2. Landmark: Gedung Sate, fasad Braga, Gedung Merdeka, kebun teh, Kawah Putih
3. Angkot (hijau-oranye khas Bandung) + halte
4. Tanaman lokal: stroberi, ubi cilembu, teh, kopi
5. Makanan Sunda (ikon resep)
6. Motor bebek/matic/vespa top-down
7. NPC khas (Mang Ujang + gerobak batagor)

## 7. CREDITS.md (template)
```
| Aset | Pembuat | Sumber | Lisensi | Modifikasi |
|---|---|---|---|---|
| characters/body_* | (lihat daftar LPC) | <url> | CC-BY-SA 3.0 / GPL 3 | Recolor |
```
