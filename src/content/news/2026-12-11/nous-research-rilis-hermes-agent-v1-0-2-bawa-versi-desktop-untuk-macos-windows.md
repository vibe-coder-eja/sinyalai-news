---
title: "Nous Research Rilis Hermes Agent v1.0.2, Bawa Versi Desktop untuk macOS, Windows, dan Linux"
summary: "Nous Research (11/12) merilis pembaruan Hermes Agent v1.0.2 yang melengkapi versi desktop untuk macOS, Windows, dan Linux, sekaligus memperbaiki sejumlah bug pada aplikasi dan fitur impor."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.2"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-11T08:05:57.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.2"
categories: ["Standar Umum"]
---

Nous Research (11/12) merilis pembaruan Hermes Agent v1.0.2, sebuah rilis tambalan (patch) yang melengkapi versi desktop untuk macOS, Windows, dan Linux yang sebelumnya absen di v1.0.1. Dengan pembaruan ini, aplikasi desktop untuk ketiga sistem operasi utama tersebut kini memiliki nomor versi yang sama dengan versi CLI, Microsoft Store, dan Docker.

Rilis v1.0.2 membawa paket pemasangan untuk macOS dalam format .dmg dan .zip, installer Windows untuk arsitektur x64, arm64, serta paket universal, serta AppImage Linux untuk x64 dan arm64. Pengguna yang sudah memasang aplikasi desktop dari versi sebelumnya akan menerima pembaruan otomatis ke v1.0.2. Sementara itu, pembaruan untuk aplikasi Microsoft Store dilakukan melalui Store, dan pengguna CLI dapat memperbarui lewat perintah `hermes update` atau menjalankan ulang skrip pemasangan. Untuk pengguna Docker, citra stabil tersedia di `nousresearch/hermes-agent:stable`.

Sejumlah perbaikan bug juga disertakan. Pada aplikasi desktop, berpindah antarp percakapan tidak lagi menyebabkan kedip layar, komponen composer yang tiba-tiba hilang, atau posisi gulir yang meloncat sendiri. Fitur diktasi langsung (live dictation) kini menampilkan transkrip di atas bentuk gelombang suara, dan kontrol Portal Simple yang sebelumnya tidak bisa dibuka sudah bisa diakses kembali. Pada aplikasi web, tab yang belum masuk tidak lagi menampilkan kotak pesan di balik layar masuk.

Pada fitur pencadangan dan impor, perintah `hermes import` kini hanya memulihkan berkas yang disimpan penyedia memori di luar profil pada jalur yang dideklarasikan penyedia tersebut. Fitur ini juga memberi tahu kapan dan mengapa sebuah impor perlu dijalankan dua kali, serta mempertahankan titik undo yang tepat untuk setiap berkas yang diganti oleh opsi `--keep-host`. Selain itu, modul NixOS kini mengarahkan direktori rumah melalui salinan berkas mode kontainer yang dimiliki root, sehingga variabel `HERMES_HOME` dikenali dengan benar saat peluncuran.

Secara umum, patch seperti v1.0.2 berfungsi untuk merapikan pengalaman pengguna di berbagai platform sekaligus mengejar ketertinggalan versi desktop dari rilis sebelumnya. Catatan perubahan yang lebih lengkap, menurut catatan rilis, akan menyertai rilis v1.1.0 yang akan datang.
