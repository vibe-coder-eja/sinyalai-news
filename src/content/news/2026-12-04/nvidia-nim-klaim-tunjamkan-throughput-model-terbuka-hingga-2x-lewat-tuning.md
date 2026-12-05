---
title: "NVIDIA NIM Klaim Tunjamkan Throughput Model Terbuka hingga 2x Lewat Tuning Otomatis"
summary: "NVIDIA (04/12) mengumumkan pembaruan layanan NIM microservices yang diklaim menggandakan output-token throughput per GPU untuk model AI terbuka pada chip Blackwell dan Hopper, lewat alur kerja tuning otomatis."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T17:49:23.000Z
draft: false
sourceTitle: "How NVIDIA NIM Tuning Delivers 2x Throughput for Open Models"
categories: ["Rilis Model"]
---

Berdasarkan tulisan di blog developer NVIDIA (04/12), layanan NVIDIA NIM microservices versi terbaru diklaim mampu menggandakan output-token throughput per GPU dibanding mesin sumber terbuka bawaan ketika menjalankan model AI terbuka pada GPU NVIDIA Blackwell dan Hopper. Klaim ini muncul lewat alur kerja tuning otomatis yang menyesuaikan konfigurasi runtime tanpa mengubah bobot model, presisi, maupun jenis GPU.

Bagi tim yang menjalankan model AI di pusat data, peningkatan throughput berarti lebih banyak permintaan yang bisa dilayani oleh satu unit GPU pada batas latensi yang sama. Tuning manual untuk setiap model baru biasanya memakan waktu berminggu-minggu, apalagi bila framework tempat model dijalankan ikut diperbarui. NVIDIA merangkum pekerjaan itu ke dalam satu agen otomatis yang mengukur, menguji, lalu memilih konfigurasi terbaik.

Dalam rilis tersebut, NVIDIA menjelaskan bahwa tuning otomatis menyentuh empat aspek utama: presisi KV cache (memori pendek yang dipakai model saat menghasilkan teks), ukuran batch token, ukuran CUDA graph (cara GPU mengeksekusi komputasi berulang secara lebih efisien), dan speculative decoding (teknik menebak beberapa token sekaligus untuk mempercepat keluaran). Bobot model, checkpoint, presisi, topologi GPU, dan panjang konteks sengaja dipertahankan tetap agar hasil yang dibandingkan benar-benar hanya berbeda pada sisi runtime.

Hasil benchmark internal NVIDIA pada 37 model terbuka di sistem B200, H200, dan GB300 NVL72 menunjukkan rata-rata gain geometris 1,39x. Beberapa model mencatatkan hasil lebih tinggi: Gemma 4 26B disebut mencapai 2,01x pada H200, dan Llama 3.1 8B Instruct mencapai 1,96x pada GB300. NVIDIA menekankan bahwa angka-angka ini adalah klaim perusahaan berdasarkan metodologi pengujian internal mereka, bukan hasil verifikasi pihak independen.

Profil tuning yang dikirimkan menggabungkan beberapa teknik, antara lain KV cache berpresisi FP8, aktivasi MoE berformat MXFP8, penyesuaian anggaran token, perluasan cakupan CUDA graph, pemilihan kernel, serta speculative decoding dengan metode MTP, EAGLE3, atau draft head bawaan model. NVIDIA juga menyebut kerja sama dengan komunitas vLLM dan SGLang untuk resep penyajian model, serta adopsi profil NIM oleh Elice Cloud untuk beban kerja AI berdaulat.

NVIDIA menambahkan bahwa besaran peningkatan bervariasi tergantung arsitektur model dan perangkat keras. Model padat disebut lebih diuntungkan oleh bandwidth memori B200, sementara model MoE di H200 mendapat dorongan lebih besar dari speculative decoding. Beberapa model kecil disebut sudah mendekati batas efisiennya sehingga ruang peningkatan lebih sempit.

Secara umum, KV cache adalah memori yang dipakai model bahasa untuk menyimpan perhitungan sebelumnya agar tidak diulang saat menghasilkan token berikutnya, sementara speculative decoding adalah trik di mana model kecil atau draf internal menebak beberapa token ke depan, lalu model utama memverifikasi sekaligus—cara kerjanya mirip mengetik draf kalimat lalu meminta editor memeriksa cepat. Istilah MoE (Mixture of Experts) merujuk pada arsitektur model yang mengaktifkan hanya sebagian parameter untuk setiap permintaan, sehingga lebih hemat sumber daya.
