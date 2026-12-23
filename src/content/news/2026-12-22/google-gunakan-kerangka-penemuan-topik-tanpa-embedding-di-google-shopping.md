---
title: "Google gunakan kerangka penemuan topik tanpa embedding di Google Shopping"
summary: "Google menerapkan kerangka berbasis model bahasa besar untuk mengelompokkan jutaan kueri belanja menjadi tema niat pembeli. Sistem ini digunakan pada fitur AI Insights di Google Merchant Center dan, menurut Google, menggabungkan pengelompokan topik dengan perlindungan privasi diferensial."
company: "Google"
source: "https://research.google/blog/embedding-free-topic-discovery-in-google-shopping/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T15:57:40.000Z
draft: false
sourceTitle: "Embedding-free topic discovery in Google Shopping"
categories: ["Standar Umum"]
---

Google mengembangkan kerangka berbasis model bahasa besar untuk mengelompokkan kueri belanja ke dalam tema niat pembeli tanpa memakai embedding atau pengelompokan berdasarkan jarak vektor. Dalam rilis Google (22/12), perusahaan menjelaskan bahwa sistem ini mendukung fitur AI Insights di Google Merchant Center, dengan cakupan ratusan kategori ritel dan jutaan kueri komersial. Tujuannya adalah membantu pedagang memahami tren kebutuhan pembeli sekaligus menjaga privasi mereka.

Bagi pedagang, konteks di balik pencarian bisa lebih berguna daripada daftar kata yang diketik orang. Misalnya, kueri tentang perlengkapan lari dan persiapan lomba dapat mencerminkan kebutuhan yang sama, meski susunan katanya berbeda. Menurut Google, sistem analitik sebelumnya yang mengandalkan ambang frekuensi kata mentah dapat membuang banyak kueri panjang karena jarang muncul berulang dengan susunan persis sama, serta sulit menyatukan pencarian yang maknanya berdekatan.

Kerangka yang dikembangkan tim riset dan Google Shopping ini bekerja lewat tiga tahap berulang. Pertama, model bahasa besar merangkum isi kueri menjadi unsur penting, seperti kata kunci, kebutuhan produk, atau situasi pembeli. Lalu, model menyusun usulan kategori topik dari rangkuman tersebut dan mengelompokkan kueri ke dalam kategori yang sesuai. Kueri yang tidak cocok dimasukkan ke kelompok khusus, kemudian proses dapat diulang untuk membentuk kategori yang lebih rinci.

Google menyatakan perlindungan privasi diferensial diterapkan pada tahap penyusunan kategori. Sistem menggabungkan kata kunci dalam histogram frekuensi, lalu menggunakan mekanisme pemilihan partisi privat dengan derau Gaussian diskret sebelum hasil diterbitkan. Secara umum, privasi diferensial adalah pendekatan untuk membatasi seberapa jauh hasil analisis agregat dapat mengungkap informasi tentang data seseorang. Berbeda dari pendekatan embedding, yang mengubah teks menjadi representasi angka agar kemiripan dapat dihitung, kerangka ini mengolah dan mengelompokkan teks secara langsung.
