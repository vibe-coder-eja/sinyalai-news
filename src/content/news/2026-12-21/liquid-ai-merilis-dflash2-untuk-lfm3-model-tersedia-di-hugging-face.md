---
title: "Liquid AI merilis DFlash2 untuk LFM3; model tersedia di Hugging Face"
summary: "Liquid AI mengumumkan dua model penduga DFlash2 untuk LFM3 versi 4-bit. Dalam pengujian perusahaan, LFM3-1.7B berjalan 3,4 kali lebih cepat di Apple M5 Max dan 4,5 kali di Samsung Galaxy S26 Ultra."
company: "Hugging Face"
source: "https://huggingface.co/blog/LiquidAI/lfm3-dflash2"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T18:12:39.000Z
draft: false
sourceTitle: "Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters"
categories: ["Standar Umum"]
---

Liquid AI mengumumkan dua model penduga DFlash2 untuk mempercepat LFM3-1.7B dan model visi-bahasa LFM3-VL-2B pada laptop dan ponsel. Berdasarkan pengumuman Liquid AI yang dimuat di Hugging Face (21/12), model ini dirancang untuk digunakan dengan LFM3 versi 4-bit pada perangkat lokal.

Dalam pengujian menggunakan mesin inferensi buatan Liquid AI, LFM3-1.7B menghasilkan 1.353 token per detik di Apple M5 Max, 3,4 kali kecepatan tanpa model penduga. Di Samsung Galaxy S26 Ultra, kecepatannya 178 token per detik, atau 4,5 kali lebih tinggi. LFM3-VL-2B mencapai 1.283 token per detik di M5 Max dan 195 token per detik di ponsel tersebut. Token adalah satuan potongan teks yang diproses atau dihasilkan model; seluruh angka itu merupakan hasil pengujian perusahaan.

DFlash2 bekerja dengan meminta model kecil memperkirakan beberapa token berikutnya, lalu model utama memeriksa perkiraan tersebut sekaligus. Setiap model penduga memiliki 338,8 juta parameter dan memperkirakan hingga 15 token dalam satu proses. Menurut Liquid AI, metode pemeriksaannya menjaga keluaran tetap mengikuti model utama, sementara model penduga membantu mempercepat proses menghasilkan jawaban.

Kedua model penduga tersedia di Hugging Face. Liquid AI juga menyediakan mesin inferensi untuk Mac dan iPhone dengan chip M5 atau A19 dan generasi lebih baru; untuk perangkat dengan chip M4, koleksinya mencakup model penduga DSpark. Secara umum, pendekatan ini memungkinkan model kecil membantu model yang lebih besar bekerja lebih cepat dengan menyiapkan tebakan untuk diperiksa.
