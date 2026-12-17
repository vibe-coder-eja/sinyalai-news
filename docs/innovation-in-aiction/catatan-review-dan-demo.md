# Catatan Review dan Demo: Sinyal AI News (Innovation in AIction)

Disusun 3 Desember 2026. Status: **draf untuk ditinjau**. Belum ada yang didaftarkan atau diunggah.

## 1. Fakta beserta bukti

Semua angka diperiksa pada 3 Desember 2026 dari repositori lokal yang sudah ditarik ke commit terbaru (`b147620`) dan dari situs publik.

| Fakta | Nilai | Bukti / cara ukur |
|---|---|---|
| Situs publik aktif | HTTP 200 untuk beranda, `/tentang`, `/pedoman-media-siber`, `/rss.xml`, `/berita/search-index.json` | `curl` ke https://sinyalai.xyz pada 3 Des 2026 |
| Versi | 0.12.0 (rilis 3 Des 2026) | `package.json`, GitHub Release v0.12.0 |
| Sumber terdaftar | 31 sumber, 21 perusahaan/organisasi; 28 diambil otomatis (21 rss, 6 html, 1 updates), 3 bertipe `page` (manual, tidak diambil) | `scripts/sources.json`, dihitung dengan skrip |
| Berita tayang | 318 (tidak berstatus draf atau arsip), tanggal sumber 5 Okt sampai 2 Des 2026; 72 berita lain diarsipkan | Penghitungan frontmatter `src/content/news/**/*.md` |
| Edisi otomatis | 2 per hari: pagi 10.35 WIB, malam 22.05 WIB; kuota 3 berita per edisi | `.github/workflows/auto-news.yml`, `docs/jadwal-tayang.md` |
| Model penulis | Bawaan `minimax/minimax-m3` lewat OpenRouter, suhu 0,2, hingga 3 percobaan bila ditolak validator. Dapat diganti lewat variabel `OPENROUTER_MODEL` | `scripts/lib/ai-writer.mjs` |
| Tes otomatis | 247 tes lulus (21 berkas). Satu run awal sempat gagal 1 tes lalu lulus pada pengulangan, tanpa perubahan kode (kemungkinan flaky) | `npm run test` pada 3 Des 2026 |
| Fitur situs | Pencarian + filter perusahaan, RSS, tombol bagikan, Tentang, Pedoman Pemberitaan Media Siber | Kode di `src/pages/`, `src/lib/` |
| Umur proyek | Commit pertama 15 Juli 2026, 240 commit | `git log` |
| Review manusia | **Tidak ada peninjauan manusia per artikel pada jalur otomatis.** Workflow menjalankan tes, lalu bot mengkomit artikel langsung ke `main` dan men-deploy | `auto-news.yml` (langkah test, commit `chore(news): automated edition broadcast`, deploy) |

### Yang tidak boleh diklaim
- Bukan "bebas halusinasi", "diverifikasi", "real-time", "unik", atau angka efisiensi. Validator memeriksa bentuk dan gaya, bukan fakta. Contoh nyata di bagian 3.
- Tidak ada data pengguna, trafik, umpan balik, atau revenue yang dapat dikutip.

## 2. Hipotesis (terpisah dari fakta)

- Pembaca sasaran: developer, pengelola produk, peminat AI Indonesia. Belum divalidasi.
- Mereka kesulitan memantau rilis AI berbahasa Inggris dan mau berita Indonesia berbasis rilis resmi. Belum divalidasi.
- Tautan sumber di tiap berita cukup untuk membangun kepercayaan. Belum diuji.
- Model bisnis dan ukuran pasar: belum dikaji.

## 3. Artikel untuk demo

**Artikel utama (diverifikasi): Mistral AI, GLM-5.4**
- Berita: https://sinyalai.xyz/berita/2026-12-02/mistral-ai-hadirkan-model-glm-5-4-dari-z-ai-di-hari-pertama-rilis
- Sumber resmi: https://mistral.ai/news/glm-5-4/
- Diperiksa langsung terhadap halaman sumber (3 Des 2026), cocok: konteks 1 juta token, output hingga 128 ribu token, input gambar, arsitektur Loop Transformer, 28 lapisan dua iterasi, harga 1,4 / 0,14 / 4,4 dolar AS per juta token, harga sama dengan GLM-5.3, titik akhir regional Uni Eropa.
- **Belum dicocokkan:** klaim "kebijakan tanpa retensi data" dan kalimat penutup tentang "Mistral Large 4 dan GLM-5.4" (paragraf informasi pendamping). Jangan dibacakan sebagai fakta terverifikasi.

**Artikel peringatan jujur (jangan dipakai sebagai contoh unggulan): Salesforce, paket agen dan MCP**
- Berita: https://sinyalai.xyz/berita/2026-12-02/salesforce-rilis-paket-baru-untuk-agen-ai-akses-mcp-resmi-dan-tiga-tingkat-harga
- Sumber: https://www.salesforce.com/news/stories/agents-pricing-packaging-update/
- Temuan: berita menulis tiga tingkat harga "berlaku mulai 1 Januari 2026". Pada halaman sumber saya tidak menemukan frasa "1 Januari" atau tanggal berlaku itu (yang ada: 21 Januari untuk fitur keamanan, Februari, 8 Maret 2027). Tahun 2026 juga tidak masuk akal untuk berita 2 Desember 2026. Pemeriksaan saya hanya pencarian teks, bukan pembacaan penuh, jadi **perlu dicek ulang** sebelum dikatakan salah.
- Gunanya di demo: contoh nyata mengapa validasi otomatis bukan pemeriksaan fakta, dan mengapa tautan sumber ada. **Keputusan Mas Reza:** perbaiki artikel ini dulu atau tidak (di luar lingkup tugas ini, saya tidak mengubah apa pun).

## 4. Screenshot cadangan (diambil 3 Des 2026, diperiksa visual)

- `screenshots/01-artikel-mistral-glm-5-4.png`: halaman artikel, dengan nama penulis RSAIN, tanggal, tombol bagikan.
- `screenshots/02-halaman-berita.png`: pencarian "mcp" di `/berita` menampilkan 3 berita.
- Keduanya diambil dengan Chrome tanpa kepala dari situs publik. Footer menampilkan nama "Reza Syahputra" dan "Cakrawala Prima Berdikari", jadi pastikan boleh dipublikasikan. Tidak ada kredensial atau data pribadi lain. Rekaman layar tidak dibuat.

## 5. Skrip demo 5 menit

Belum pernah dilatih. Waktu di bawah hanya perkiraan; latih sekali dengan penghitung waktu.

| Waktu | Isi | Yang ditunjukkan |
|---|---|---|
| 0:00–0:45 | **Masalah dan pengguna.** Rilis AI terbit dalam bahasa Inggris di puluhan situs. Pembaca Indonesia menyisir dan menerjemahkan sendiri. Katakan jujur: kebutuhan ini hipotesis, validasi sedang dimulai. | Slide atau beranda https://sinyalai.xyz |
| 0:45–1:45 | **Solusi dan komponen AI.** Pantau 31 sumber, seleksi dengan skor dan deduplikasi, penulis AI, validator (hingga 3 percobaan), tayang 2 edisi per hari. | Halaman Tentang bagian "Cara kerja redaksi"; sebutkan alur otomatis |
| 1:45–3:15 | **Walkthrough produk.** Buka berita Mistral GLM-5.4: teras berisi sumber dan tanggal, klaim tertaut. Klik tautan ke rilis asli Mistral dan cocokkan satu angka (misalnya konteks 1 juta token). | Artikel + sumber berdampingan |
| 3:15–4:15 | **Fitur pencarian.** Cari "mcp" dan filter perusahaan; tunjukkan RSS dan Pedoman Media Siber. | `/berita/?q=mcp` |
| 4:15–5:00 | **Bukti dan langkah berikutnya.** Fakta: 318 berita, 247 tes, rilis 0.12.0. Batasan: tanpa review manusia per artikel, belum ada data pengguna. Langkah: wawancara pembaca, pengukuran kunjungan, evaluasi akurasi faktual atas sampel berita. | Slide ringkas |

## 6. Perkiraan tanya jawab 3 menit

1. **"Bagaimana mencegah halusinasi?"** Jujur: tidak dicegah sepenuhnya. Prompt melarang menambah angka di luar sumber, validator memeriksa atribusi dan gaya, tiap berita tertaut ke sumber. Tidak ada fact-check otomatis maupun review manusia per artikel. Rencana: audit sampel berkala.
2. **"Siapa penggunanya, mana buktinya?"** Belum ada data. Hipotesis dan rencana validasi sudah dituliskan.
3. **"Apa bedanya dengan menerjemahkan lewat chatbot atau agregator?"** Aturan redaksi tertulis, seleksi dan deduplikasi, dua edisi terjadwal, satu tempat berbahasa Indonesia dengan sumber. Jangan klaim unik.
4. **"Hak cipta dan sumber?"** Berita ditulis ulang dan menautkan sumber resmi; **PERLU KONFIRMASI** kebijakan resmi sebelum menjawab detail.
5. **"Bagaimana monetisasi?"** Belum dikaji. **PERLU KONFIRMASI** jawaban Mas Reza.
6. **"Biaya operasional dan model yang dipakai?"** Model bawaan MiniMax M3 lewat OpenRouter, dapat diganti. Biaya per bulan belum saya ketahui. **PERLU KONFIRMASI**.
7. **"Kenapa berita Salesforce menyebut 2026?"** (bila ditanya) Akui sebagai contoh keterbatasan, jelaskan bahwa itu temuan saat persiapan, dan sebutkan rencana perbaikan.

## 7. Pertanyaan untuk Mas Reza

1. **Nama peserta dan bentuk pendaftaran** (individu atau tim, maksimal 4). Footer situs menyebut "Dibangun oleh Reza Syahputra", tetapi saya tidak menyimpulkan identitas tim dari situ. Tulis nama dan peran yang ingin dicantumkan, juga apakah "Cakrawala Prima Berdikari" disebut.
2. **Bukti kebutuhan atau traksi** yang boleh dikutip (umpan balik nyata, kunjungan, pembaca berulang), lengkap dengan tanggal ukur. Bila tidak ada, PDF tetap menyatakan "belum tersedia".
3. **Perbaiki berita Salesforce dulu?** Dan boleh tidak PDF menyebut batas peninjauan manusia seperti yang tertulis (tanpa review per artikel)?
4. **Hadir offline 8 Desember 2026** dan bagian apa yang ingin ditampilkan atau disembunyikan? Boleh tidak screenshot beserta nama di footer dipakai?
5. **Field dan batas file di balik login AIClub:** bagikan field non-sensitif bila berbeda dari yang diasumsikan.
