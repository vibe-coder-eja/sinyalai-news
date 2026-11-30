---
title: "Mistral AI Rilis Clipstral, Model Embedding Multimodal 1,2 Miliar Parameter Berbobot Terbuka"
summary: "Mistral AI (30/11) merilis Clipstral, model embedding multimodal 1,2 miliar parameter berbobot terbuka yang menyatukan gambar, video, dan teks multibahasa dalam satu ruang representasi. Model ini diklaim menungguli model terbuka lain hingga 4 miliar parameter pada pencarian dan klasifikasi gambar serta video."
company: "Mistral AI"
source: "https://mistral.ai/news/mistral-multimodal-embed/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-11-30T12:00:18.000Z
draft: false
sourceTitle: "Introducing Mistral Multimodal Embed"
categories: ["Rilis Model","Fitur & Skills","Produk Baru"]
---

Mistral AI (30/11) memperkenalkan Mistral Multimodal Embed, yang juga disebut Clipstral, sebuah model embedding multimodal berbobot terbuka dengan 1,2 miliar parameter. Model ini dirancang untuk memetakan gambar, video, dan teks multibahasa ke dalam satu ruang representasi bersama, sehingga koleksi media besar bisa dicari menggunakan kueri berupa gambar, video, maupun kalimat. Bobot model dan kode inferensinya tersedia di Hugging Face di bawah lisensi Apache 2.0, lengkap dengan laporan teknis.

Clipstral memproses gambar dan klip video pada resolusi serta rasio aspek aslinya, dan menerima teks multibahasa tanpa batas panjang tetap. Menurut Mistral, model ini mendorong batas Pareto antara akurasi dan ukuran model, serta menawarkan latensi rendah untuk penerapan nyata. Arsitekturnya terdiri dari vision transformer 409 juta parameter, encoder spasial-temporal 50 juta parameter untuk video, dan encoder teks 783 juta parameter.

Dalam evaluasi internal terhadap 14 model encoder berbobot terbuka pada 37 benchmark, Mistral mengklaim Clipstral mencapai performa pencarian dan klasifikasi gambar serta video tertinggi di antara model hingga 4 miliar parameter. Pada benchmark XM3600 dengan teks dalam 36 bahasa, Clipstral meraih skor R@1 rata-rata 59,7 di seluruh bahasa, lebih tinggi dari model pembanding dalam kelasnya. Untuk teks panjang, model ini juga diklaim memiliki recall tertinggi pada suite long-context retrieval, karena kebanyakan model embedding memotong teks pada 32–77 token.

Secara umum, embedding adalah representasi numerik dari data (gambar, teks, atau video) yang memungkinkan komputer mengukur kemiripan antar-item secara matematis. Dengan menyatukan tiga jenis data dalam satu ruang embedding, Clipstral memungkinkan pencarian, klasifikasi, dan deduplikasi koleksi media dilakukan melalui pencarian tetangga terdekat yang cepat, sebuah pendekatan yang umum dipakai untuk mengelola dataset besar.
