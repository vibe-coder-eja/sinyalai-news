---
title: "Google Rilis Gemini Decision 2, Model Penilaian Multimodal dengan Skor Tertinggi di Artificial Analysis Decision Index"
summary: "Google merilis Gemini Decision 2, model keputusan (decision model) yang mendukung teks, gambar, audio, video, dan PDF secara native. Model ini mencatatkan skor 79 di Artificial Analysis Decision Index dan tersedia di Google AI Studio serta Gemini for business dengan harga tetap US$0,10 per 1 juta token input."
company: "Google"
source: "https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T09:55:26.000Z
draft: false
sourceTitle: "Gemini Decision 2: A frontier decision model"
categories: ["Rilis Model"]
---

Google mengumumkan peluncuran Gemini Decision 2 pada (15/12), model keputusan terbaru mereka yang dirancang untuk menilai berbagai jenis masukan—mulai dari teks, gambar, audio, video, hingga PDF—dan mengembalikan skor probabilitas dalam satu langkah. Berbeda dari model generatif yang menghasilkan teks kata demi kata, model keputusan bekerja dengan menerima masukan beserta pertanyaan tetap, lalu langsung mengeluarkan skor untuk setiap opsi jawaban. Pendekatan ini memungkinkan ratusan pertanyaan ya/tidak, pilihan ganda, atau penilaian berbasis rubrik dijalankan secara bersamaan terhadap satu masukan yang sama dalam hitungan milidetik.

Menurut Google, Gemini Decision 2 meraih skor 79 di Artificial Analysis Decision Index, setara dengan posisi teratas pada indeks tersebut—naik 13 poin dari generasi sebelumnya. Model ini juga menurunkan latensi API menjadi 120–170 milidetik, lebih cepat dari Gemini Decision 1, dengan harga yang sama yaitu US$0,10 per 1 juta token input dan tanpa biaya token output. Sejak API Gemini Decisions diluncurkan bulan lalu, lebih dari 30 miliar keputusan telah diproses oleh tim internal Google dan pengembang eksternal.

Peningkatan paling menonjol terjadi pada lima area: penalaran multi-langkah, evaluasi konteks panjang hingga 256 ribu token, penilaian berbasis rubrik, pemahaman multibahasa, dan tugas multimodal native. Dalam contoh penggunaan, Google menunjukkan kemampuan model memindai 100 perjanjian PDF dalam waktu kurang dari satu detik untuk menandai kontrak yang belum ditandatangani, mengklasifikasikan audio dukungan pelanggan ke dalam kategori Billing, IT, Shipping, dan Sales dalam satu proses tanpa tahap transkripsi terpisah, serta menjalankan 10 pemeriksaan paralel untuk mendeteksi mobil merah dalam video—memproses 2.330 keputusan dalam 9,7 detik.

Di tingkat internal, YouTube menggunakan Decisions API untuk mengevaluasi sinyal kualitas konten pada sistem rekomendasi, sementara tim Google Shopping memanfaatkannya untuk memilih penawaran yang lebih andal dan kompetitif. Program Early Access juga menunjukkan penerapan di berbagai industri: tim operasional menilai panggilan pelanggan langsung dari rekaman audio, tim teknik memeriksa gambar dan menilai tingkat keparahan visual, serta tim yang menangani dokumen campuran menjalankan pemeriksaan kebijakan dan triase secara paralel.

Secara umum, model keputusan (decision model) merupakan kategori model AI yang dirancang khusus untuk tugas klasifikasi dan penilaian terstruktur—bukan untuk menghasilkan teks bebas. Berbeda dengan model generatif yang memprediksi kata berikutnya, model keputusan langsung memetakan masukan ke skor atau label, sehingga lebih efisien untuk skenario yang membutuhkan keputusan cepat dan terukur, seperti penyaringan konten, routing otomatis, dan pemeriksaan kepatuhan.
