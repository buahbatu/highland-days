# 31 · Suara & Voice

Empat fitur suara, dari yang paling mudah ke yang paling sulit. Voice antar pemain **bebas dengan siapa saja** (ADR-043), dengan bisukan, blokir & lapor yang selalu tersedia. Teknologi: LiveKit (ADR-044).

## 1. 🗨️ Blip Suara Karakter (ala Animal Crossing)
- Setiap huruf/suku kata di dialog NPC memainkan bunyi "blip" pendek.
- Dibuat dengan **WebAudio** (oscillator + envelope), atau sampel pendek yang di-pitch.
- Setiap NPC punya profil: `{ pitch, variance, waveform, speed }`. Karakter pemain memakai profil yang dipilih di pembuat karakter.
- Bisa dimatikan di pengaturan.

## 2. 💌 Voice Note
- Rekam lewat app Pesan → maksimal **60 detik** → preview → kirim ke **teman** (atau pasangan). Pemain yang bukan teman tidak bisa mengirim voice note (mencegah spam).
- Teknis: `MediaRecorder` (Chrome/Firefox: `audio/webm;codecs=opus`; Safari: `audio/mp4`), deteksi lewat `MediaRecorder.isTypeSupported`.
- Upload lewat Vercel function yang mengecek pertemanan & blokir, ke bucket privat `media` dengan path `{pengirim}/voice/{uuid}.{ext}`; baris baru di tabel `mailbox` (`kind: 'voice'`), notifikasi ke penerima kalau online.
- Diputar dengan **signed URL** (berlaku 1 jam) yang hanya diberikan ke pengirim & penerima.
- Bisa **ditempel ke hadiah** ("Hadiah ini ada pesan suaranya 🎙️").
- Disimpan 90 hari (bisa dihapus pemilik kapan saja), lalu dihapus otomatis. Voice note yang dilaporkan disimpan sampai laporan selesai (`32` §6).

## 3. 🎙️ Voice Chat Proximity (bicara dengan pemain di dekat)
### Arsitektur
```
Klien ── minta token ──► Server dunia (cek login, banned, blokir) ── buat token LiveKit
Klien ══ WebRTC (audio Opus) ══► LiveKit SFU (Cloud / self-host) ══► klien lain yang berlangganan
```
- Satu **room LiveKit per server dunia** (`world-{serverId}`). Tiap klien hanya **mengirim** satu jalur mic (saat bicara) dan hanya **berlangganan** jalur pemain yang dekat.
- Server dunia memberi tahu klien daftar pemain dalam radius dengar (pakai indeks chunk dari interest management, `30` §5); klien berlangganan jalur mereka (`setSubscribed`) dan berhenti berlangganan saat menjauh. Maks. **8 suara** terdekat sekaligus.
- TURN sudah disediakan LiveKit (jaringan seluler/NAT ketat). Tidak ada kredensial di klien selain token sementara (berlaku 10 menit, diperbarui otomatis).
- Constraint mic: `echoCancellation`, `noiseSuppression`, `autoGainControl` = true.

### Volume menurut jarak
| Kondisi | Volume |
|---|---|
| ≤ 5 m | 100% |
| 5–25 m | Menurun halus |
| > 25 m / beda ruang (interior lain) | Tidak berlangganan (0%) |
| **Telepon** (app HP, §4) | 100% di mana saja |
| Dalam satu kendaraan | 100% |

- Implementasi: jalur audio LiveKit → `GainNode` (+ `StereoPannerNode` untuk arah kiri/kanan).
- Indikator bicara (ikon 🔊 di atas kepala) dari level audio LiveKit.

### Mode Bicara
- **Push-to-talk** (default): tahan `V` / tombol mic di layar sentuh.
- **Open mic** dengan ambang suara (opsional, di pengaturan).
- **Mic mati sampai pemain menyalakannya sendiri** (privasi). Voice chat bisa dimatikan total di pengaturan (tidak mengirim & tidak mendengar).

## 4. 📞 Telepon (fitur ala GTA)
- App Telepon di HP → panggil **teman** → ringtone di sisi teman → angkat → suara penuh tanpa proximity, lewat room LiveKit khusus berdua (`call-{uuid}`, token dari server dunia).
- Teman offline / menolak: otomatis menawarkan rekam voice note.
- Pemain bisa mengatur "Hanya teman yang bisa menelepon" (default) atau "Tidak menerima telepon".

## 5. Keamanan & Moderasi (P6B-03)
- Tombol **Bisukan** (hanya untuk diri sendiri, seketika), **Blokir** (dua arah: tidak saling mendengar, melihat chat, mengajak, atau menelepon), dan **Lapor** selalu ada di kartu pemain & di daftar "Yang sedang bicara".
- Blokir ditegakkan **server dunia**: pemain yang saling blokir tidak masuk daftar dengar satu sama lain, dan token telepon tidak dibuat di antara mereka.
- **Suara tidak direkam** oleh game. Laporan voice berisi waktu, server, lokasi, siapa saja yang sedang berbicara di sekitar, plus deskripsi pelapor. Moderator bisa membisukan voice seorang pemain sementara/permanen dari backoffice (izin publish dicabut lewat API server LiveKit).
- Semua pemain 18+ (ADR-043). Panduan komunitas ditampilkan sekali sebelum voice pertama kali dinyalakan.

## 6. Izin & Kompatibilitas
- Butuh **HTTPS** (Vercel otomatis HTTPS) dan izin mikrofon.
- Kalau izin ditolak: tampilkan panduan singkat mengaktifkannya; fitur lain tetap jalan.
- Safari iOS: audio baru bisa diputar setelah ada interaksi pengguna, jadi siapkan tombol "Aktifkan suara".
- Hemat kuota: saat aplikasi di latar belakang (tab tidak terlihat), langganan audio dihentikan.

## 7. Urutan Implementasi
1. Blip → 2. Voice note (setelah teman, P6B-02) → 3. Voice proximity (setelah dunia online stabil) → 4. Telepon.
