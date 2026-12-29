---
title: "Meta menjelaskan perkembangan Astryx dan kontribusi komunitas"
summary: "Meta melaporkan perkembangan Astryx, sistem desain sumber terbuka untuk membangun antarmuka yang dapat digunakan manusia dan agen AI. Kontribusi komunitas ikut mendorong dukungan berbagai bahasa, perangkat seluler, dan panduan bagi agen."
company: "Meta"
source: "https://engineering.fb.com/2026/12/28/open-source/astryx-building-a-design-system-with-the-community/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-28T17:00:17.000Z
sitePublishedAt: 2026-12-29T15:06:48.252Z
edition: {"date":"2026-12-29","name":"malam"}
draft: false
sourceTitle: "Astryx: Building a Design System With the Community"
categories: ["Fitur & Skills"]
---

Dalam tulisan di blog rekayasanya, Meta (28/12) merangkum perkembangan Astryx, sistem desain sumber terbuka yang dibuka untuk umum pada Juni 2026. Astryx dikembangkan dari delapan tahun pengalaman penggunaan internal Meta dan kini dirancang agar dapat disesuaikan serta dibangun bersama komunitas untuk membantu manusia maupun agen kecerdasan buatan membuat antarmuka.

Astryx dibangun di atas StyleX, sistem penataan tampilan yang mengubah aturan gaya menjadi potongan CSS kecil yang dapat digunakan kembali. Astryx menambahkan komponen, tema, dan pola antarmuka sebagai bekal untuk merangkai aplikasi. Pustaka resminya menggunakan React, tetapi anggota komunitas juga mengadaptasi pola visual dan komponennya untuk kerangka kerja Vue dan Svelte.

Agen AI dapat memakai alat baris perintah Astryx untuk mencari komponen, memeriksa cara penggunaannya, dan menemukan contoh yang sesuai dengan versi proyek. Pengembang kemudian dapat meninjau dan menyesuaikan hasilnya. Misalnya, saat agen menyusun formulir atau daftar, komponen dan aturan bersama memberi acuan agar tampilannya selaras dengan bagian lain aplikasi. Meta mengatakan masukan dari pengembang mendorong penyediaan panduan yang dapat dibaca mesin, contoh sesuai versi, dan cara mengevaluasi antarmuka yang dihasilkan.

Salah satu masukan komunitas mendorong Astryx memperbaiki dukungan bahasa. Seorang pengembang melaporkan kendala saat membuat aplikasi berbahasa Arab dan Kurdi; pekerjaan lanjutannya mencakup katalog pesan, teks yang menyesuaikan bahasa, dan pemeriksaan tata letak dari kanan ke kiri. Hingga 15 Desember 2026, menurut Meta, 176 kontributor dari luar perusahaan telah mengajukan 974 permintaan penggabungan perubahan, dan 615 di antaranya sudah digabungkan.

Pada tanggal yang sama, repositori Astryx memiliki lebih dari 36.000 bintang dan lebih dari 2,8 ribu forks di GitHub. Forks adalah salinan repositori yang dapat dikembangkan secara terpisah. Dari 18 Juni hingga 15 Desember 2026, paket inti Astryx tercatat diunduh lebih dari 7,7 juta kali melalui npm, sementara alat baris perintahnya diunduh lebih dari 4,3 juta kali. Pembaruan lain mencakup komponen yang menyesuaikan layar ponsel, dukungan gerakan sentuh, dan pemeriksaan aksesibilitas. Secara umum, sistem desain adalah kumpulan komponen dan aturan bersama yang membantu tim menjaga konsistensi antarmuka; acuan yang sama juga memudahkan pengembang memeriksa hasil yang dibuat agen.
