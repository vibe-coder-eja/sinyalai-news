---
title: "AWS paparkan persiapan menghadapi pensiun model di Amazon Bedrock"
summary: "AWS menyarankan pengguna Amazon Bedrock mencatat jadwal model per wilayah, menguji alternatif secara rutin, dan menyiapkan model pengganti. Lama pemberitahuan Legacy bergantung pada kapan model diluncurkan."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/design-for-fast-changing-models-managing-foundation-model-end-of-life-on-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-28T16:30:45.000Z
sitePublishedAt: 2026-12-29T03:36:17.386Z
edition: {"date":"2026-12-29","name":"pagi"}
draft: false
sourceTitle: "Design for fast-changing models: Managing foundation model end-of-life on Amazon Bedrock"
categories: ["Rilis Model","Riset & Kebijakan"]
---

AWS menyarankan tim yang memakai Amazon Bedrock menyiapkan proses evaluasi dan penggantian model sejak tahap desain, sebelum model yang mereka gunakan memasuki masa pensiun. Dalam tulisan blognya, AWS (28/12) menjelaskan bahwa setiap model memiliki siklus hidup berstatus Aktif, Legacy, lalu akhir masa layanan atau EOL. Jadwalnya dapat berbeda di setiap wilayah AWS, sehingga tanggal pensiun perlu dilacak untuk setiap wilayah tempat aplikasi berjalan.

Lama pemberitahuan berbeda menurut waktu peluncuran model. Untuk model yang diluncurkan pada atau setelah 7 September 2026, masa pemberitahuan Legacy adalah enam bulan atau 45 hari, sesuai informasi pada kartu model. Untuk model yang diluncurkan sebelum tanggal itu, kebijakan menetapkan model tersedia di Amazon Bedrock sekurang-kurangnya 12 bulan dan berada dalam status Legacy sekurang-kurangnya enam bulan. Setelah tanggal EOL di suatu wilayah, permintaan ke model tersebut akan gagal.

Status Legacy juga membatasi sejumlah pilihan: penggunaan model untuk pelanggan baru dibatasi, akses bagi beban kerja lama dapat hilang setelah 15 hari tanpa aktivitas, dan pengguna tidak dapat membuat kapasitas komputasi khusus baru untuk model itu. Karena itu, AWS menyarankan tim membuat inventaris model dan wilayah, menyimpan ID model sebagai konfigurasi yang mudah diganti, menjalankan pengujian pembanding secara berkala, serta menyiapkan model alternatif yang sudah diuji. Bagi tim yang mengelola layanan di banyak wilayah, persiapan ini dapat mengurangi pekerjaan penggantian mendadak satu per satu.

Secara umum, model fondasi adalah model AI yang dapat menjadi dasar untuk berbagai tugas, seperti memahami dan menghasilkan teks. Seperti komponen perangkat lunak lain yang memiliki siklus versi, model yang dipakai aplikasi perlu ditinjau dan diperbarui agar penghentian suatu versi tidak memutus layanan.
