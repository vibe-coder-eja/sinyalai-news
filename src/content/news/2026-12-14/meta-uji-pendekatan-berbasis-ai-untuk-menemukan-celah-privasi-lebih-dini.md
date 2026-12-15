---
title: "Meta Uji Pendekatan Berbasis AI untuk Menemukan Celah Privasi Lebih Dini"
summary: "Berdasarkan rilis resmi Meta (14/12), perusahaan membagikan eksperimen pipeline AI yang menguji basis kode langsung terhadap persyaratan privasi agar potensi pelanggaran privasi bisa terdeteksi lebih awal."
company: "Meta"
source: "https://engineering.fb.com/2026/12/14/security/exploring-ai-assisted-privacy-vulnerability-discovery/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T17:00:41.000Z
draft: false
sourceTitle: "Exploring AI-Assisted Privacy Vulnerability Discovery"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi Meta (14/12), perusahaan mengumumkan eksperimen pendekatan baru untuk menemukan celah privasi pada produknya. Meta tengah menguji pipeline berbasis AI yang menguji basis kode (codebase) langsung terhadap persyaratan privasi yang seharusnya dipenuhi oleh kode tersebut. Tujuannya agar tim dapat mengidentifikasi potensi pelanggaran privasi lebih awal, sebelum kode tersebut menjadi bagian dari produk yang dipakai banyak orang.

Selama ini, menemukan celah privasi bukan perkara mudah. Celah privasi terjadi ketika implementasi produk menyimpang dari niat awalnya, misalnya ketika foto pribadi pengguna bisa diunduh orang lain tanpa izin, atau ketika nomor telepon untuk autentikasi dua faktor bocor ke sistem lain. Tidak semua celah privasi bersifat keamanan; ada yang tidak bisa dieksploitasi penyerang, seperti pekerjaan penghapusan data yang diam-diam melewati satu tempat penyimpanan, namun tetap bisa menimbulkan masalah privasi. Menemukan celah seperti ini membutuhkan dua hal: memahami bagaimana kode bekerja, dan memahami bagaimana kode seharusnya bekerja sesuai persyaratan yang ditetapkan.

Salah satu tantangan terbesar adalah persyaratan privasi sering kali tidak tertulis secara eksplisit di dalam kode. Banyak informasi yang dibutuhkan tersebar di dokumen kebijakan internal, kebijakan privasi publik, atau bahkan hanya ada di kepala para pemangku kebijakan. Persyaratan ini juga sering bersifat umum sehingga perlu diterjemahkan dulu ke dalam istilah teknis yang bisa diuji. Ditambah lagi, skala basis kode Meta yang sangat besar dan beragam membuat pemeriksaan manual menjadi sangat berat.

Pipeline AI yang dikembangkan Meta bekerja dalam lima tahap. Dua tahap pertama mendefinisikan bagaimana kode seharusnya bekerja, sementara tiga tahap terakhir memeriksa bagaimana kode sebenarnya bekerja dan menguji di mana ia bisa gagal memenuhi persyaratan. Tahap pertama menghasilkan daftar persyaratan privasi yang cukup spesifik untuk diuji, misalnya bagaimana data pengguna didefinisikan, di sistem mana saja data itu disimpan, apa yang dimaksud dengan "penghapusan", dan bagaimana menangani cadangan atau salinan turunan. Tahap kedua memetakan kontrol teknis yang seharusnya ada untuk memenuhi setiap persyaratan, seperti kerangka kerja penghapusan yang terpasang di titik-titik kode yang tepat, atau inventaris data pribadi beserta lokasinya. Tiga tahap terakhir kemudian mencari potensi kegagalan, memilah temuan, dan menentukan prioritas penanganan, pekerjaan yang mirip dengan yang sudah lazim dilakukan dalam analisis keamanan berbantuan AI.

Meta menekankan bahwa pendekatan ini tidak menggantikan peran manusia. Penilaian akhir tetap melibatkan engineer dan ahli di bidang privasi. Perusahaan juga membagikan contoh-contoh prompt yang bisa digunakan pihak lain untuk membangun versi pipeline mereka sendiri.

Secara umum, istilah "codebase" merujuk pada seluruh kumpulan kode sumber yang membentuk suatu aplikasi atau sistem, sementara "pipeline" di sini adalah rangkaian tahapan otomatis yang memproses data dari input hingga output. Pendekatan seperti ini mencerminkan tren penggunaan AI tidak hanya untuk menulis kode, tetapi juga untuk mengaudit kode terhadap aturan dan kebijakan yang berlaku, sebuah area yang semakin penting seiring makin ketatnya regulasi privasi di berbagai negara.
