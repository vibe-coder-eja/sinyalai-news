---
title: "Mistral AI Rilis Mistral Crash Dynamics, Model Fisika untuk Simulasi Tabrakan Kendaraan"
summary: "Mistral AI memperkenalkan Mistral Crash Dynamics (Crashtral), model fondasi fisika yang memprediksi deformasi kendaraan akibat tabur frontal dalam hitungan detik dengan akurasi skala milimeter. Model ini dilatih dari 40.000 simulasi dan akan tersedia sebagai pratinjau dengan bobot terbuka pada Januari 2027."
company: "Mistral AI"
source: "https://mistral.ai/news/mistral-crash-dynamics/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T12:00:09.000Z
draft: false
sourceTitle: "Introducing Mistral Crash Dynamics."
categories: ["Rilis Model","Produk Baru"]
---

Berdasarkan rilis resmi Mistral AI (03/12), perusahaan memperkenalkan Mistral Crash Dynamics, atau yang dijuluki Crashtral, sebuah model fondasi fisika pertama mereka dari keluarga Forged. Model ini dirancang untuk memprediksi bagaimana struktur kendaraan berubah bentuk saat mengalami tabrakan frontal, dan diklaim mampu memindahkan pengetahuan fisika dari satu jenis kendaraan ke kendaraan lain. Crashtral tersedia dalam pratinjau awal, dengan bobot model yang rencananya dibuka di Hugging Face pada Januari 2027.

Bagi tim rekayasa yang selama ini harus menunggu berjam-jam hanya untuk satu kali simulasi, pendekatan ini berpotensi mengubah alur kerja. Dalam pengembangan kendaraan, setiap desain baru biasanya harus melewati simulasi finite element analysis (FEA) yang memakan waktu hingga 24 jam pada kluster HPC (high-performance computing) dengan ratusan hingga ribuan inti CPU. Crashtral, menurut Mistral AI, memangkas waktu itu menjadi hitungan detik, sehingga insinyur bisa mengeksplorasi lebih banyak varian sebelum memutuskan desain mana yang layak diuji secara fisik.

Model ini dilatih menggunakan 40.000 simulasi tabrakan kendaraan penuh dari delapan jenis kendaraan. Versi terbesarnya memiliki 1,5 miliar parameter dan diklaim mampu mempelajari pola fisika yang berlaku lintas kendaraan. Dalam evaluasi internal perusahaan, Crashtral disebut mencapai akurasi skala milimeter dalam memprediksi deformasi struktur. Arsitekturnya juga dirancang untuk menangani mesh (jaringan geometri) kendaraan berskala produksi yang melebihi 20 juta node, dan dapat diperluas ke mesh yang lebih besar dengan memanfaatkan beberapa GPU NVIDIA.

Salah satu temuan riset yang dipublikasikan bersama pengumuman ini adalah bahwa kemampuan generalisasi model meningkat seiring bertambahnya data dan ukuran model, mirip dengan hukum penskalaan (scaling laws) yang ditemukan pada large language model (LLM). Untuk beradaptasi dengan kendaraan baru atau mesh yang lebih detail, Crashtral disebut membutuhkan data jauh lebih sedikit dibanding model yang dilatih dari nol, dengan contoh kasus menunjukkan kebutuhan 18 kali lebih sedikit data pada mesh yang lebih halus dari data pelatihan.

Secara umum, model fondasi fisika adalah model AI yang dilatih untuk memahami perilaku fisik suatu sistem, bukan untuk menghasilkan teks seperti LLM. Dalam konteks Crashtral, model ini belajar dari ribuan simulasi tabrakan komputer untuk mengenali pola bagaimana logam dan struktur kendaraan merespons benturan. Setelah dilatih, model dapat menebak hasil simulasi baru tanpa harus menjalankan perhitungan fisika penuh dari awal, serupa dengan cara LLM menebak kata berikutnya berdasarkan pola dari teks yang sudah dipelajari. Pendekatan ini memungkinkan iterasi desain yang lebih cepat, karena hasil prediksi bisa diperoleh dalam detik, sementara simulasi tradisional membutuhkan waktu berjam-jam.
