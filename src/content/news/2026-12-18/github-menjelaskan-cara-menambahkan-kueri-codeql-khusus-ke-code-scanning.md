---
title: "GitHub menjelaskan cara menambahkan kueri CodeQL khusus ke Code Scanning"
summary: "GitHub menguraikan cara mengatur Code Scanning melalui alur kerja lanjutan dan menambahkan kueri CodeQL khusus agar pemeriksaan keamanan dapat mencakup pola kerentanan yang khas pada suatu proyek."
company: "GitHub"
source: "https://blog.github.com/security/adding-custom-codeql-queries-to-code-scanning/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T16:00:00.000Z
draft: false
sourceTitle: "Adding custom CodeQL queries to Code Scanning"
categories: ["Standar Umum"]
---

GitHub (18/12) menjelaskan cara menyesuaikan Code Scanning dengan CodeQL melalui pengaturan lanjutan dan kueri khusus. Pengembang dapat mengatur pemicu pemeriksaan, proses pembangunan kode, serta jenis kueri yang dijalankan agar analisis lebih sesuai dengan proyek, termasuk untuk mencari pola kerentanan yang khas pada basis kode mereka.

CodeQL bekerja dengan membaca kode sumber, menyusunnya menjadi basis data berisi fakta tentang kode, lalu menjalankan kueri untuk menemukan pola yang berpotensi rentan. Hasil analisis Code Scanning ditampilkan pada tab Code Scanning di repositori. Menurut GitHub, pengelola repositori sumber terbuka di GitHub dapat mengaktifkan Code Scanning dengan CodeQL tanpa biaya.

GitHub menyebut tiga cara untuk menjalankan CodeQL: pengaturan bawaan yang memilih bahasa dan rangkaian kueri secara otomatis; pengaturan lanjutan yang menambahkan alur kerja GitHub Actions ke repositori; serta sistem integrasi berkelanjutan eksternal yang menjalankan CodeQL CLI dan mengirim hasilnya ke GitHub. Pada pengaturan lanjutan, alur kerja dapat disesuaikan, misalnya agar pemindaian berjalan saat kode dikirim, saat permintaan perubahan dibuat, atau menurut jadwal. Pengelola juga dapat menambahkan langkah untuk memasang dependensi, memilih cara membangun kode, dan menentukan berkas atau jalur yang tidak perlu diperiksa.

Kueri tambahan dapat diatur pada langkah inisialisasi CodeQL di alur kerja atau melalui berkas konfigurasi YAML terpisah. GitHub menyediakan beberapa rangkaian kueri: rangkaian bawaan berisi pilihan yang dirancang untuk menekan temuan keliru; security-extended menambahkan pemeriksaan keamanan yang cakupannya lebih luas, dengan kemungkinan temuan keliru lebih tinggi; sedangkan security-and-quality juga mencakup kueri terkait kualitas kode. Pengembang dapat memakai rangkaian lain atau membuat kueri sendiri. Tulisan GitHub menggunakan konfigurasi repositori Exiv2 dan Warehouse sebagai contoh penerapan.

Secara umum, analisis statis memeriksa kode tanpa perlu menjalankan program, sehingga dapat membantu menemukan pola masalah selama proses pengembangan. Kueri khusus berguna ketika tim ingin memeriksa kebiasaan atau pola kode tertentu yang mungkin tidak tercakup oleh pemeriksaan umum; hasilnya tetap perlu ditinjau agar temuan yang tidak relevan dapat dibedakan dari masalah nyata.
