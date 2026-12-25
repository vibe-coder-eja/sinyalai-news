---
title: "Nous Research merilis Hermes Agent v1.1.1 untuk memperbaiki masuk di aplikasi seluler"
summary: "Hermes Agent v1.1.1 memperbaiki masalah masuk pada aplikasi seluler Hermes yang terhubung ke gateway v1.1.0. Pengguna cukup memperbarui gateway; aplikasi seluler yang sudah terpasang tidak perlu diperbarui."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.1"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-24T20:49:16.000Z
draft: false
sourceTitle: "Hermes Agent v1.1.1"
categories: ["Standar Umum"]
---

Nous Research merilis Hermes Agent v1.1.1 sebagai pembaruan perbaikan untuk mengatasi masalah masuk pada aplikasi Hermes Mobile yang terhubung ke gateway v1.1.0. Dalam catatan rilis resmi Nous Research (24/12), perusahaan menyebut pengguna cukup memperbarui gateway ke v1.1.1 agar aplikasi seluler yang sudah terpasang dapat digunakan kembali tanpa pembaruan aplikasi.

Masalahnya berdampak berbeda pada tiap platform: pengguna Android gagal masuk, sedangkan aplikasi iOS macet setelah token akses pertamanya kedaluwarsa. Penyebabnya, gateway v1.1.0 mengirimkan ID masuk dalam respons yang tidak dapat dibaca aplikasi seluler tersebut. Di v1.1.1, ID itu dikirim melalui bagian lain dari respons; aplikasi desktop tetap menerima format yang dibutuhkannya.

Pembaruan ini juga merangkum 45 permintaan perubahan yang digabungkan sejak v1.1.0 di berbagai kanal, termasuk aplikasi desktop, Microsoft Store, CLI, Docker, dan Hermes Cloud. Catatan lengkap untuk perubahan dalam rentang tersebut akan disertakan bersama v1.2.0.

Secara umum, gateway adalah layanan penghubung yang meneruskan komunikasi antara aplikasi dan layanan yang dituju. Dalam kasus ini, memperbarui gateway memperbaiki proses masuk tanpa mengharuskan pengguna memasang ulang aplikasi seluler.
