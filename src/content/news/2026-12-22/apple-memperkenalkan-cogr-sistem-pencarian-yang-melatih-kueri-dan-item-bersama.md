---
title: "Apple memperkenalkan CoGR, sistem pencarian yang melatih kueri dan item bersama"
summary: "Apple memperkenalkan CoGR, kerangka pencarian yang membuat model bahasa besar menghasilkan kata kunci untuk kueri dan item, lalu melatih keduanya agar lebih selaras. Menurut Apple, CoGR mengungguli pembanding pada dua pengujian."
company: "Apple"
source: "https://machinelearning.apple.com/research/co-evolving-generative-retriever"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T00:00:00.000Z
draft: false
sourceTitle: "It Takes Two to Match: Co-Evolving Generative Retriever with Reinforcement Learning"
categories: ["Standar Umum"]
---

Apple memperkenalkan CoGR, kerangka pencarian yang melatih model bahasa besar untuk menghasilkan kata kunci dari sisi kueri dan item yang dicari. Berdasarkan rilis resmi Apple (22/12), kata kunci dari kedua sisi dicocokkan melalui indeks terbalik, yaitu susunan data yang membantu sistem menemukan entri berdasarkan kata-kata di dalamnya. Pendekatan ini ditujukan untuk tahap awal pencarian, saat sistem menyaring calon hasil sebelum mengurutkannya lebih lanjut atau memasukkannya ke proses lelang iklan.

Dalam banyak sistem pencarian, tahap awal ini perlu memilih sejumlah kecil kandidat dari kumpulan yang sangat besar. CoGR membuat satu model menghasilkan kata kunci yang mewakili kueri pengguna dan model lain menghasilkan kata kunci yang mewakili item. Dengan begitu, proses pencocokan dilakukan langsung di ruang kata kunci yang dibentuk kedua model, sementara pencarian tetap memakai infrastruktur indeks kata kunci yang sudah umum digunakan.

Pelatihannya berlangsung dalam dua tahap. Pertama, penyelarasan awal dilakukan melalui penyetelan halus terawasi agar kata kunci dari kueri dan item berada dalam ruang yang cocok. Setelah itu, pembelajaran penguatan mengoptimalkan kedua model secara bergantian: model kueri dinilai dari skor F1 hasil pencarian, sedangkan model item mendapat nilai berdasarkan seberapa besar kata kuncinya mengubah skor tersebut. Skor F1 merangkum ketepatan dan cakupan hasil pencarian. Menurut Apple, CoGR mencatat skor F1 lebih tinggi 10,9 persen daripada pembanding terkuat pada data internal APP Marketplace dan 36,1 persen pada tolok ukur publik WANDS.

Secara umum, sistem pencarian bekerja dengan menyaring calon hasil lebih dulu, lalu menilai dan mengurutkan kandidat yang tersisa. Bayangkan seseorang mencari aplikasi untuk mengedit foto: sistem perlu menghubungkan kata-kata dalam permintaan itu dengan istilah yang mewakili aplikasi, meski pengguna dan pembuat aplikasi mungkin memakai kata berbeda. CoGR meneliti cara melatih kedua sisi pencocokan agar lebih selaras; hasil yang dilaporkan Apple berasal dari pengujian, bukan keterangan bahwa kerangka ini telah diterapkan pada layanan tertentu.
