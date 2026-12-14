---
title: "AWS Rilis Amazon Transcribe Sinkron: Transkrip Audio Jadi dalam Hitungan Detik"
summary: "AWS memperkenalkan Amazon Transcribe synchronous API bernama TranscribeAudio pada 20 November 2026. Layanan ini memungkinkan pengguna mengirim satu file audio utuh dan menerima transkrip lengkap dalam satu respons, tanpa perlu memulai job atau menunggu polling."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/get-transcripts-in-seconds-with-the-new-amazon-transcribe-synchronous-api/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T21:31:51.000Z
draft: false
sourceTitle: "Get transcripts in seconds with the new Amazon Transcribe synchronous API"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi AWS (08/12), Amazon Transcribe kini menawarkan API transkripsi sinkron bernama TranscribeAudio. Dengan API ini, pengguna cukup mengirim satu file audio utuh dalam satu permintaan dan mendapatkan transkrip lengkap dalam satu respons, biasanya hanya dalam hitungan detik. Tidak ada job yang harus dimulai, tidak ada status yang harus dicek berulang, dan tidak ada koneksi yang harus dijaga tetap terbuka.

Selama ini, AWS menyediakan dua cara mentranskripsikan audio lewat Amazon Transcribe. Cara pertama adalah transkripsi batch, yang cocok untuk volume besar: file diunggah ke Amazon Simple Storage Service (Amazon S3), lalu sebuah job dijalankan dan pengguna menunggu hasilnya. Cara kedua adalah transkripsi streaming, yang dirancang untuk audio langsung: koneksi persisten dibuka dan potongan-potongan audio dikirim sambil direkam. TranscribeAudio mengisi celah di antara keduanya untuk aplikasi interaktif yang sudah memegang file utuh dan ingin hasil seketika.

Banyak aplikasi pada dasarnya bekerja dengan audio yang sudah direkam: pesan suara, rekaman panggilan dukungan, klip video, atau catatan suara yang baru saja diunggah pengguna. Dalam situasi seperti ini, pengguna biasanya masih menunggu dan ingin membaca transkripnya saat itu juga. API sinkron menjawab kebutuhan itu dengan satu permintaan masuk dan transkrip lengkap keluar di respons yang sama, menggunakan mesin transkripsi yang sama dengan mode batch.

TranscribeAudio mendukung berbagai fitur Amazon Transcribe dalam satu permintaan dan respons. Fitur-fitur tersebut meliputi transkrip lengkap dengan timestamp per kata, format otomatis untuk angka, tanggal, mata uang, dan nomor telepon, pemilihan atau deteksi bahasa otomatis, pelabelan pembicara untuk audio dengan 2 hingga 30 pembicara, identifikasi saluran untuk audio stereo, kosakata khusus untuk istilah domain tertentu, penyaringan kosakata, serta deteksi dan penyamaran informasi identitas pribadi (PII) dalam bahasa Inggris, Spanyol, Prancis, Italia, Jerman, dan Portugal. Format audio yang didukung mencakup WAV, MP3, FLAC, M4A, MP4, Ogg, WebM, dan AMR, dengan batas 25 MB untuk audio yang dikirim langsung dan 500 MB untuk audio yang diambil dari Amazon S3. API ini menerima audio hingga 1 jam dalam 11 bahasa, termasuk Inggris, Spanyol, Prancis, Italia, Jerman, Jepang, Portugis, Korea, serta bahasa Mandarin dalam varian Sederhana, Tradisional, dan Hong Kong.

Secara umum, transkripsi otomatis atau automatic speech recognition (ASR) adalah teknologi yang mengubah ucapan menjadi teks. Istilah speaker diarization merujuk pada kemampuan sistem membedakan siapa yang berbicara dalam satu rekaman, sementara PII redaction berarti menghapus atau menyamarkan data pribadi seperti nama dan nomor telepon dari hasil transkrip. Untuk hasil paling akurat, AWS merekomendasikan format audio tanpa kompresi seperti FLAC atau WAV PCM 16-bit bila memungkinkan.

API ini cocok dipakai pada asisten suara dan aplikasi percakapan yang mengubah giliran bicara pengguna menjadi teks sebelum diproses, alat bantu agen yang mentranskripsikan segmen panggilan sesuai permintaan, transkripsi klip di aplikasi media dan kolaborasi, serta pesan suara dan voice note yang ingin langsung bisa dibaca pengguna. Untuk audio yang lebih dari 1 jam atau pemrosesan massal banyak file, AWS menyarankan tetap menggunakan transkripsi batch.
