---
title: "OpenAI Tunjukkan Model AI Bisa Mengubah Cara Eksploitasi Kerentanan Server Dinilai"
summary: "OpenAI (15/12) memperkenalkan teknik dynamic weird machine programming yang dipakai GPT-6 Cyber untuk mengeksploitasi kerentanan NGINX HTTP/2 secara konsisten, dan menyarankan tim keamanan meninjau ulang prioritas perbaikan."
company: "OpenAI"
source: "https://openai.com/index/dynamic-weird-machine-programming"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T18:00:00.000Z
draft: false
sourceTitle: "Dynamic Weird Machine Programming"
categories: ["Rilis Model"]
---

Berdasarkan tulisan di blog OpenAI (15/12), peneliti keamanan perusahaan memperkenalkan teknik baru bernama dynamic weird machine programming, yang memungkinkan model AI menyesuaikan eksploit secara langsung terhadap kondisi server yang sedang berjalan. Dalam pengujian terhadap kerentanan NGINX HTTP/2, model GPT-6 Cyber berhasil menjalankan kode jarak jauh pada setiap percobaan, sementara eksploit konvensional secara konsisten gagal di kondisi yang sama.

Teknik ini bekerja dengan cara menempatkan model di dalam loop eksploit: saat menyerang, model membaca keadaan runtime target—misalnya isi memori heap yang berubah-ubah—lalu menyesuaikan payload dan langkah berikutnya secara dinamis. Pendekatan ini berbeda dari eksploit tradisional yang biasanya dibuat untuk satu konfigurasi tertentu dan membutuhkan waktu berminggu-minggu hingga berbulan-bulan agar bisa bekerja andal di berbagai lingkungan. Dengan model di dalam loop, eksploit dapat beradaptasi terhadap perbedaan versi perangkat lunak, sistem operasi, konfigurasi, hingga pola lalu lintas yang memengaruhi tata letak memori.

OpenAI menekankan implikasi langsung bagi tim keamanan. Selama ini, banyak kerentanan dianggap sulit dieksploitasi sehingga mendapat prioritas rendah, padahal dengan bantuan AI, eksploitasi bisa menjadi jauh lebih andal. Perusahaan menyarankan agar defender memasukkan pengujian berbantuan AI ke dalam proses triase kerentanan dan meninjau ulang skor CVSS ketika bukti menunjukkan tingkat eksploitabilitas yang lebih tinggi. OpenAI juga sedang mengevaluasi cara terbaik untuk membagikan informasi eksploitabilitas semacam ini kepada komunitas pertahanan.

Latar belakang riset ini berasal dari kerja sama dengan Ikotas Labs, firma keamanan asal Jepang yang menemukan kerentanan NGINX HTTP/2 menggunakan Codex. Temuan tersebut sudah disertai eksploit kerja dan usulan perbaikan. Tim OpenAI kemudian meneliti seberapa andal kerentanan itu bisa dieksploitasi di luar lingkungan laboratorium, termasuk pada server mereka sendiri. Hasilnya, eksploit awal mereka gagal ketika menemukan byte tak terduga pada objek yang akan dimodifikasi, karena logika eksploit berhenti agar tidak merusak server. Alih-alih memperbaiki teknik grooming memori secara manual, mereka membiarkan model yang memutuskan langkah selanjutnya secara adaptif.

Secara umum, istilah exploit primitive merujuk pada kemampuan dasar yang diberikan sebuah kerentanan kepada penyerang, seperti membaca atau menulis memori, memanggil fungsi, atau memanipulasi umur sebuah objek. Mengubah kemampuan dasar itu menjadi kendali penuh atas program adalah inti dari pengembangan eksploit. Dynamic weird machine programming menambahkan lapisan baru: alih-alih menulis semua logika itu secara manual, peneliti menyerahkan sebagian keputusan kepada model yang bisa membaca keadaan target secara langsung dan bereaksi terhadapnya. Dengan kata lain, eksploit tidak lagi kaku, melainkan bisa berubah bentuk mengikuti kondisi server yang sedang diserangnya.
