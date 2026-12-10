---
title: "Meta Bongkar Rekayasa Daya Baterai Kacamata AI di Episode Podcast Teknik Terbaru"
summary: "Meta (09/12) merilis episode terbaru Meta Tech Podcast yang membahas rekayasa perangkat lunak untuk daya tahan baterai kacamata AI, mulai dari metrik daya khusus hingga perluasan alat tracing Perfetto lintas perangkat."
company: "Meta"
source: "https://engineering.fb.com/2026/12/09/production-engineering/battery-life-engineering-for-ai-glasses/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-09T18:45:05.000Z
draft: false
sourceTitle: "Battery Life Engineering for AI Glasses"
categories: ["Produk Baru"]
---

Berdasarkan rilis resmi Meta (09/12), episode terbaru Meta Tech Podcast membahas sisi perangkat lunak dari upaya memperpanjang daya tahan baterai kacamata AI mereka. Diskusi dipandu Pascal bersama Rey dan Dmitrii, dengan fokus pada bagaimana membangun metrik daya yang bisa diandalkan untuk perangkat wearable sekecil kacamata pintar.

Pada kacamata AI, baterai tidak hanya menyuplai layar dan kamera, tetapi juga pemrosesan model kecerdasan buatan secara langsung di perangkat. Setiap kali pengguna bertanya, mengambil foto, atau menjalankan fitur asisten, konsumsi daya bisa berubah. Tim Meta ingin agar setiap metrik performa yang biasa diukur oleh insinyur—seperti latensi dan kecepatan respons—juga dipandang sebagai metrik daya. Dengan begitu, menulis kode yang lebih efisien ikut menghemat baterai.

Untuk mewujudkan pendekatan itu, tim membangun power monitor atau pemantau daya kustom yang dipasang di perangkat. Alat ini merekam pemakaian energi secara rinci sehingga ketika baterai tiba-tiba lebih boros dari versi sebelumnya, tim bisa langsung menemukan penyebabnya lewat jejak data. Mereka juga memperluas Perfetto, sebuah alat pelacak performa sumber terbuka yang banyak dipakai di ekosistem Android, agar bisa memberikan jejak yang koheren lintas perangkat. Sebab kacamata AI Meta bekerja bersama ponsel dan kadang layanan cloud, sehingga alur daya perlu dilihat sebagai satu sistem, bukan tiga perangkat terpisah.

Bagian penjaminan mutu dilakukan dengan bantuan lengan robot. Cara ini dipakai agar pengujian pemakaian baterai bisa berulang dengan kondisi fisik yang sama—misalnya posisi pemakaian, sudut, dan gerakan—tanpa kelelahan manusia. Tujuannya agar data yang dikumpulkan bisa dibandingkan dari satu versi perangkat lunak ke versi berikutnya.

Secara umum, power monitor merujuk pada sensor atau modul perangkat lunak yang mengukur seberapa besar arus listrik yang ditarik oleh komponen tertentu secara real time. Sementara Perfetto adalah proyek sumber terbuka dari Google yang biasa dipakai untuk menelusuri apa yang terjadi di dalam sistem operasi dan aplikasi, mirip kotak hitam untuk perangkat lunak. Pendekatan lintas perangkat seperti ini lazim dipakai pada produk yang mengandalkan kerja sama gadget dan ponsel, karena satu fitur sering kali membutuhkan beberapa perangkat sekaligus.

Episode ini tersedia di platform podcast pada umumnya dan menjadi bagian dari seri yang sebelumnya membahas sisi perangkat keras baterai ultra-tipis milik kacamata AI Meta.
