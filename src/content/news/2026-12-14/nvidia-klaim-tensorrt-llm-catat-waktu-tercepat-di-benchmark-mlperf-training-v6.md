---
title: "NVIDIA Klaim TensorRT LLM Catat Waktu Tercepat di Benchmark MLPerf Training v6.1 untuk RL pada Vera Rubin"
summary: "NVIDIA (14/12) mengumumkan bahwa TensorRT LLM sebagai mesin rollout mencapai waktu pelatihan tercepat di benchmark MLPerf Training v6.1 pada akselerator Vera Rubin di konfigurasi 56, 64, dan 1.024 GPU untuk benchmark GRPO Qwen3.5 397B."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/nvidia-tensorrt-llm-delivers-fastest-mlperf-v6-1-rl-training-on-nvidia-vera-rubin/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T17:00:00.000Z
draft: false
sourceTitle: "NVIDIA TensorRT LLM Delivers Fastest MLPerf v6.1 RL Training on NVIDIA Vera Rubin"
categories: ["Standar Umum"]
---

NVIDIA (14/12) mengumumkan hasil pengujian internal yang menunjukkan TensorRT LLM sebagai mesin *rollout* mencapai waktu pelatihan tercepat di benchmark MLPerf Training v6.1 pada platform Vera Rubin. Pencapaian itu tercatat pada konfigurasi 56, 64, dan 1.024 GPU untuk benchmark GRPO Qwen3.5 397B, sebuah tolok ukur baru yang ditambahkan MLCommons untuk mengukur kinerja *reinforcement learning* skala besar pada beban kerja AI agentik.

Pada konfigurasi 56 akselerator, menurut NVIDIA, sistem yang memadukan Vera Rubin, NVIDIA NeMo RL, dan TensorRT LLM mencatatkan waktu pelatihan 28,47 menit, lebih singkat dibanding hasil yang dilaporkan pada GPU GB300 dan GB200. Pada konfigurasi 64 GPU, sebuah kiriman dari Nebius menggunakan NeMo RL dan TensorRT LLM mencapai 24,82 menit. Angka-angka ini ditulis NVIDIA sebagai klaim perusahaan berdasarkan data MLPerf Training v6.1 yang mereka ambil dari situs MLCommons pada 23 November 2026.

TensorRT LLM, menurut NVIDIA, sudah mencakup fitur yang dirancang untuk alur kerja *reinforcement learning*, seperti pembaruan bobot secara langsung saat pelatihan berjalan, kemampuan menjeda dan melanjutkan generasi, serta API untuk pelatihan agentik. Fitur-fitur itu dibangun di atas orkestrator Ray yang bersifat opt-in, sehingga penempatan berbagai jenis pekerja bisa diatur lebih fleksibel. Dalam benchmark GRPO ini, MLCommons menggunakan metode Group Relative Policy Optimization untuk mengukur kinerja pada tahap *post-training* yang belakangan banyak dipakai untuk melatih agen AI.

Pertarungan sesungguhnya ada di tahap *rollout*, yaitu saat model mencoba menyelesaikan tugas di sebuah lingkungan dan hasilnya dipakai untuk memperbarui bobot. Pada konfigurasi 64 GPU, satu *rollout* memakan sekitar 140 detik, dan sebagian besar waktu itu habis untuk pemanggilan model, terutama fase *decode*. Artinya, latensi inferensi, bukan eksekusi alat, yang menentukan total waktu *rollout*. NVIDIA menjelaskan bahwa pada pelatihan RL, mesin *rollout* harus mengimbangi kecepatan pelatih: kalau terlalu cepat, hasilnya menunggu; kalau terlalu lambat, pelatih yang menunggu. Karena itu, tujuannya adalah memakai GPU sesedikit mungkin dengan tetap menjaga *throughput* per GPU setinggi mungkin, sembari memenuhi batas latensi yang ditetapkan oleh langkah pelatihan.

Secara umum, MLPerf adalah serangkaian benchmark yang dijalankan MLCommons untuk mengukur kinerja perangkat keras dan perangkat lunak pada beban kerja AI secara terbuka, sehingga hasil dari berbagai vendor bisa dibandingkan. Istilah *rollout* di sini merujuk pada satu kali percobaan model menghasilkan jawaban dalam sebuah episode, dan GRPO adalah salah satu metode *reinforcement learning* yang membandingkan jawaban-jawaban dalam satu kelompok untuk memperbarui kebijakan model. Dalam benchmark ini, satu langkah pelatihan menunggu 512 *trajectory* selesai dikumpulkan, sehingga *rollout* yang paling lambat menentukan total waktu, bukan rata-rata.
