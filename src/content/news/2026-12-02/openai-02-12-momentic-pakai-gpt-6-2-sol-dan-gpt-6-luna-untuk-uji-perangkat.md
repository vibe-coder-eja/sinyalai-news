---
title: "OpenAI (02/12): Momentic pakai GPT-6.2 Sol dan GPT-6 Luna untuk uji perangkat lunak yang merawat dirinya sendiri"
summary: "OpenAI (02/12) mempublikasikan kisah pelanggan Momentic, startup yang membangun agen penguji perangkat lunak dengan model GPT-6.2 Sol dan GPT-6 Luna. Agen-agen ini menjalankan tes, memperbaiki alur yang rusak, dan memburu bug sebelum rilis, sehingga insinyur tidak lagi merawat skrip uji secara manual."
company: "OpenAI"
source: "https://openai.com/business/customer-stories/momentic"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-02T00:00:00.000Z
draft: false
sourceTitle: "Momentic builds software tests that adapt as products change"
categories: ["Rilis Model","Fitur & Skills"]
---

Berdasarkan kisah pelanggan yang dipublikasikan OpenAI (02/12), Momentic menggunakan GPT-6.2 Sol dan GPT-6 Luna untuk menggerakkan agen-agen penguji perangkat lunaknya. Tujuannya agar tes bisa merawat dirinya sendiri ketika produk berubah, dan membebaskan insinyur dari pekerjaan memperbaiki skrip yang rusak setiap kali antarmuka aplikasi dimodifikasi.

Bagi tim yang sehari-hari bergulat dengan ratusan peringatan dan skrip uji yang rapuh, pendekatan ini mengubah siapa yang menanggung beban pemeliharaan. Alih-alih menulis dan memperbaiki tes secara manual, insinyur cukup menyatakan alur yang diharapkan, lalu agen Momentic yang mencari elemen di halaman, menjalankan langkah-langkah, dan memverifikasi hasilnya. Saat halaman login berganti desain atau fitur baru meluncur, agen secara otomatis memperbarui tes yang terdampak.

Momentic juga memperkenalkan Mo, juru uji kualitas berbasis AI yang mengoperasikan aplikasi web, seluler, dan desktop seperti pengguna sungguhan untuk mencari bug sebelum rilis. Insinyur cukup memberikan URL atau mengunggah aplikasi, lalu menjelaskan alur dan aturan yang seharusnya berlaku. Mo merencanakan kasus uji menggunakan GPT-6.2 Sol dan menjalankannya secara paralel, sementara GPT-6 Luna mengeksekusi setiap tindakan. Saat bug ditemukan, Mo melampirkan langkah reproduksi, log jaringan dan konsol, serta rekaman video, dan hasilnya bisa diteruskan ke Codex untuk diperbaiki.

Untuk membandingkan kinerja Mo dengan agen lain, Momentic membangun QA Bench, sebuah tolok ukur publik yang menguji empat aplikasi sumber terbuka populer dengan instruksi dan batas waktu yang sama. Menurut Momentic, Mo menemukan 4,6 kali lebih banyak bug berlabel manusia dibanding pengaturan terbaik Claude Code dalam pengujian tersebut. Angka ini merupakan klaim perusahaan, bukan hasil verifikasi independen.

Wei-Wei Wu, co-founder dan CEO Momentic, menyebut alasan pemilihan model OpenAI: keandalan di lingkungan produksi, kemampuan penalaran dan kepatuhan pada instruksi, serta latensi, throughput, dan konsistensi yang dibutuhkan untuk beban kerja perusahaan. Momentic telah membangun produknya di atas model OpenAI sejak GPT-4o, dan setiap generasi memungkinkan agen-agennya menangani pekerjaan yang lebih panjang dan lebih otonom.

Secara umum, istilah "self-maintaining test suite" merujuk pada kumpulan tes yang dapat memperbaiki diri ketika aplikasi yang diujinya berubah, berbeda dengan skrip uji tradisional yang terikat pada elemen antarmuka tertentu dan mudah rusak saat desain berubah. Pendekatan berbasis niat seperti ini memungkinkan tim pengembangan bergerak lebih cepat karena verifikasi kualitas tidak lagi menjadi hambatan yang harus diperbarui setiap kali kode berubah.
