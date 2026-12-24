---
title: "AWS menghadirkan migrasi dasbor Tableau dan Power BI di AWS Quick"
summary: "AWS memperkenalkan fitur migrasi berbantuan agen AI yang mengubah dasbor Tableau atau Power BI menjadi analisis AWS Quick Sight. Pengguna meninjau dan menyetujui rencana migrasi sebelum hasil dibuat."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/centralize-your-dashboards-in-aws-quick-with-agentic-bi-migration/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-23T16:21:50.000Z
draft: false
sourceTitle: "Centralize your dashboards in AWS Quick with agentic BI migration"
categories: ["Fitur & Skills"]
---

AWS memperkenalkan fitur migrasi kecerdasan bisnis berbantuan agen AI di AWS Quick untuk membangun ulang dasbor Tableau atau Power BI sebagai analisis AWS Quick Sight. Dalam rilis resminya (23/12), AWS menjelaskan bahwa pengguna dapat mengunggah berkas atau memilih dasbor dari akun yang terhubung, meninjau rencana migrasi, lalu menyetujui prosesnya melalui Quick chat. Tujuannya, mengurangi pekerjaan membuat ulang elemen dasbor satu per satu saat memindahkan layanan.

Sebelum migrasi, data yang digunakan dasbor perlu disiapkan sebagai satu atau beberapa dataset di Quick. Dataset adalah data yang telah disiapkan agar bisa dibaca oleh analisis. Fitur ini hanya membaca rancangan dasbor dari berkas sumber; data dari Tableau Extracts maupun model data Power BI tidak ikut dimuat. Karena itu, analisis hasil migrasi memakai dataset Quick yang dipilih pengguna.

Setelah rencana disetujui, Quick membangun analisis dan memeriksa hasilnya terhadap rencana tersebut. Proses ini mencakup lembar kerja, grafik, tata letak, warna dan fon, perhitungan, filter, serta parameter. Dukungan perhitungan juga mencakup ekspresi level of detail dan kalkulasi tabel di Tableau, serta ukuran DAX di Power BI. Laporan migrasi merinci bagian yang berhasil dipindahkan, yang hanya dapat dibuat mendekati sumber, dan yang belum dipindahkan, disertai alasan sederhana. Satu proses migrasi menangani satu dasbor; hasilnya berupa analisis yang dapat ditinjau dan kemudian diterbitkan sebagai dasbor untuk dilihat orang lain.

Bagi tim yang memiliki banyak laporan, proses lama bisa berarti membuat ulang setiap grafik dan memeriksa hasilnya satu per satu. Fitur ini mengubahnya menjadi alur berbasis percakapan, tetapi tetap menyisakan tahap peninjauan karena tidak semua elemen selalu dapat dipindahkan persis. Jika dasbor sumber membatasi akses berdasarkan baris atau kolom, AWS menyarankan pengaturan keamanan serupa pada dataset Quick sebelum analisis dibagikan. Secara umum, kecerdasan bisnis membantu organisasi menyusun dan membaca data untuk mendukung keputusan; setelah dasbor berada di Quick, pengguna juga dapat mengajukan pertanyaan dalam bahasa sehari-hari dan menelusuri alasan di balik suatu angka.
