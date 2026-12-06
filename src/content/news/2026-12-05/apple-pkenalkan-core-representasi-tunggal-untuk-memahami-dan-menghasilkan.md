---
title: "Apple Pkenalkan CoRe, Representasi Tunggal untuk Memahami dan Menghasilkan Gambar serta Teks"
summary: "Apple (05/12) merilis riset CoRe, model 383 juta parameter yang belajar dari nol untuk memahami sekaligus menghasilkan gambar dan teks dalam satu ruang representasi bersama, tanpa bergantung pada model bahasa pra-latih."
company: "Apple"
source: "https://machinelearning.apple.com/research/core-contextual-representations"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-05T00:00:00.000Z
draft: false
sourceTitle: "CoRe: Jointly Learning Contextual Representations for Understanding and Generation"
categories: ["Rilis Model"]
---

Apple (05/12) memperkenalkan CoRe, pendekatan riset yang menggabungkan kemampuan memahami dan menghasilkan gambar serta teks dalam satu representasi bersama. Dalam makalah yang dipublikasikan di situs Machine Learning Research Apple, tim peneliti menulis bahwa CoRe dilatih dari nol dengan 383 juta parameter pada kumpulan data CC12M, tanpa model bahasa, encoder teks, maupun VAE pra-latih saat inferensi. Hasilnya, pada benchmark pemahaman global model ini menyamai baseline kontrastif dengan data yang sama, dan pada COCO-30K mencapai skor FID 10,10—angka yang disebut sebanding dengan generator yang jauh lebih besar dan dibangun di atas komponen pra-latih.

Yang membedakan CoRe adalah cara kerjanya: satu representasi kontekstual untuk gambar dan satu untuk teks, di mana keduanya saling membentuk. Representasi tersebut dipakai untuk memahami, menjadi syarat bagi modality lain, dan menjadi ruang tempat modality itu sendiri dihasilkan lewat aliran kontinu dari derau Gaussian. Dalam pengujian terkontrol dengan data dan arsitektur yang sama, CoRe menghasilkan keluaran yang lebih baik di kedua arah—teks ke gambar dan gambar ke teks—dibandingkan representasi yang hanya dibentuk oleh pemahaman lalu dibekukan. Model ini juga lebih patuh pada prompt dibanding pendekatan yang menghasilkan di ruang yang tidak dibentuk oleh pemahaman.

Pada arah sebaliknya, ketika representasinya dibaca oleh probe segmentasi, probe kedalaman monokuler, atau model bahasa yang dibekukan, CoRe melampaui baseline kontrastif. Artinya, kemampuan menghasilkan gambar rupanya menambah informasi yang bisa dimanfaatkan oleh pembaca yang lebih kuat. Karena proses generasi berlangsung di dalam representasi pemahaman, probe pada gambar nyata bisa membaca dan mengarahkan keadaan antara model, serta model dapat memberi peringkat pada sampelnya sendiri tanpa pelatihan tambahan. Karena kedua modality menggunakan aliran kontinu, keduanya juga dapat didistilasi menjadi beberapa langkah saja.

Secara umum, riset ini menyasar salah satu masalah klasik dalam model multimodal: biasanya model yang memahami dan model yang menghasilkan gambar dibangun terpisah, sehingga sulit saling memanfaatkan. Dengan menyatukan keduanya dalam satu ruang representasi, peneliti berharap sistem bisa lebih efisien dan konsisten. Kontrol yang dilakukan tim menunjukkan mengapa satu representasi sudah cukup: pemahaman menata representasi secara semantik, sementara generasi membuatnya mempertahankan lebih banyak informasi. Makalah ini belum diumumkan sebagai produk konsumen, sehingga belum ada informasi soal ketersediaan atau integrasi ke perangkat Apple.
