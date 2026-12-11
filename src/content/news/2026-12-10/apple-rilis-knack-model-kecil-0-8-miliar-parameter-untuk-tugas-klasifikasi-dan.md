---
title: "Apple Rilis Knack, Model Kecil 0,8 Miliar Parameter untuk Tugas Klasifikasi dan Perangkingan"
summary: "Apple (10/12) mempublikasikan riset Knack, model bahasa kecil berbasis Qwen3.5-0,8B yang belajar langsung saat melayani permintaan tanpa label manusia. Pada 19 tolok ukur bahasa, model ini disebut mengungguli gurunya yang 27 miliar parameter dengan throughput 196 dokumen per detik per GPU."
company: "Apple"
source: "https://machinelearning.apple.com/research/knack-sample-efficient-learning"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T00:00:00.000Z
draft: false
sourceTitle: "Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks"
categories: ["Rilis Model","Fitur & Skills"]
---

Apple (10/12) mempublikasikan riset berjudul Knack: Sample-Efficient On-the-Job Learning for Fixed-Option and Ranking Tasks di situs Machine Learning Research-nya. Knack adalah model bahasa kecil berbasis Qwen3.5-0,8 miliar parameter yang dirancang untuk tugas klasifikasi, penandaan, dan perangkingan ulang (reranking). Pendekatan utamanya adalah belajar secara daring saat model sudah melayani permintaan, tanpa memerlukan label dari manusia.

Dalam arsitektur Knack, sebuah komponen bernama System 1 mengambil 50 kandidat dari bank lapisan ke-7 yang dibekukan, menyelaraskannya lewat contextualizer, lalu merangking seluruh 50 kandidat dalam satu lintasan. Secara asynchronous, sebuah model guru memberi label pada sebagian masukan untuk melatih siswa lewat metode forward-KL, sekaligus menyesuaikan fetch head secara listwise. Dengan cara ini, model kecil disebut mampu beradaptasi menggunakan sedikit contoh saja.

Pada 19 tolok ukur bahasa, Apple melaporkan Knack mencapai rata-rata 0,675, sedikit di atas model gurunya yang berukuran 27 miliar parameter (0,664) dan GLM-5.3-Flash (0,664). Kecepatan pemrosesan disebut mencapai 196 dokumen per detik per GPU, atau sekitar 69 kali lebih cepat. Apple juga menyebut 200 pertanyaan pertama sudah menutup 0,63 dari kesenjangan performa terhadap guru, mengalahkan metode OCaTS serta Cache & Distil dengan selisih +0,099 hingga +0,131. Untuk perangkingan ulang, Knack rata-rata mencapai 0,572 pada pencarian BM25 dan 0,616 pada pencarian hibrida, sementara Qwen3-Reranker-8B tercatat di 0,589 dan 0,650 dengan throughput 9,1 kali lebih lambat. Kode Knack akan dibuka ke publik.

Secara umum, model bahasa kecil adalah versi ringkas dari model besar dengan jumlah parameter lebih sedikit, sehingga lebih hemat biaya dan lebih cepat saat dijalankan. Istilah reranking merujuk pada tahap penyusunan ulang hasil pencarian agar yang paling relevan muncul di posisi atas. Knack menarik karena menunjukkan bahwa untuk tugas dengan pilihan jawaban tetap atau perangkingan, fitur bawaan dari model kecil sudah cukup dan cukup disempurnakan lewat sedikit contoh, tanpa harus melatih ulang model besar dari awal.
