---
title: "AWS rilis alur migrasi agen Microsoft Copilot ke AWS Quick lewat Agent To Quick Skill"
summary: "AWS (07/12) memperkenalkan Agent To Quick Skill, alur terpandu untuk memindahkan agen Microsoft Copilot ke AWS Quick dengan membawa instruksi, lalu mengatur ulang sumber pengetahuan dan konektor secara manual."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/migrate-your-microsoft-copilot-agents-to-aws-quick/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:24:27.000Z
draft: false
sourceTitle: "Migrate your Microsoft Copilot agents to AWS Quick"
categories: ["Fitur & Skills","Produk Baru","Kerjasama Industri"]
---

Berdasarkan tulisan di blog AWS Machine Learning (07/12), AWS memperkenalkan Agent To Quick Skill, sebuah alur kerja di AWS Quick yang membantu organisasi memindahkan agen yang sudah dibangun di Microsoft Copilot ke platform AWS tanpa harus menulis ulang semuanya dari nol. Agen Copilot sendiri adalah asisten low-code yang terdiri dari nama, deskripsi, blok instruksi, dasar pengetahuan, dan sekumpulan aksi. Karena struktur AWS Quick skill dan agen mirip, instruksi yang sudah matang bisa dibawa langsung, sedangkan koneksi ke layanan eksternal harus dipasang ulang.

Alur ini bukan transfer sekali klik. Pengguna diminta memilih tujuan akhirnya: skill atau agen. Skill cocok untuk instruksi yang bisa dipakai ulang pada tugas atau alur kerja tertentu dan bisa dibagikan ke orang atau grup; versi terbaru yang diterbitkan akan otomatis diterima oleh pengguna yang menambahkannya. Agen berdiri sendiri dengan nama, instruksi, dan kemampuan yang dikonfigurasi sendiri, termasuk skill, konektor, pencarian web, dan spaces. Keputusan bentuk hasil—apakah berisi prosedur berurutan atau persona yang dibangun dari pedoman—ditentukan hanya dari instruksi sumber.

Sebelum menjalankan konversi, pengguna perlu menyiapkan beberapa hal: akun AWS Quick dengan izin memasang skill dan membuat konektor, aplikasi desktop AWS Quick untuk macOS atau Windows bila menggunakan berkas atau konektor lokal, akses ke agen sumber untuk menyalin instruksi secara verbatim, serta izin masuk ke setiap layanan eksternal yang dipakai agen. Langkah tingkat tingginya: kumpulkan konfigurasi agen, pasang sumber pengetahuan dan konektor di AWS Quick, jalankan Agent To Quick Skill dengan memberikan berkas atau menjawab pertanyaan yang diajukan, lalu evaluasi hasil dengan menjalankan tiga sampai lima perintah perwakilan pada agen sumber dan hasil konversi, lalu bandingkan menggunakan kriteria kualitas yang sama.

Secara umum, istilah skill pada asisten AI merujuk pada paket instruksi yang bisa dipanggil otomatis maupun manual saat pengguna meminta sesuatu yang cocok, sedangkan agen adalah entitas yang lebih mandiri dengan kemampuan dan konfigurasi sendiri. Karena koneksi dan izin tidak ikut berpindah, migrasi ke platform baru biasanya menuntut penyiapan ulang konektor dan pengujian ulang perilaku agen, bukan sekadar salin-tempel definisi.
