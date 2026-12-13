---
title: "Nous Research Rilis Hermes Agent v1.0.3, Rangkum 372 Pembaruan Sejak Versi Sebelumnya"
summary: "Nous Research (12/12) merilis Hermes Agent v1.0.3 sebagai patch yang menggabungkan sekitar 372 pull request sejak v1.0.2 ke kanal desktop, CLI, Docker, dan Hermes Cloud. Rilis ini juga memperbaiki jalur pembaruan pada aplikasi Windows Store."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-12T20:35:40.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.3"
categories: ["Standar Umum"]
---

Berdasarkan catatan rilis di repositori GitHub resmi, Nous Research (12/12) menerbitkan Hermes Agent v1.0.3, sebuah rilis patch yang menggabungkan sekitar 372 pull request yang masuk sejak versi v1.0.2 ke satu paket stabil untuk seluruh kanal distribusi: aplikasi desktop (macOS .dmg/.zip, installer Windows, Linux AppImage), aplikasi Microsoft Store, CLI, Docker, dan Hermes Cloud.

Bagi pengguna yang mengandalkan pembaruan otomatis, perubahan paling terasa ada di aplikasi Windows versi Store. Pada rilis v1.0.0 hingga v1.0.2, pembaruan dalam aplikasi gagal ketika layanan latar belakang (gateway) masih berjalan dan menampilkan kode kesalahan 0x80073D02. Mulai v1.0.3, proses pembaruan akan menghentikan gateway secara otomatis sebelum memasang versi baru, sehingga pengguna tidak perlu lagi menutup proses lewat Task Manager secara manual.

Nous Research mencatat bahwa sejak v1.0.2 terdapat 1.660 commit non-merge yang menyentuh 2.366 berkas, dengan 145 isu ditutup. Daftar fitur lengkap untuk periode ini sengaja tidak diuraikan satu per satu dan akan diterbitkan bersama v1.1.0. Beberapa penyempurnaan yang disebutkan sekilas antara lain penambahan Gemini Transcribe 1 sebagai penyedia transkripsi suara bawaan, pilihan mikrofon dan speaker untuk mode suara di CLI/TUI, dukungan ElevenLabs Realtime dan Grok sebagai mesin suara langsung, serta kemampuan GPT-Live lewat masuk dengan akun ChatGPT. Di sisi antarmuka, kolom pencarian model ditambahkan ke jendela pemilihan model pada aplikasi Desktop, dan pemroses penyorotan kode dipercepat.

Cara pembaruannya berbeda-beda tergantung kanal: aplikasi desktop akan memperbarui dirinya sendiri atau bisa diunduh ulang dari tabel rilis, aplikasi Microsoft Store diperbarui lewat Store, CLI lewat perintah `hermes update` atau pemasangan ulang, dan Docker/Hermes Cloud lewat image `nousresearch/hermes-agent:stable` atau `:latest`.

Secara umum, rilis patch seperti ini berfungsi sebagai titik stabil yang mengumpulkan banyak perbaikan kecil sekaligus, sehingga pengguna tidak perlu mengikuti setiap rilis minor satu per satu. Nous Research juga menyebutkan catatan rilis kurasi penuh untuk periode v1.0.0 hingga v1.0.3 akan diterbitkan bersama v1.1.0, termasuk daftar kontributor.
