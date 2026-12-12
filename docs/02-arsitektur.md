# 02 · Arsitektur

## 1. Prinsip
1. **Online-ready sejak hari pertama.** Semua perubahan state lewat **Command**. Sebelum online (P2–P4) Command dijalankan dispatcher lokal; setelah server dunia ada (P5–P6) Command yang sama dikirim ke **server dunia otoritatif** dan dijalankan handler yang sama di sana (ADR-044).
2. **Logika murni terpisah dari engine (Three.js).** Aturan game (tumbuh tanaman, harga, cicilan, quest) ditulis sebagai fungsi murni yang bisa di-test tanpa browser.
3. **Data-driven.** Konten = JSON di `src/content/`, kode = mesin. Menambah item/NPC/quest **tidak perlu** mengubah kode.
4. **Modular per sistem.** Setiap sistem punya folder sendiri dan berkomunikasi lewat **EventBus** bertipe, tidak saling import sembarangan.
5. **Satu sumber kebenaran.** `GameState` adalah satu objek serializable (bisa langsung disimpan sebagai JSON).

## 2. Struktur Folder
```
highland-days/
├─ AGENTS.md · CLAUDE.md · README.md · TODO.md · CHANGELOG.md · PROMPT.md · CREDITS.md
├─ docs/                       # dokumen desain (folder ini)
├─ maps/                       # sumber Tiled (.tmx/.tsx), BUKAN yang di-load game
├─ public/
│  └─ assets/
│     ├─ maps/                 # index.json: daftar area (dibuat npm run world)
│     ├─ world/                # dunia vektor hasil bake (<area>.json + chunk pulau)
│     ├─ sprites/              # atlas objek, item, tanaman
│     ├─ characters/           # layer LPC (body, hair, outfit...)
│     ├─ portraits/
│     ├─ ui/
│     ├─ audio/{music,sfx,ambience,blips}/
│     └─ fonts/
├─ src/
│  ├─ engine/                  # Engine Three.js: renderer resolusi rendah, loop, scene manager (ADR-022)
│  ├─ main.ts                  # entry: renderer Three.js + scene manager + mount UI Preact
│  ├─ config/
│  │  ├─ game.ts               # resolusi, physics, scale
│  │  ├─ balance.ts            # SEMUA angka balancing
│  ├─ core/
│  │  ├─ state/                # GameState types, createInitialState, selectors
│  │  ├─ commands/             # tipe Command, dispatcher, registry handler
│  │  ├─ events/               # EventBus bertipe + daftar GameEvent
│  │  ├─ rng.ts                # RNG seeded (deterministik)
│  │  ├─ clock.ts              # jam game (dipakai sistem waktu)
│  │  └─ logger.ts
│  ├─ systems/                 # satu folder per sistem
│  │  ├─ time/  weather/  farming/  animals/  inventory/  economy/
│  │  ├─ shops/ careers/  bank/  housing/  vehicles/  outfits/
│  │  ├─ needs/ relationship/  family/  npc/  dialog/  quests/
│  │  ├─ cutscene/  events/  fishing/  cooking/  crafting/  exploration/
│  │  ├─ photo/ collections/  progression/  audio/  download/
│  │  └─ <sistem>/
│  │     ├─ types.ts           # tipe data sistem
│  │     ├─ logic.ts           # fungsi MURNI (wajib di-test)
│  │     ├─ handlers.ts        # handler Command → panggil logic → emit event
│  │     ├─ view.ts            # (opsional) adapter ke Three.js
│  │     └─ logic.test.ts
│  ├─ scenes/
│  │  ├─ BootScene.ts  PreloadScene.ts  TitleScene.ts
│  │  ├─ CharacterCreatorScene.ts
│  │  └─ WorldScene.ts         # memuat area aktif, entity, kamera
│  ├─ sw/                      # service worker (dibangun jadi /sw.js): sajikan /assets/ dari cache
│  ├─ entities/                # Player, RemotePlayer, Npc, Crop, Animal, Vehicle, Interactable
│  ├─ input/                   # abstraksi input (keyboard/touch/gamepad → Action)
│  ├─ ui/                      # Preact
│  │  ├─ App.tsx  hud/  phone/  menus/  dialog/  components/  styles/
│  ├─ net/                     # klien online (P5+)
│  │  ├─ supabase.ts  auth.ts  # login, profil, sosial
│  │  ├─ world.ts              # koneksi Colyseus ke server dunia, pesan, jam server
│  │  ├─ predict.ts            # prediksi Command & rollback
│  │  └─ voice/                # LiveKit: proximity, telepon, voice note
│  ├─ save/
│  │  ├─ schema.ts             # zod schema save
│  │  ├─ migrations/           # v1→v2, dst.
│  │  ├─ local.ts  cloud.ts  index.ts
│  ├─ content/                 # JSON data + loader zod
│  │  ├─ items.json  crops.json  animals.json  fish.json  recipes.json
│  │  ├─ outfits.json  furniture.json  vehicles.json  properties.json
│  │  ├─ shops.json  careers.json  npcs/  dialogs/  quests/  cutscenes/
│  │  ├─ festivals.json  random-events.json  achievements.json
│  │  └─ index.ts              # load + validasi semua konten
│  └─ utils/
├─ server/                     # server dunia (Node.js + Colyseus, ADR-044): Room world, interest management,
│                              #   validasi Command (memakai src/core, src/systems, src/content), simpan ke Postgres
├─ api/                        # Vercel functions (register, keepalive, upload media, admin)
├─ supabase/migrations/        # file SQL berurutan
├─ scripts/                    # validate-content, tools
└─ tests/                      # test integrasi / e2e
```

## 3. Lapisan & Aliran Data
```
 KLIEN                                              SERVER DUNIA (Colyseus, ADR-044)
 Input (keyboard/touch)
        │
        ▼
 Action (move, use, interact)
        │
        ▼
     Command ──► dispatcher lokal (prediksi) ──cmd──►  CommandDispatcher (kebenaran)
        │              │                                   │ handler sistem (logic.ts murni)
        │              ▼                                   ▼
        │        GameState lokal  ◄──patch / ack──  GameState server ──► Postgres (save)
        ▼              │
     EventBus ◄────────┘
   ┌────┴─────┐
   ▼          ▼
 3D view   Preact UI
```
- **Gerak karakter** tidak lewat Command (terlalu sering): klien mengirim `move` dan server membalas posisi pemain lain di sekitarnya (`30` §5–7).
- **Mode lokal** (sebelum P5): dispatcher lokal adalah kebenaran, save ke IndexedDB.
- **Mode online**: dispatcher lokal hanya memprediksi; hasil server menimpa (rollback bila ditolak).
- Kode di `src/core`, `src/systems/*/logic.ts` & `src/content` wajib bisa jalan di **Node tanpa DOM/Three.js**, karena juga dipakai `server/`.

## 4. Command Pattern
```ts
// src/core/commands/types.ts
export type PlayerId = string; // id akun (uuid Supabase); sebelum online: 'lokal'

export type Command =
  | { type: 'farm/till'; by: PlayerId; area: AreaId; tile: TilePos }
  | { type: 'farm/plant'; by: PlayerId; area: AreaId; tile: TilePos; seedId: ItemId }
  | { type: 'farm/water'; by: PlayerId; area: AreaId; tile: TilePos }
  | { type: 'shop/buy'; by: PlayerId; shopId: ShopId; itemId: ItemId; qty: number }
  | { type: 'time/sleep'; by: PlayerId };
  // ...tambah per sistem

export interface CommandResult {
  ok: boolean;
  reason?: string;        // kunci teks i18n, misal 'error.notEnoughMoney'
  events: GameEvent[];
}

// src/core/commands/types.ts (implementasi P0-07, ADR-017)
export type HandlerOutcome = { ok: true; events: GameEvent[] } | { ok: false; reason: I18nKey };
export type Handler<C extends Command> = (draft: Draft<GameState>, cmd: C) => HandlerOutcome;
export type HandlerMap = { [T in CommandType]: Handler<CommandOf<T>> }; // wajib lengkap

// src/core/commands/world.ts (contoh)
export const setFlag: Handler<CommandOf<'world/setFlag'>> = (draft, cmd) => {
  if (!FLAG_KEY.test(cmd.key)) return reject('error.invalidCommand');
  draft.world.flags[cmd.key] = cmd.value;
  return succeed([{ type: 'world/flagChanged', /* ... */ }]);
};
// CommandDispatcher.dispatch(cmd) → { ok, reason?, events, patches, inversePatches }
```
Aturan:
- Handler **memutasi `draft` Immer**, lalu mengembalikan `succeed(events)` atau `reject(reasonKey)`. Dispatcher menjalankannya secara **atomik**: reject/throw → state tidak berubah sama sekali.
- Handler **tidak boleh** menyentuh engine (Three.js), DOM, atau jaringan.
- Semua keputusan acak memakai `rng` dari state (seeded) supaya prediksi klien dan hasil server konsisten.

## 5. GameState (garis besar)
State dipisah menurut pemilik, supaya server bisa memuat & menyimpan per bagian (`32` §3):
```ts
interface WorldState {                    // satu per server dunia (world_states)
  meta: { schemaVersion: number; serverId: string };
  weather: { today: WeatherId; tomorrow: WeatherId };   // jam dihitung dari waktu nyata (11 §1), tidak disimpan
  rngSeed: number;
  npcs: Record<NpcId, NpcState>;
  town: { projects: ProjectState[]; museum: DonationState };
  flags: Record<string, boolean | number | string>;
}

interface PlotState {                     // kavling rumah / ladang milik pemain (plots)
  id: PlotId; area: AreaId; kind: 'home' | 'field'; owner: PlayerId;
  tiles: TileState[];                     // tanah, tanaman
  animals: AnimalState[];
  furniture: FurnitureState[];
}

interface PlayerState {                   // satu per akun (player_saves)
  meta: { schemaVersion: number; id: PlayerId };
  profile: { name: string; look: CharacterLook; originArea: AreaId };
  position: { area: AreaId; x: number; z: number };
  needs: NeedsState; wallet: number; inventory: InventoryState; outfit: OutfitState;
  skills: SkillsState; career: CareerState; quests: QuestLogState; collections: CollectionState;
  home: PlotId; fields: PlotId[];
}

interface GameState {                     // yang dipegang dispatcher (klien: dirinya + yang terlihat; server: semua)
  world: WorldState;
  plots: Record<PlotId, PlotState>;
  players: Record<PlayerId, PlayerState>;
}
```
- Hubungan antar pemain (teman, pacaran, nikah) bukan bagian GameState, tetapi tabel `friendships` & `relationships` di server (`16`, `32`).

## 6. Scene (scene manager sendiri di atas Three.js, ADR-022)
| Scene | Tugas |
|---|---|
| `BootScene` | Load config minimal, font |
| `PreloadScene` | Layar "Mengunduh aset game": unduh semua aset inti ke cache (progres, coba ulang), daftarkan service worker, tunggu font, lalu layar judul; aset tambahan diunduh di latar (docs/42 §5c) |
| `TitleScene` | Layar judul sinematik (`40`); kemudian masuk/daftar, buat karakter, pilih server (P5) |
| `CharacterCreatorScene` | Bikin karakter (sekali di awal) |
| `WorldScene` | Area aktif: tilemap, entity, kamera, efek cuaca/cahaya |

UI (HUD, HP, menu, dialog) **tidak** dibuat sebagai scene Phaser, tapi sebagai **Preact overlay** di atas canvas 3D, berkomunikasi lewat EventBus + store.

Area dimuat **per area** (lazy). Pindah area = unload tilemap lama → load tilemap baru → fade.

## 7. EventBus
```ts
type GameEvent =
  | { type: 'time/minute'; minute: number }
  | { type: 'time/dayStarted'; day: number; season: Season }
  | { type: 'farm/harvested'; by: PlayerId; itemId: ItemId; qty: number; quality: Quality }
  | { type: 'relationship/stageChanged'; from: RelationshipStage; to: RelationshipStage }
  | { type: 'ui/toast'; key: string; params?: Record<string, string | number> };
```
Event dipakai untuk: update UI, memicu quest/achievement, SFX, notifikasi.

## 8. Depth (urutan gambar)
Dunia 3D (ADR-022): urutan gambar ditentukan depth buffer Three.js; sprite karakter (billboard) berdiri di dunia 3D sehingga otomatis bisa di depan/belakang pohon & bangunan.

## 9. Performa
- Texture atlas, bukan ratusan file gambar terpisah.
- Hanya area aktif yang dirender; area lain disimulasikan sebagai **data** oleh server (tanaman tetap tumbuh).
- Object pooling untuk partikel (hujan, daun, kembang api).
- Target: 60 fps di laptop, ≥30 fps di HP menengah.
- **Langkah waktu tetap (P1B-22d, ADR-057)**: gerak pemain disimulasikan per langkah tetap `SIM.step` = 1/60 dtk (`FixedStepper`, `src/engine/fixedStep.ts`, maks. `SIM.maxSteps` per frame), tampilan pemain & kamera memakai posisi hasil interpolasi antara dua langkah terakhir (`blendMotion`), jadi gerak tetap rata walau frame naik-turun (30/60/120 Hz) dan tabrakan tidak bergantung FPS. Tombol sekali tekan (lompat) disimpan `PressLatch` sampai dipakai satu langkah. Pindah posisi seketika (spawn, kasur, pintu) tidak diinterpolasi. Jam manual tes menampilkan langkah terbaru apa adanya (deterministik).
- **Anggaran render (ADR-030, diperluas ADR-039)**: ≤ 200 draw call & ≤ 400 rb segitiga terlihat di tingkat kualitas Seimbang (Rendah ≤ 120 / 200 rb, Tinggi ≤ 300 / 800 rb); unduhan inti, resolusi & memori tekstur per tingkat lihat tabel ADR-039. Geometri statis digabung per chunk & per material; objek berulang memakai instancing (kecuali pohon: tetap digabung per pohon karena lebih hemat, diukur di ADR-046); efek pasca-proses resolusi setengah di Rendah/Seimbang. **Pipeline efek** (`src/render/post.ts`, P1B-02b) dimuat lazy (chunk terpisah ±120 kB gzip) setelah game tampil: MSAA, SSAO n8ao (mati di Rendah, setengah resolusi di Seimbang), lalu satu `EffectPass` gabungan bloom + grading (`src/render/grade.ts`) + tone mapping filmis **AgX** (tilt-shift dihapus P1B-06f1; tanpa efek, AgX dipasang di renderer); anggaran draw call dihitung dari pass scene saja. **Langit & peta lingkungan** (P1B-06f2): scene dunia boleh punya `world.prepare(renderer, waktu)` yang dipanggil engine tiap frame sebelum render; `Environment` memakainya untuk menggerakkan awan & membuat ulang peta lingkungan PMREM hanya bila jam bergeser ≥ 15 menit game atau keluar/masuk interior (bukan tiap frame). Ukuran awal (P1B-01, sebelum batching): Buahbatu 1.092 draw call → wajib turun.
- **Proksi bayangan (P1B-11a)**: pass bayangan matahari dulu menggambar ulang setiap mesh gabungan per material (Buahbatu: 230 dari 335 draw call). Kini `shadowProxy` (`src/render/merge.ts`) menyalin posisi semua mesh gabungan buram (tanpa alphaTest/transparan, bukan isi LOD) ke satu mesh per sel `SHADOW_PROXY.cell` (32 m) & sisi material, di layer `SHADOW_LAYER` yang hanya dilihat kamera bayangan; mesh aslinya tidak lagi membuat bayangan. Hasil: Buahbatu 335 → ±143 draw call, Lembang 177 → ±113, segitiga tetap di bawah anggaran. Sumber draw call (kamera utama & bayangan, per nama objek) bisa diukur lewat hook tes `renderBreakdown()`.
- **Bangunan digabung + warna verteks (P1B-11b1)**: `mergeStatic` memanggang warna material ke atribut warna verteks (dikali warna verteks lama kalau material memakainya), material kanonik jadi putih + `vertexColors`, sehingga material yang hanya beda warna (dinding, atap, kusen tiap bangunan) jadi satu draw call. Bangunan & prop pudar tanpa LOD ikut digabung ke grup statis chunk; `mergeStatic(root, owners)` mencatat rentang verteks tiap prop pemilik (`userData.owners`). Pudar-oklusi (`src/world/occlusion.ts`) tidak lagi butuh mesh terpisah: sinar kamera→pemain diuji ke kotak dunia tiap pemilik lalu ke segitiga rentangnya; pemilik yang menghalangi rentangnya dikempiskan (segitiga degenerate) dan diganti salinan transparan sementara yang memudar, lalu posisi asli dikembalikan persis saat bebas. Buahbatu 143 → ±112 draw call.
- **Anggaran per tingkat kualitas (P1B-11d)**: tabel ADR-039 ada di `TIER_BUDGET` (`src/config/graphics.ts`): draw call 120 / 200 / 300, segitiga 200 rb / 400 rb / 800 rb, memori tekstur GPU 96 / 192 / 384 MB, peta bayangan ≤ 512 / 1024 / 2048 (Rendah: bayangan **mati**; Seimbang turun 2048 → 1024). `RENDER_BUDGET` = anggaran Seimbang. **Medan dipecah per 32 m** (`TERRAIN_PIECE`, `terrainPieces`) supaya potongan di luar layar tidak digambar: segitiga pusat pulau 327 rb → ±167 rb (Tinggi), 270 rb → ±115 rb (Rendah). Tingkat Rendah juga tidak memecah lereng curam (`terrainRock` 1). Tes: E2E per tingkat di 6 titik pulau dengan kamera terjauh (draw call & segitiga ≤ anggaran tingkatnya, waktu frame Rendah ≤ Tinggi dicatat sebagai anotasi), memori tekstur per tingkat saat game dibuka di tingkat itu (`?gfx=`, hook `textureMemory()` = `src/render/memory.ts`), unit test profil ≤ anggaran. Ambang FPS mutlak (60 laptop / 30 HP) hanya bermakna di perangkat nyata (renderer CI = CPU, ADR-040); hook `frameTime(n)` tersedia untuk mengukurnya.
- **Dunia pulau (ADR-032)**: chunk 64×64 m dimuat di sekitar pemain (cincin 3×3 + LOD jauh), dibuang LRU, pramuat ke arah gerak; interior tetap scene terpisah.
