# Sinyal AI News — Naskah Sumber PDF v5

**PDF:** `submission-sinyal-ai-news-v5.pdf` (9 halaman A4, dibuat 3 Desember 2026 sore)
**Status:** siap ditinjau Mas Reza. **Belum didaftarkan dan belum diunggah.** File v1–v4 tidak dihapus atau ditimpa. v5 memperbaiki v4: halaman 5–6 di v4 tercetak sebagai salinan halaman deskripsi; kini kembali berisi Pendekatan AI dan Tahap & Demo.

## Perubahan dari v3
- Validasi masalah: data publik (EF EPI 2026, Reuters DNR 2026, e-Conomy SEA 2026, APJII 2026, GitHub Octoverse 2026), termasuk data APJII yang berlawanan, disajikan apa adanya.
- Bukti awal produk: GA4, Search Console (49 impresi, 1 klik, 3 bulan), distribusi manual via X.
- Halaman baru: Potensi pasar & positioning (lapisan pasar, perbandingan dengan The Rundown AI dan Artifisial, model bisnis sebagai hipotesis), Visi.
- Halaman baru: Tim, eksekusi, viabilitas (biodata dari rezasyahputra.com, biaya operasional).
- Sampul: angka "<1¢ biaya AI per berita" dan tautan repo publik.

## Struktur
1 Sampul · 2 Deskripsi (367 kata) · 3 Masalah + data + visi · 4 Pengguna + bukti awal · 5 Pendekatan AI + 3 contoh berita · 6 Tahap & demo · 7 Pasar & positioning · 8 Tim & viabilitas · 9 Ringkasan kriteria, langkah 3 bulan, tautan, kontak

## Deskripsi singkat (367 kata)

Sinyal AI News (https://sinyalai.xyz) adalah media berita berbahasa Indonesia yang merangkum rilis resmi perusahaan AI dunia menjadi berita ringkas, netral, dan selalu menautkan sumber aslinya.

Masalahnya nyata. Pengumuman penting di industri AI, seperti model baru, perubahan harga API, atau fitur agen, hampir selalu terbit pertama kali dalam bahasa Inggris di blog resmi masing-masing perusahaan. Padahal kemampuan bahasa Inggris Indonesia berada di peringkat 73 dari 117 negara (EF EPI 2026), dan kepercayaan publik terhadap berita tinggal 32% (Reuters Institute, 2026). Di sisi lain, 54% pekerja Indonesia sudah memakai AI generatif (e-Conomy SEA 2026) dan ada 6,34 juta developer Indonesia di GitHub. Merekalah yang perlu mengikuti perkembangan AI dengan cepat, dalam bahasa sendiri, dari sumber yang bisa diperiksa.

Sinyal AI News menjalankan jalur redaksi otomatis. Dua kali sehari, pukul 10.35 dan 22.05 WIB, pipeline memantau 31 sumber resmi dari 21 perusahaan dan organisasi, memberi skor relevansi, membuang topik yang sudah tayang, lalu memilih hingga tiga berita per edisi. Komponen AI-nya adalah model bahasa yang berperan sebagai redaktur: menulis ulang rilis ke bahasa Indonesia dengan format piramida terbalik, menyebut sumber dan tanggal di awal, dan menulis klaim perusahaan sebagai klaim. Setiap keluaran harus lolos validator atribusi dan gaya; bila gagal, model menulis ulang hingga tiga kali. Validator memeriksa bentuk, bukan kebenaran fakta. Karena itu setiap berita wajib menautkan rilis resminya.

Tahap saat ini: produk berjalan publik (v0.12.0) dengan 318 berita sejak 5 Oktober 2026, kode terbuka di GitHub, Google Analytics dan Search Console aktif, serta distribusi manual lewat X. Traksi pembaca masih awal; Search Console mencatat 49 impresi dalam tiga bulan. Yang sudah terbukti adalah efisiensi: total biaya model AI sejak awal sekitar US$2,10, kurang dari satu sen dolar per berita, dengan hosting gratis.

Saya membangunnya sendiri sebagai solo founder, dengan latar jurnalistik, riset pasar, dan praktik AI workflow. Langkah berikutnya adalah wawancara pembaca, kanal distribusi otomatis, dan audit akurasi berkala.

Visi saya: Sinyal AI News adalah langkah awal menuju model media baru, ketika manusia menyediakan fakta dan data yang akurat, lalu AI agent mengolah dan menyebarkannya. Tanggung jawab redaksional tetap di tangan manusia, dalam hal ini saya sebagai founder.

Format demo: tayangan langsung situs, menelusuri satu berita dari rilis resmi sampai artikel berbahasa Indonesia, lalu mencocokkan angkanya dengan sumber.

## Data dan sumber

| Data | Nilai | Sumber |
|---|---|---|
| Pengguna internet Indonesia | 235,26 jt, penetrasi 81,72% | APJII 2026 (8.700 responden, 1 Feb–15 Mar 2026) |
| Warga belum mengakses AI | 81,8% (2025: 72,7%) | APJII 2026 |
| Gen Z pengguna AI terbesar | 29,4% | APJII 2026 (via Bisnis.com 22 Jun 2026) |
| Kemampuan bahasa Inggris | #73 dari 117, skor 469 (global 485) | EF EPI 2026 fact sheet Indonesia; rilis 18 Nov 2026 |
| Kepercayaan pada berita | 32% (−4), global 37% | Reuters Institute DNR 2026, Indonesia |
| Berita dari media sosial / WhatsApp | 64% / 56% | Reuters Institute DNR 2026, Indonesia |
| Membayar berita online | 17% | Reuters Institute DNR 2026, Indonesia |
| Pekerja pakai AI generatif | 54%, ±105 jt | e-Conomy SEA 2026 (Google, Temasek, Bain) via Bisnis.com 12 Nov 2026 |
| Pengguna AI bulanan | 162 jt | e-Conomy SEA 2026 |
| Developer Indonesia di GitHub | 6,34 jt (Sep 2026), ke-7 | GitHub Octoverse 2026 |
| The Rundown AI | 3,5 jt+ pembaca aktif (klaim penerbit), gratis, sponsor | therundown.ai/advertise-with-us |
| Artifisial | newsletter AI mingguan Indonesia | Product Hunt |
| Search Console sinyalai.xyz | 3 bulan: 1 klik, 49 impresi, CTR 2%, posisi 6,9 | screenshot Mas Reza, 3 Des 2026 |
| GA4 realtime | 3 pengguna/30 menit (potret sesaat) | screenshot Mas Reza, 3 Des 2026 ±17.20 WIB |
| Biaya OpenRouter | total US$2,1049 sejak 4 Okt 2026; 30 hari US$1,15; limit US$5/minggu | screenshot Mas Reza |
| Domain .xyz | US$15/tahun (harga standar registry) | gen.xyz/pricing |
| Biaya AI per berita | ±US$0,007 (2,1049 ÷ 318) | perhitungan Kay |
| Distribusi | manual via X @proyek_reza | Mas Reza |
| Biodata founder | lihat hlm. 8 | rezasyahputra.com dan /about |

## Keputusan Mas Reza yang sudah diterapkan
- Afiliasi: Cyber Digital (AI Innovation & Business Consultant) dan "PT Cakrawala Prima Berdikari (Komisaris)".
- Hasil kerja HaloZakat/properti disebut sebagai pengalaman, tanpa angka Rp.

## Yang ditulis sebagai hipotesis, bukan keputusan
- Model bisnis: sponsor, lisensi pipeline B2B, kanal WhatsApp/Telegram. Silakan coret bila tidak sesuai.

## Build ulang
`build-v2/`: `submission.html`, `deskripsi-v4.md`, `build.py`, `shots.py`, `img/`. Jalankan `python3 build.py <nama>.pdf`.
