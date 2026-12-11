---
title: "Mozilla dan OpenAI: GPT-6 Cyber Bantu Temukan 146 Bug Firefox"
summary: "Mozilla melaporkan temuan 146 bug pada Firefox, termasuk 17 di antaranya berisiko tinggi, lewat alur kerja agentic berbasis GPT-6 Cyber milik OpenAI (11/12). Tim keamanan Mozilla memverifikasi setiap temuan sebelum perbaikan digabungkan ke kode Firefox."
company: "OpenAI"
source: "https://openai.com/business/customer-stories/mozilla-firefox-security"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-11T00:00:00.000Z
draft: false
sourceTitle: "How Mozilla used GPT-6 Cyber to find 146 Firefox bugs"
categories: ["Rilis Model"]
---

Mozilla melaporkan temuan 146 bug pada Firefox, termasuk 17 di antaranya berisiko tinggi, setelah sekitar tiga minggu menjalankan alur kerja agentic berbasis GPT-6 Cyber dari OpenAI (11/12). Temuan itu muncul dari pengujian terhadap kode Firefox versi terkini, browser yang sudah puluhan tahun diperkuat lapisan keamanannya.

Tim Mozilla membangun alur kerja tersebut di atas Codex SDK dengan pembungkus tipis berbasis Python. Setiap target pengujian dijalankan di mesin virtual terpisah yang diberi akses ke kode sumber Firefox dan alat fuzzing milik Mozilla. Agen di dalam GPT-6 Cyber menyusun hipotesis tentang potensi kerentanan, lalu mengujinya. Sebuah temuan baru dianggap lolos bila bisa memicu crash pada Firefox secara deterministik, dan agen kedua memeriksa apakah kerentanan itu benar-benar ada atau muncul karena kode sengaja diubah oleh agen pertama. "Di antara dua gerbang itu, tingkat positif palsu kami sangat rendah," ujar Brian Grinstead, Distinguished Engineer di Mozilla.

Temuan yang lolos verifikasi masuk ke proses tinjauan rekayasa Mozilla. Insinyur browser menilai bukti, memeriksa apakah perbaikan yang disarankan benar-benar menutup akar masalah, lalu mengajukan perbaikan untuk ditinjau ulang oleh insinyur lain, termasuk soal konvensi kode dan pengujian regresi. Grinstead menambahkan, "Setiap kerentanan yang kami perbaiki membuat Firefox lebih aman bagi pengguna kami. Model siber OpenAI, seperti GPT-6 Cyber, membantu insinyur kami menemukan lebih banyak bug, memperbaikinya, dan merilis pembaruan keamanan ke jutaan pengguna."

Mozilla juga memakai GPT-6 Cyber untuk variant scanning, yaitu pencarian pola kerentanan serupa di seluruh basis kode. Dalam satu putaran, tim memakai 198 target yang berasal dari bug berisiko tinggi yang diperbaiki pada 2023 dan menemukan 14 bug baru, termasuk tiga yang dinilai berisiko tinggi. Pada September, variant scanning menyumbang mayoritas temuan dalam program pemindaian Mozilla. Kerja sama dengan OpenAI sebelumnya juga membantu Mozilla merilis perbaikan tepat waktu menjelang kompetisi hacking Pwn2Own 2026; menurut Grinstead, beberapa serangan terdaftar ternyata menyasar bug yang sama dan tidak ada peserta yang berhasil mengeksploitasi Firefox.

Secara umum, istilah agentic merujuk pada sistem AI yang dapat menjalankan serangkaian langkah secara otonom, mulai dari membaca kode, menjalankan alat pengujian, hingga menghasilkan laporan dan perbaikan awal. Fuzzing adalah teknik pengujian keamanan yang memberikan masukan tidak valid atau acak ke perangkat lunak untuk melihat apakah perangkat lunak tersebut mogok atau berperilaku tidak wajar. Dalam alur kerja Mozilla, GPT-6 Cyber berperan sebagai asisten yang mengusulkan hipotesis dan perbaikan, sementara keputusan akhir tetap berada di tangan insinyur manusia.
