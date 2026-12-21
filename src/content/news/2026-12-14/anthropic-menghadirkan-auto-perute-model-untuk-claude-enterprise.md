---
title: "Anthropic menghadirkan Auto, perute model untuk Claude Enterprise"
summary: "Fitur beta Auto memilih model Claude berdasarkan pesan pertama di percakapan baru. Admin dapat mengaktifkannya bagi seluruh organisasi atau peran tertentu, sementara biaya mengikuti tarif model yang dipilih."
company: "Anthropic"
source: "https://claude.com/resources/articles/auto-model-router"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T16:55:45.000Z
draft: false
sourceTitle: "Introducing a model router for Claude Enterprise"
categories: ["Rilis Model","Produk Baru","Penerapan Industri"]
---

Anthropic merilis Auto, fitur beta yang memilih model Claude untuk setiap percakapan baru di Claude Enterprise, berdasarkan pesan pertama pengguna. Berdasarkan rilis resmi Anthropic (14/12), fitur ini juga menentukan tingkat upaya pemrosesan agar model yang dipakai sesuai dengan jenis tugas.

Auto mengarahkan tugas singkat, seperti merangkum surel atau memperbaiki tata bahasa, ke Haiku 5.5; pekerjaan sehari-hari, seperti menyusun dokumen, ke Sonnet 5.5; dan tugas bertahap atau berisiko tinggi, seperti analisis data dan perencanaan strategi, ke Opus 5.5. Jika percakapan dimulai dengan sapaan atau pertanyaan umum, sistem biasanya memakai Sonnet 5.5 sampai ada tugas yang lebih jelas. Setelah memilih model, Auto umumnya mempertahankannya sepanjang percakapan.

Bagi karyawan, perubahan utamanya adalah mereka tidak perlu memilih model untuk setiap obrolan. Admin dapat mengaktifkan Auto untuk seluruh organisasi atau peran tertentu; anggota tetap bisa beralih ke model lain yang tersedia bagi mereka. Tidak ada biaya tambahan untuk fitur perute ini, tetapi setiap percakapan ditagih sesuai tarif model yang dipilih. Menurut pengujian Anthropic, biaya secara keseluruhan kurang lebih netral, tetapi hasilnya berbeda antarorganisasi; organisasi yang sebelumnya memakai model lebih kecil sebagai pilihan bawaan cenderung membayar sedikit lebih banyak.

Admin dapat memantau penggunaan model dan perubahan biaya melalui Analytics. Mengaktifkan Auto juga mengesampingkan batas model dan tingkat upaya yang sebelumnya ditetapkan untuk Haiku 5.5, Sonnet 5.5, dan Opus 5.5 bagi anggota yang mendapat akses. Fitur ini belum tersedia bagi pengguna Efficient mode dan sejumlah organisasi, termasuk yang memakai penyimpanan data nol, konfigurasi siap HIPAA, atau kunci enkripsi yang dikelola pelanggan.
