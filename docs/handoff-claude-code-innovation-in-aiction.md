# Handoff Claude Code — Pendaftaran Sinyal AI News: Innovation in AIction

**Status:** instruksi persiapan, belum didaftarkan.  
**Disusun:** 3 Desember 2026 WIB.  
**Prioritas:** tinggi — batas submisi **Kamis, 3 Desember 2026 pukul 23.59 WIB**. Dahulukan PDF yang layak diajukan daripada materi tambahan.

## Mandat dan batas pekerjaan

Siapkan dokumen pendaftaran untuk proyek **Sinyal AI News**. Mas Reza akan meninjau, masuk ke AIClub, mengisi formulir, mengunggah PDF, dan mengirim sendiri. **Jangan melakukan pendaftaran, login, upload, submit, mengirim email, atau bergabung grup atas nama Mas Reza.** Jangan mengubah aplikasi, menjalankan pipeline yang menerbitkan konten, melakukan deploy, commit, atau push untuk tugas ini. Jangan membuka `.env` atau meminta kredensial.

Ini bukan instruksi membuat fitur baru. Gunakan kondisi proyek yang benar-benar ada, bukan sekadar visi. Jika informasi krusial tidak tersedia, ajukan pertanyaan singkat ke Mas Reza; bila tidak bisa dijawab cepat, beri penanda `PERLU KONFIRMASI` pada naskah kerja dan sebutkan jelas dalam handoff, jangan mengarang.

## Fakta acara — sumber publik

- Acara: **Innovation in AIction: AI Talkshow & Curated Demo Day**, gratis, tatap muka.
- Lokasi/waktu: Selasa, 8 Desember 2026, 09.00–16.30 WIB, Telkom Landmark Tower, Jl. Jend. Gatot Subroto Kav. 52, Jakarta Selatan.
- Deadline submisi: **3 Desember 2026, 23.59 WIB**. Kurasi 3–4 Desember; 10 tim diumumkan 4 Desember.
- Individu atau tim maksimal 4 orang; tahap ide/konsep dan tanpa revenue boleh, validasi kualitatif juga boleh.
- Sumber: https://aiclub.id/event/innovation-in-aiction (dibaca via Firecrawl pada 3 Desember 2026). Link daftar: https://aiclub.id/event/innovation-in-aiction/daftar.
- Halaman meminta masuk akun AIClub terlebih dahulu. Halaman daftar yang diperiksa tanpa login menampilkan layar masuk; **field formulir, batas ukuran/jumlah file dan persyaratan setelah login belum diketahui**. Jangan mengklaim pendaftaran acara otomatis sama dengan submisi proyek; Mas Reza perlu memastikan kedua langkah di antarmuka.
- Jam hitung mundur dinamis pada scrape tidak konsisten dengan waktu lokal; gunakan tenggat eksplisit 23.59 WIB dan cek kembali halaman oleh Mas Reza.

### Persyaratan PDF yang disebut halaman

1. Judul proyek dan masalah yang diselesaikan.
2. Target pengguna/penerima manfaat dan bukti kebutuhannya.
3. Pendekatan AI, pembeda, dan nilai yang diharapkan.
4. Tahap saat ini dan format demo.
5. Deskripsi singkat **disarankan 300–500 kata**. Ini rekomendasi halaman, bukan klaim batas wajib. Tulis deskripsi berdiri sendiri dan hitung jumlah katanya.

### Penilaian

| Kriteria | Bobot |
|---|---:|
| Validasi masalah dan pengguna | 20% |
| Solusi dan diferensiasi AI | 20% |
| Kesiapan produk dan bukti demo | 20% |
| Potensi pasar dan positioning | 15% |
| Kemampuan dan eksekusi tim | 15% |
| Traksi/viabilitas | 10% |

Format acara: presentasi 5 menit + tanya jawab 3 menit. Tampilkan masalah dan pengguna, solusi dan komponen AI, walkthrough produk/prototipe, bukti, serta langkah berikutnya.

## Konteks proyek dan sumber kebenaran

Root kerja: `C:/Users/cber/hermes-agent-project-2026/sinyalai-news/`. Baca `CLAUDE.md` dan kondisi git terlebih dahulu; pertahankan perubahan yang sudah ada. Prioritaskan sumber terkini:

1. `README.md` — posisi produk, fitur, pipeline, deployment dan cara verifikasi. Di sana Sinyal AI News dijelaskan sebagai portal berita statis bahasa Indonesia untuk merangkum rilis resmi industri AI secara ringkas, netral, dan bersumber.
2. `scripts/generate-news.mjs`, `scripts/lib/ai-writer.mjs`, `scripts/lib/validate.mjs`, `scripts/lib/editor.mjs`, `scripts/sources.json`, `.github/workflows/auto-news.yml`, dan `scripts/README.md` — telusuri secukupnya untuk memastikan alur sebenarnya, guardrail, sumber, penjadwalan dan apakah review manusia diwajibkan pada jalur otomatis. **Jangan samakan validasi otomatis dengan fact-check atau review manusia atas setiap artikel.**
3. `src/content/news/`, `src/pages/`, `src/lib/`, dan bila tersedia `https://sinyalai.xyz` — cari contoh artikel, tautan sumber dan alur yang bisa ditunjukkan, serta verifikasi akses publik sebelum memakai sebagai bukti demo. Hindari mengutip data terkini/kuantitatif tanpa cara ukur, tanggal, dan sumber yang jelas.
4. `docs/panduan-konten.md`, `docs/jadwal-tayang.md`, `docs/prd.md`, `brand-playbook/Sinyal-AI-Lean-Brand-Playbook-v1.0.docx` — konteks editorial dan positioning; PRD Juli 2026 adalah historis dan dapat bertentangan dengan implementasi terkini. Utamakan kode dan README; verifikasi klaim sebelum dipakai.

**Arah awal, bukan fakta validasi:** audiens yang mungkin adalah builder/developer, pengelola produk dan peminat AI Indonesia yang perlu mengikuti rilis AI berbahasa sumber secara efisien. Nilai yang mungkin: kurasi sumber resmi, format Indonesia yang ringkas, tautan sumber, dan otomasi pipeline. Ini adalah hipotesis positioning sampai ada bukti; jangan menyebut sudah tervalidasi, mengklaim objektivitas sempurna, bebas halusinasi, unik di pasar, real-time, atau efisiensi tertentu tanpa bukti.

## Deliverable yang harus dibuat Claude Code

Simpan dalam folder baru `docs/innovation-in-aiction/` tanpa menimpa dokumen yang ada:

1. **`submission-sinyal-ai-news.pdf`** — dokumen rapi, mudah dibaca dan siap ditinjau/diunggah manual. Penuhi seluruh unsur PDF di atas; boleh memuat seksi tambahan yang menjawab enam kriteria. Letakkan deskripsi 300–500 kata yang teridentifikasi jelas. Bila ada informasi penting belum terkonfirmasi, tandai dengan jelas dan nyatakan PDF belum final, jangan memalsukan isinya.
2. **`submission-source.md`** — naskah sumber PDF yang bisa direvisi, termasuk hitungan kata deskripsi, sumber/link yang relevan, dan penanda untuk hal yang belum pasti. PDF dan sumber harus konsisten.
3. **`catatan-review-dan-demo.md`** — daftar fakta beserta bukti/rujukan, hipotesis terpisah dari fakta, pertanyaan untuk Mas Reza, dan skrip demo 5 menit + perkiraan tanya jawab 3 menit. Tentukan 1–2 artikel nyata dan URL sumbernya yang diverifikasi; susun fallback screenshot/rekaman hanya bila benar-benar tersedia atau dibuat dan diperiksa. Jangan menyebut screenshot atau demo telah diuji bila belum.
4. **`checklist-upload-manual.md`** — langkah ringkas: tinjau substansi dan PDF; buka halaman daftar, masuk/daftar sendiri; periksa field sebenarnya dan syarat file; isi data yang benar, unggah PDF, kirim sendiri sebelum tenggat; periksa konfirmasi email dan grup WhatsApp jika diarahkan. Cantumkan bahwa field dan format di balik login belum diverifikasi. Jangan centang tindakan yang belum terjadi.

Boleh tambahkan screenshot produk yang benar-benar diambil sendiri jika relevan, tanpa membocorkan data pribadi atau kredensial. Jangan menghabiskan waktu untuk pitch deck tambahan jika PDF belum siap. Jika perlu PDF tool/library, gunakan yang tersedia di lingkungan; setelah dibuat, buka/render atau ekstrak PDF dan pastikan file tidak kosong, teks terbaca, halaman tidak terpotong, serta seluruh unsur dan panjang deskripsi sesuai. Laporkan metode dan hasil pemeriksaan sebenarnya. Jika tidak bisa menghasilkan/memeriksa PDF, laporkan blocker secara eksplisit dan berikan naskah Markdown, bukan file palsu.

## Pertanyaan yang perlu dikonfirmasi Mas Reza

Tanyakan hanya yang benar-benar perlu dan belum bisa ditemukan; batasi jumlah pertanyaan agar tidak melewatkan deadline:

- Nama peserta dan apakah mendaftar individu atau tim; bila tim, nama dan peran anggota (maksimal 4). Jangan simpulkan identitas atau kemampuan tim dari commit saja.
- Bukti kebutuhan/validasi yang boleh dikutip (mis. umpan balik nyata), serta angka pengguna, trafik, revenue, penggunaan, atau traksi **hanya jika tersedia dan boleh dibagikan**. Jika tidak ada, tulis belum tersedia dan rencana validasi, bukan angka rekaan.
- Kesiapan menghadiri acara offline dan bagian demo/akses atau batasan yang ingin ditampilkan; pastikan screenshot dan informasi publik boleh digunakan.
- Jika formulir setelah login memerlukan informasi atau format tambahan, minta Mas Reza membagikan field non-sensitif atau melengkapi sendiri. Jangan minta kata sandi, tautan login, kode OTP, atau rahasia.

## Kriteria selesai dan laporan kepada Mas Reza

Laporkan path setiap file, ringkasan hasil verifikasi PDF dan deskripsi, daftar konfirmasi tersisa, serta langkah manual berikutnya. Sebutkan dengan tegas **belum didaftarkan dan belum diunggah**. Apabila terhalang informasi atau alat, tetap serahkan pekerjaan yang sudah selesai disertai batasannya; jangan menyajikan asumsi sebagai fakta.
