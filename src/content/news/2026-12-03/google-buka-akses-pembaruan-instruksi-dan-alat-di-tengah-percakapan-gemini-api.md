---
title: "Google Buka Akses Pembaruan Instruksi dan Alat di Tengah Percakapan Gemini API"
summary: "Google (03/12) merilis fitur mid-conversation instructions di Gemini API yang memungkinkan developer mengubah instruksi sistem dan daftar alat di tengah sesi tanpa membatalkan prompt cache, sehingga agen AI bisa beradaptasi lebih cepat dan murah."
company: "Google"
source: "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T18:00:00.000Z
draft: false
sourceTitle: "Introducing mid-conversation instructions in the Gemini API"
categories: ["Rilis Model","Produk Baru"]
---

Google (03/12) memperkenalkan fitur mid-conversation instructions di Gemini API lewat Interactions API. Fitur ini memungkinkan developer memperbarui instruksi sistem atau daftar alat yang bisa dipakai model di tengah percakapan, tanpa membuat model membaca ulang seluruh riwayat obrolan atau membatalkan prompt cache—mekanisme penyimpanan sementara yang membuat pemrosesan lebih cepat dan hemat biaya.

Selama ini, agen AI yang berjalan dalam sesi panjang—bisa puluhan hingga ratusan giliran percakapan—kerap menghadapi perubahan aturan, izin, dan alat di tengah jalan. Developer biasanya harus memilih dua jalan pintas yang kurang ideal: menyisipkan instruksi baru sebagai pesan pengguna (yang bobotnya lebih lemah dan bisa ditiru pengguna lain), atau menulis ulang instruksi sistem dan alat (yang membatalkan cache dan menambah biaya serta latensi). Lewat Interactions API, developer kini bisa mengirim langkah system_input di giliran mana pun untuk membawa pembaruan aturan dan alat dengan otoritas yang setara instruksi tingkat atas.

Cara kerjanya cukup ringkas: developer tetap mempertahankan system_instruction dan daftar alat tingkat atas yang sama di setiap giliran agar awalan prompt tetap cocok dengan cache, lalu menambahkan system_input tepat sebelum pesan pengguna. Langkah itu bisa berisi teks pembaruan, perubahan alat lewat kolom added_tools dan removed_tools, atau keduanya. Aturan yang lebih baru akan menggantikan aturan lama jika saling bertentangan, sementara aturan dari topik berbeda tetap berlaku bersamaan. Daftar alat tingkat atas sebaiknya tidak diubah antar-giliran karena perubahan di bagian itu justru yang memecah cache; penyesuaian alat dilakukan lewat added_tools dan removed_tools.

Bagi tim yang membangun agen dukungan, otomasi operasional, atau asisten teknis, pembaruan ini mengubah beberapa hal konkret. Pembatasan yang muncul di tengah sesi—misalnya status peninjauan penagihan, pembekuan rilis produksi, atau batas pengeluaran—bisa langsung diterapkan tanpa memutus cache. Alat beraksi tulis yang semula dinonaktifkan bisa diaktifkan setelah autentikasi, lalu dicabut lagi saat kembali ke mode baca-saja. Saat dependensi layanan mati, alat terkait bisa dilepas dan instruksi diarahkan ke langkah diagnostik, lalu dipasang kembali begitu layanan pulih. Katalog alat yang besar juga tidak perlu diumumkan di awal; developer bisa memulai dari sedikit alat dan menambah sesuai kebutuhan percakapan.

Secara umum, prompt cache adalah teknik penyimpanan potongan awal percakapan agar tidak diproses ulang oleh model di setiap giliran, sehingga respons lebih cepat dan biaya turun. Interactions API sendiri adalah antarmuka Gemini yang dirancang untuk sesi multi-giliran dengan jejak percakapan yang bisa diaudit. Google menekankan bahwa pembaruan lewat system_input, added_tools, dan removed_tools tetap bersifat pengarah perilaku—bukan pengganti otorisasi di sisi aplikasi—sehingga setiap pemanggilan fungsi tetap harus divalidasi oleh backend sebelum dijalankan.
