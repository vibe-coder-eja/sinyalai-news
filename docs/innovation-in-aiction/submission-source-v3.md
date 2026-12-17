# Sinyal AI News — Naskah Sumber PDF v3

**Pengajuan:** Innovation in AIction: AI Talkshow & Curated Demo Day (8 Desember 2026)
**PDF terkait:** `submission-sinyal-ai-news-v3.pdf` (6 halaman A4, dibuat 3 Desember 2026)
**Status:** siap ditinjau Mas Reza. **Belum didaftarkan dan belum diunggah.**

Versi ini menggantikan v1 dan v2. Perubahan v3: contoh berita Mistral GLM-5.4 diganti tiga berita pilihan Mas Reza (Nous Research, OpenAI Dots, Google Antigravity), lengkap dengan screenshot dan pencocokan sumber. File v1 dan v2 tidak dihapus atau ditimpa.

## Identitas

| | |
|---|---|
| Proyek | Sinyal AI News |
| Pengaju | Reza Syahputra, solo founder (individu) |
| Email | redaksi@sinyalai.xyz |
| Telepon / WhatsApp | 0853-6382-2980 |
| Situs | https://sinyalai.xyz |
| Tahap | Produk berjalan publik (v0.12.0), belum ada revenue |
| Format demo | Tayangan langsung situs + walkthrough alur |

## Struktur PDF

1. Sampul: logo resmi (horizontal, versi gelap), judul, 4 angka kunci, identitas pengaju.
2. Deskripsi singkat (lihat di bawah) + daftar isi.
3. 01 Judul proyek dan masalah · 02 Target pengguna dan bukti kebutuhan (status hipotesis, bukti ada/belum ada, rencana validasi).
4. 03 Pendekatan AI (diagram 5 tahap), pembeda, nilai, batasan yang diakui, tabel tiga berita vs rilis resmi.
5. 04 Tahap saat ini (tiga screenshot berita + pencarian) + rundown demo 5 menit.
6. 05 Pendiri dan eksekusi, pasar dan positioning, peta enam kriteria penilaian, langkah berikutnya, kontak.

## Deskripsi singkat (363 kata, dihitung otomatis saat build)

Sinyal AI News (https://sinyalai.xyz) adalah media berita berbahasa Indonesia yang merangkum rilis resmi perusahaan AI dunia menjadi berita ringkas, netral, dan selalu menautkan sumber aslinya.

Masalahnya sederhana. Pengumuman penting di industri AI, seperti model baru, perubahan harga API, atau fitur agen, hampir selalu terbit pertama kali dalam bahasa Inggris di blog dan halaman rilis masing-masing perusahaan. Pembaca Indonesia yang perlu mengikutinya harus membuka banyak situs, menerjemahkan, lalu memilah sendiri mana yang penting.

Sinyal AI News menjalankan jalur redaksi otomatis. Dua kali sehari, pukul 10.35 dan 22.05 WIB, pipeline memantau 31 sumber resmi dari 21 perusahaan dan organisasi, memberi skor relevansi pada setiap rilis, membuang topik yang sudah pernah tayang, lalu memilih hingga tiga berita per edisi. Komponen AI-nya adalah model bahasa (lewat OpenRouter) yang berperan sebagai redaktur: menulis ulang rilis ke bahasa Indonesia dengan format piramida terbalik, menyebut sumber dan tanggal rilis di awal, menulis klaim perusahaan sebagai klaim, dan menjelaskan istilah teknis untuk pembaca awam.

Pembedanya ada pada lapisan pengaman di sekeliling model. Setiap keluaran harus lolos validator: atribusi sumber dan tanggal, batas panjang, larangan klise dan kata sifat penilai, serta larangan teks asing. Bila gagal, model menulis ulang hingga tiga kali. Seleksi dibatasi dua berita per perusahaan dan menjaga keseimbangan kategori. Validator ini memeriksa bentuk dan gaya, bukan kebenaran fakta, dan belum ada peninjauan manusia untuk tiap artikel. Karena itu setiap berita wajib menautkan rilis resminya agar pembaca bisa memeriksa sendiri.

Tahap saat ini: produk sudah berjalan publik sebagai versi 0.12.0. Sejak 5 Oktober 2026 sudah tayang 318 berita, dilengkapi pencarian dengan filter perusahaan, RSS, halaman Pedoman Pemberitaan Media Siber, dan 247 tes otomatis. Saya membangun dan mengoperasikannya sendiri sebagai solo founder. Yang belum ada: revenue, data pengguna, trafik, dan umpan balik terukur. Kebutuhan pembaca masih berupa hipotesis. Langkah berikutnya adalah wawancara pembaca sasaran, pengukuran kunjungan, dan audit akurasi atas sampel berita.

Format demo: tayangan langsung situs. Saya akan menelusuri satu berita dari rilis resmi sampai artikel berbahasa Indonesia, mencocokkan angkanya dengan sumber, lalu menunjukkan pencarian, filter perusahaan, dan cara alur otomatis bekerja.

Nilai yang diharapkan: developer, pengelola produk, dan peminat AI di Indonesia dapat mengikuti rilis AI penting dalam bahasa sendiri dengan lebih cepat, tanpa kehilangan akses ke sumber resminya.

## Angka yang dipakai dan sumbernya (diperiksa 3 Des 2026)

| Angka | Sumber |
|---|---|
| 318 berita tayang, 5 Okt – 2 Des 2026 (72 lain diarsipkan) | frontmatter `src/content/news/**/*.md`, dihitung ulang sore 3 Des |
| 31 sumber, 21 organisasi, 28 diambil otomatis | `scripts/sources.json` |
| 2 edisi/hari, 10.35 & 22.05 WIB, maks. 3 berita/edisi | `.github/workflows/auto-news.yml`, `docs/jadwal-tayang.md` |
| v0.12.0 (3 Des 2026) | `package.json`, commit `b147620` |
| 247 tes lulus | `npm run test` pagi 3 Des 2026 (dari catatan v1; tidak dijalankan ulang untuk v2) |
| 240 commit, mulai 15 Juli 2026 | `git log` |
| Berita Nous Research Hermes Agent v0.23.6 cocok | https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6 (API GitHub, 3 Des 2026; pencocokan angka per teks) |
| Berita OpenAI Dots cocok | https://openai.com/index/bringing-dots-to-more-people-in-chatgpt (3 Des 2026) |
| Berita Google Antigravity cocok | https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/ (3 Des 2026) |

## Yang sengaja tidak diklaim

Bebas halusinasi, sudah diverifikasi manusia, real-time, unik di pasar, angka efisiensi, data pengguna/trafik/revenue. Validator hanya memeriksa bentuk dan gaya.

## Hal terbuka (tidak menghalangi pengajuan)

- Bukti kebutuhan pembaca: belum ada, ditulis apa adanya.
- Ukuran pasar dan model bisnis: ditulis "belum dikaji".
- Afiliasi perusahaan (CPM) tidak dicantumkan di PDF; footer situs menyebutnya.

## Contoh berita di PDF

- https://sinyalai.xyz/berita/2026-12-02/nous-research-rilis-hermes-agent-v0-23-6-rangkum-586-pembaruan-sejak-versi/
- https://sinyalai.xyz/berita/2026-12-02/openai-perluas-akses-fitur-dots-di-chatgpt-ke-lebih-banyak-negara-dan-paket/
- https://sinyalai.xyz/berita/2026-11-30/google-antigravity-tambah-orchestrator-dan-swarm-untuk-rekayasa-perangkat-lunak/

Ketiganya terbuka di situs live (3 Des 2026). Screenshot diambil dari build lokal repo commit `b147620` dengan zona waktu UTC seperti CI, karena situs live tidak bisa diakses langsung dari lingkungan kerja Kay.

## Cara build ulang

Folder `build/` berisi `submission.html`, `deskripsi.md`, `build.py`, dan aset `img/`. Jalankan `python3 build.py <nama>.pdf` (butuh Python Playwright + Chromium, font DM Sans terpasang). Screenshot berita dibuat dengan `shots.py` dari hasil `TZ=UTC npx astro build` yang disajikan di localhost:8765. Script mengganti deskripsi, menghitung kata, dan melaporkan bila isi halaman menabrak footer.
