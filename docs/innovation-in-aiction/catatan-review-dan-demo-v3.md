# Catatan Review dan Demo v3: Sinyal AI News (Innovation in AIction)

> v2: isi bagian 1–6 sama dengan v1; bagian 7 diperbarui. PDF acuan: `submission-sinyal-ai-news-v3.pdf`. v3: bagian 3 dan 5 memakai tiga berita pilihan Mas Reza.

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

Ketiganya terbuka di situs live dan sumbernya dicocokkan pada 3 Des 2026.

**A. Nous Research, Hermes Agent v0.23.6** (artikel utama untuk walkthrough)
- Berita: https://sinyalai.xyz/berita/2026-12-02/nous-research-rilis-hermes-agent-v0-23-6-rangkum-586-pembaruan-sejak-versi/
- Sumber: https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6 (terbit 2 Des 2026 05.35 UTC)
- Ditemukan di catatan rilis (pencarian teks, bukan baca penuh): 586 PR sejak v0.23.5; Feishu, QQ Bot, DingTalk, Weixin; ByteRover, RetainDB; 2.533 commit, 4.998 berkas, +165.466/−103.936 baris, 974 isu; v0.24.0.
- Angka cocok untuk didemokan: buka rilis GitHub, tunjukkan "586" dan "974".

**B. OpenAI, Dots di ChatGPT**
- Berita: https://sinyalai.xyz/berita/2026-12-02/openai-perluas-akses-fitur-dots-di-chatgpt-ke-lebih-banyak-negara-dan-paket/
- Sumber: https://openai.com/index/bringing-dots-to-more-people-in-chatgpt (2 Des 2026)
- Cocok: global di Plus, Pro, Business Standard, Business Premium; EEA, Inggris, Swiss; bawaan di Enterprise; diperkenalkan September.

**C. Google, Antigravity Orchestrator dan /swarm**
- Berita: https://sinyalai.xyz/berita/2026-11-30/google-antigravity-tambah-orchestrator-dan-swarm-untuk-rekayasa-perangkat-lunak/
- Sumber: https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/ (30 Nov 2026)
- Cocok: Orchestrator, /swarm, Remote Agents; Gemini 4 Neon, Hydrogen, Carbon; lebih dari 50 alat dan server MCP; Terminal-Bench 4.0 19% lebih cepat dan kuota 24% lebih hemat.
- Catatan kecil: artikel sumber ditulis Lindsay Schneider dan memuat wawancara Varun Mohan. Berita kita menulis Mohan "memperkenalkan" fitur; masih bisa diterima, tapi bila ditanya sebut sumbernya artikel blog Google yang menampilkan Mohan. Kalimat "dikembangkan di bawah Google DeepMind" belum saya cocokkan.
- Tanggal: tayang 30 Nov (UTC). Situs memformat tanggal mengikuti zona waktu build (CI = UTC). Pembaca WIB yang membuka setelah tengah malam tetap melihat 30 Nov, tapi berita yang terbit setelah 17.00 UTC bisa tampak "sehari mundur" bagi pembaca WIB. Bukan penghalang submisi.

**Artikel cadangan: Mistral AI, GLM-5.4** (dipakai di v1/v2)
- https://sinyalai.xyz/berita/2026-12-02/mistral-ai-hadirkan-model-glm-5-4-dari-z-ai-di-hari-pertama-rilis (detail cocok, lihat v1).

**Artikel peringatan jujur (jangan dipakai sebagai contoh unggulan): Salesforce, paket agen dan MCP**
- Berita: https://sinyalai.xyz/berita/2026-12-02/salesforce-rilis-paket-baru-untuk-agen-ai-akses-mcp-resmi-dan-tiga-tingkat-harga
- Sumber: https://www.salesforce.com/news/stories/agents-pricing-packaging-update/
- Temuan: berita menulis tiga tingkat harga "berlaku mulai 1 Januari 2026". Pada halaman sumber saya tidak menemukan frasa "1 Januari" atau tanggal berlaku itu (yang ada: 21 Januari untuk fitur keamanan, Februari, 8 Maret 2027). Tahun 2026 juga tidak masuk akal untuk berita 2 Desember 2026. Pemeriksaan saya hanya pencarian teks, bukan pembacaan penuh, jadi **perlu dicek ulang** sebelum dikatakan salah.
- Gunanya di demo: contoh nyata mengapa validasi otomatis bukan pemeriksaan fakta, dan mengapa tautan sumber ada. **Keputusan Mas Reza:** perbaiki artikel ini dulu atau tidak (di luar lingkup tugas ini, saya tidak mengubah apa pun).

## 4. Screenshot cadangan

- `build-v2/img/shot-nous.png`, `shot-dots.png`, `shot-antigravity.png`: bagian atas tiga berita, diambil 3 Des 2026 dari build lokal repo (commit `b147620`, `TZ=UTC` seperti CI), diperiksa visual. Isinya sama dengan situs live tetapi bukan tangkapan langsung dari sinyalai.xyz.
- `screenshots/01-artikel-mistral-glm-5-4.png` dan `02-halaman-berita.png`: dari v1.
- Rekaman layar belum dibuat.

## 5. Skrip demo 5 menit

Belum pernah dilatih. Waktu di bawah hanya perkiraan; latih sekali dengan penghitung waktu.

| Waktu | Isi | Yang ditunjukkan |
|---|---|---|
| 0:00–0:45 | **Masalah dan pengguna.** Rilis AI terbit dalam bahasa Inggris di puluhan situs. Pembaca Indonesia menyisir dan menerjemahkan sendiri. Katakan jujur: kebutuhan ini hipotesis, validasi sedang dimulai. | Slide atau beranda https://sinyalai.xyz |
| 0:45–1:45 | **Solusi dan komponen AI.** Pantau 31 sumber, seleksi dengan skor dan deduplikasi, penulis AI, validator (hingga 3 percobaan), tayang 2 edisi per hari. | Halaman Tentang bagian "Cara kerja redaksi"; sebutkan alur otomatis |
| 1:45–3:15 | **Walkthrough produk.** Buka berita Nous Research Hermes Agent v0.23.6: teras berisi sumber dan tanggal. Klik tautan ke rilis GitHub dan cocokkan angka 586 PR / 974 isu. Bila waktu cukup, tunjukkan sekilas berita Dots atau Antigravity. | Artikel + sumber berdampingan |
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

## 7. Status pertanyaan (v2)

1. **Peserta: terjawab.** Reza Syahputra, solo founder (individu). Kontak 0853-6382-2980, redaksi@sinyalai.xyz. Sudah masuk PDF v2.
2. **Bukti kebutuhan/traksi:** belum ada; PDF v2 menyatakan "belum tersedia" beserta rencana validasi. Kirim bila ada data nyata.
3. **Berita Salesforce:** masih menunggu keputusan. Screenshot pencarian di PDF v2 sengaja dipotong agar kartu berita itu tidak tampil.
4. **Profil pendiri dan afiliasi:** PDF v2 menulis "Konsultan AI Innovation & Business"; nama perusahaan tidak dicantumkan. Konfirmasi atau ubah.
5. **Field di balik login AIClub:** tetap belum diverifikasi.
