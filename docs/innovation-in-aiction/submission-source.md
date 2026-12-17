# Sinyal AI News

**Pengajuan: Innovation in AIction: AI Talkshow & Curated Demo Day** (8 Desember 2026)

> **STATUS: DRAF, BELUM FINAL.** Bagian bertanda **PERLU KONFIRMASI** menunggu data dari pengaju. Dokumen belum didaftarkan dan belum diunggah.

| | |
|---|---|
| Proyek | Sinyal AI News |
| Situs | https://sinyalai.xyz |
| Kode | https://github.com/vibe-coder-eja/sinyalai-news |
| Peserta / tim | **PERLU KONFIRMASI** (nama, individu atau tim maksimal 4 orang, peran) |
| Tahap | Produk berjalan publik (versi 0.12.0, rilis 3 Desember 2026) |

## 1. Judul proyek dan masalah yang diselesaikan

**Sinyal AI News: redaksi AI yang merangkum rilis resmi industri AI ke bahasa Indonesia, dengan tautan ke sumber aslinya.**

Industri AI bergerak cepat, dan sebagian besar pengumumannya pertama kali terbit dalam bahasa Inggris di blog atau halaman rilis perusahaan. Pembaca Indonesia yang ingin mengikutinya harus membuka banyak situs satu per satu, menerjemahkan, lalu menimbang sendiri mana yang penting. Sinyal AI News mengerjakan penyisiran itu dan menyajikan hasilnya sebagai berita singkat berbahasa Indonesia yang menjawab tiga hal: apa yang baru diumumkan, mengapa itu penting, dan di mana sumber resminya.

## 2. Target pengguna dan bukti kebutuhan

**Target pengguna (hipotesis awal):** pembangun produk dan developer, pengelola produk, serta peminat AI di Indonesia yang perlu mengikuti rilis AI berbahasa sumber secara efisien.

**Bukti kebutuhan: belum tersedia.** Kami belum memiliki data pengguna, trafik, umpan balik, atau wawancara yang dapat dikutip. **PERLU KONFIRMASI:** isi bagian ini hanya bila ada bukti nyata yang boleh dibagikan (umpan balik pembaca, jumlah pengunjung dengan sumber dan tanggal ukur).

**Rencana validasi:** (1) wawancara singkat dengan pembaca sasaran tentang cara mereka memantau rilis AI saat ini; (2) memasang pengukuran kunjungan dan pembaca berulang di situs; (3) meminta umpan balik dari pembaca di acara ini dan komunitas AI.

## 3. Pendekatan AI, pembeda, dan nilai yang diharapkan

**Pendekatan AI.** Alur otomatis berjalan dua kali sehari lewat GitHub Actions:

1. **Memantau** 31 sumber terdaftar dari 21 perusahaan dan organisasi (28 diambil otomatis lewat RSS, Atom, halaman HTML, dan catatan rilis).
2. **Menyeleksi** kandidat dengan skor prioritas per kategori, fokus edisi (pagi: rilis model dan produk; malam: fitur, penerapan, riset), batas dua berita per perusahaan, keseimbangan kategori, dan pembanding topik yang membuang rilis sama.
3. **Menulis** dengan model bahasa lewat OpenRouter (model bawaan `minimax/minimax-m3`) berperan sebagai Redaktur Sinyal AI News: format piramida terbalik, nama sumber dan tanggal rilis di awal, klaim perusahaan ditulis sebagai klaim.
4. **Memvalidasi** keluaran: atribusi sumber dan tanggal, batas panjang, larangan klise dan kata sifat penilai, larangan teks asing. Keluaran ditolak lalu ditulis ulang hingga tiga percobaan.
5. **Menayangkan:** menjalankan tes, menyimpan artikel ke repositori, membangun situs statis, dan deploy ke GitHub Pages.

**Pembeda.** Bukan terjemahan otomatis biasa: ada aturan redaksi tertulis, validator, deduplikasi topik, dan setiap berita menautkan sumber resmi. Jalur otomatis tidak melibatkan peninjauan manusia atas tiap artikel. Validasi memeriksa bentuk dan kepatuhan gaya, bukan fakta, jadi kami tidak mengklaim berita bebas kesalahan.

**Nilai yang diharapkan (hipotesis):** menghemat waktu pembaca Indonesia dalam memantau rilis AI dan menjadi rujukan berbahasa Indonesia yang selalu menyertakan sumber.

## 4. Tahap saat ini dan format demo

**Tahap:** produk berjalan publik di https://sinyalai.xyz (versi 0.12.0). Per 3 Desember 2026 repositori memuat 318 berita tayang (5 Oktober sampai 2 Desember 2026), pencarian berita dengan filter perusahaan, RSS, halaman Tentang dan Pedoman Pemberitaan Media Siber, serta 247 tes otomatis yang lulus pada saat pemeriksaan.

**Format demo (5 menit + tanya jawab 3 menit):** tayangan langsung situs. Menelusuri satu berita dari rilis resmi sumber hingga artikel Indonesia, lalu pencarian dan filter perusahaan, lalu gambaran alur otomatis.

## 5. Deskripsi singkat (354 kata)

Sinyal AI News (https://sinyalai.xyz) adalah media berita berbahasa Indonesia yang merangkum rilis resmi perusahaan AI dunia menjadi berita ringkas, netral, dan selalu bertaut ke sumber aslinya. Industri AI bergerak cepat, dan sebagian besar pengumumannya pertama kali muncul dalam bahasa Inggris di blog atau halaman rilis perusahaan. Pembaca Indonesia yang ingin mengikuti perkembangan itu harus menyisir puluhan situs sendiri, lalu menerjemahkan dan menimbang mana yang penting. Itulah masalah yang kami selesaikan.

Sistem kami bekerja sebagai jalur redaksi otomatis. Pipeline memantau 31 sumber resmi dari 21 perusahaan dan organisasi (RSS, Atom, halaman HTML, dan catatan rilis), memberi skor relevansi pada setiap kandidat, membuang topik yang sudah pernah tayang, lalu memilih sampai tiga berita untuk tiap edisi. Dua edisi terbit setiap hari, pukul 10.35 dan 22.05 WIB. Komponen AI-nya adalah penulis berbasis model bahasa (lewat OpenRouter) yang berperan sebagai Redaktur Sinyal AI News. Ia menulis ulang rilis ke bahasa Indonesia dengan format berita piramida terbalik, nama sumber dan tanggal rilis di awal, klaim perusahaan ditulis sebagai klaim, serta penjelasan istilah untuk pembaca awam.

Pembeda kami bukan sekadar terjemahan otomatis, melainkan lapisan pengaman di sekeliling model. Keluaran AI harus lolos validator (atribusi sumber dan tanggal, batas panjang judul dan ringkasan, larangan klise dan kata sifat penilai, larangan teks asing); bila ditolak, model diminta menulis ulang hingga tiga kali. Seleksi memakai skor prioritas per kategori, batas dua berita per perusahaan, keseimbangan kategori, dan pembanding topik agar rilis yang sama tidak tayang dua kali. Validasi ini memeriksa bentuk dan kepatuhan gaya, bukan pengecekan fakta atas setiap artikel. Karena itu setiap berita menautkan sumber resminya agar pembaca dapat memverifikasi sendiri.

Tahap saat ini: produk sudah berjalan publik di sinyalai.xyz sebagai versi 0.12.0, dengan 318 berita tayang antara 5 Oktober dan 2 Desember 2026, pencarian berita dengan filter perusahaan, RSS, dan 247 tes otomatis. Kami belum memiliki data pengguna, trafik, atau umpan balik terukur; kebutuhan pembaca masih berupa hipotesis yang akan kami uji. Format demo: tayangan langsung situs, menelusuri satu berita dari rilis sumber hingga artikel Indonesia, lalu pencarian dan filter.

Nilai yang diharapkan: menghemat waktu pembaca Indonesia yang perlu memantau rilis AI, dan menjadi rujukan berbahasa Indonesia yang selalu menyertakan sumber.

## 6. Pemetaan terhadap kriteria penilaian

| Kriteria | Yang kami tunjukkan | Yang belum ada |
|---|---|---|
| Validasi masalah dan pengguna (20%) | Masalah jelas (rilis berbahasa Inggris tersebar di banyak situs) | Bukti pengguna; rencana validasi di bagian 2 |
| Solusi dan diferensiasi AI (20%) | Penulis AI dengan aturan redaksi, validator, seleksi dan deduplikasi topik, tautan sumber | Belum ada evaluasi akurasi faktual terukur |
| Kesiapan produk dan bukti demo (20%) | Situs publik, dua edisi harian otomatis, pencarian, RSS, tes otomatis | Metrik penggunaan |
| Potensi pasar dan positioning (15%) | Posisi: media berita AI berbahasa Indonesia berbasis rilis resmi dan bersumber | Ukuran pasar dan model bisnis belum dikaji. **PERLU KONFIRMASI** |
| Kemampuan dan eksekusi tim (15%) | Riwayat rilis terdokumentasi (versi 0.12.0, catatan perubahan, tes) | Profil tim. **PERLU KONFIRMASI** |
| Traksi/viabilitas (10%) | Operasional otomatis sejak Oktober 2026 | Angka traksi dan biaya operasional. **PERLU KONFIRMASI** |

## 7. Tautan

- Situs: https://sinyalai.xyz
- Kode dan catatan rilis: https://github.com/vibe-coder-eja/sinyalai-news (rilis v0.12.0)
- Tentang dan prinsip editorial: https://sinyalai.xyz/tentang
