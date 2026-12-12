---
title: "Nous Research Rilis Hermes Agent v1.0.1, Patch yang Mengumpulkan 311 Perubahan Sejak v1.0.0"
summary: "Nous Research (11/12) merilis Hermes Agent v1.0.1 sebagai patch yang menggabungkan sekitar 311 pull request sejak v1.0.0 ke kanal stabil di GitHub, Microsoft Store, Docker, dan Hermes Cloud."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.1"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-11T00:41:13.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.1"
categories: ["Standar Umum"]
---

Berdasarkan catatan rilis di GitHub, Nous Research (11/12) mengumumkan Hermes Agent v1.0.1, sebuah patch yang menggabungkan sekitar 311 pull request yang masuk sejak versi v1.0.0 ke satu rilis stabil. Pembaruan ini tersedia untuk pengguna GitHub CLI dan installer, aplikasi Microsoft Store, image Docker, serta layanan Hermes Cloud. Catatan teknis lengkap untuk periode ini akan diterbitkan bersama v1.1.0.

Pada commit 1432f26bd6, jendela perubahan sejak v1.0.0 tercatat memuat 1.481 non-merge commit yang menyentuh 3.044 berkas, dengan total penambahan 143.078 baris dan penghapusan 41.776 baris. Selama periode yang sama, 311 pull request digabungkan dan 179 isu ditutup. Angka-angka tersebut merupakan klaim dari Nous Research berdasarkan pengukuran internal mereka.

Rilis ini juga membawa sejumlah pembaruan yang sengaja tidak dirinci di catatan versi, di antaranya pemasangan MCP polos dengan status terpadu, pemindahan Desktop ke pembaruan kanal Stable/Canary/Main, migrasi sumber Desktop ke bundel Stable, halaman Settings › Models dengan pemilihan agen, integrasi ChatGPT di halaman Connections, tampilan sidebar chat yang diperbarui, indikator status tunggu di Desktop, serta pemasangan mesin llama.cpp sesuai permintaan. Pembaruan keamanan dompurify di aplikasi dokumentasi juga ikut disertakan.

Bagi pengguna yang ingin memperbarui, caranya bergantung pada kanal pemasangan: aplikasi Microsoft Store akan diperbarui lewat Store; pengguna CLI dapat menjalankan perintah `hermes update` atau menjalankan ulang installer; sementara pengguna Docker dan Hermes Cloud cukup menarik image `nousresearch/hermes-agent:stable` atau `:latest`. Aplikasi Desktop yang dipasang dari installer .exe atau .dmg tidak berubah pada rilis ini dan akan ikut pembaruan pada rilis bundel berikutnya.

Secara umum, istilah "patch release" merujuk pada pembaruan kecil yang fokus memperbaiki bug dan menstabilkan perubahan, bukan menambah fitur besar. Dalam praktik pengembangan perangkat lunak, pull request adalah usulan perubahan kode yang diajukan lewat platform seperti GitHub, lalu ditinjau dan digabungkan oleh pengelola proyek. Nous Research memilih menunda rincian lengkap ke v1.1.0 agar catatan rilis bisa disusun sekaligus untuk periode yang lebih panjang, sehingga pengguna tidak perlu membaca dua dokumen berbeda untuk memahami keseluruhan perubahan sejak v1.0.0.
