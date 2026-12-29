---
title: "GitHub mengembangkan Qubot agar belajar dari kueri dan masalah berulang"
summary: "GitHub membuat dua proses otomatis untuk membantu Qubot, agen analitik internalnya, memanfaatkan kueri lama dan menemukan pola kegagalan. Dalam evaluasi internal, pustaka kueri meningkatkan akurasi pada pertanyaan sulit sekitar 20 poin persentase."
company: "GitHub"
source: "https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T16:00:00.000Z
sitePublishedAt: 2026-12-29T15:07:27.740Z
edition: {"date":"2026-12-29","name":"malam"}
fromReleaseArchive: true
draft: false
sourceTitle: "What if your data analytics agent can learn in between requests?"
categories: ["Standar Umum"]
---

Berdasarkan tulisan blog resmi GitHub (22/12), perusahaan mengembangkan Qubot, agen analitik berbasis Copilot yang membantu tim mencari data dan wawasan dari gudang data internal. Dua proses otomatis yang berjalan di antara permintaan pengguna membantu Qubot menggunakan kueri lama sebagai contoh dan menemukan masalah yang berulang dalam sesi sebelumnya.

Proses pertama berjalan setiap malam untuk menyaring riwayat kueri karyawan. Sistem membuang kueri yang tidak cocok sebagai contoh analisis, seperti pemeriksaan rutin, menggabungkan kueri berulang yang hanya berbeda tanggal atau format, lalu mengutamakan pola yang digunakan banyak orang pada hari berbeda. Agen kemudian menjelaskan pertanyaan bisnis yang bisa dijawab oleh setiap kueri, sehingga Qubot dapat mencarinya berdasarkan maksud, bukan hanya teks kuerinya.

Saat menemukan contoh yang relevan, Qubot bisa mempelajari tabel yang digunakan, cara menggabungkan data, dan cara merangkum hasil. Dalam evaluasi internal GitHub, pustaka kueri ini meningkatkan akurasi untuk pertanyaan sulit sekitar 20 poin persentase dibandingkan pengujian tanpa fitur tersebut, tanpa kenaikan berarti pada waktu respons. Misalnya, saat seseorang bertanya tentang pola tertentu dalam data, contoh kueri terdahulu dapat memberi petunjuk tentang sumber data dan langkah analisis yang pernah dipakai.

Proses kedua berjalan setiap minggu dengan memeriksa catatan sesi Qubot, termasuk kueri gagal, percobaan ulang, dan koreksi pengguna. Proses ini mencari pola masalah yang berulang, lalu mengusulkan perbaikan pada kemampuan, petunjuk kerja, atau katalog data melalui usulan perubahan di repositori. GitHub menyaring pelajaran yang dibawa ke depan agar berguna untuk tugas lain, bukan hanya menyimpan sebanyak mungkin konteks. Secara umum, cara ini serupa dengan tim yang mencatat solusi atas masalah berulang supaya tidak perlu memulai dari awal setiap kali menghadapi pekerjaan sejenis.
