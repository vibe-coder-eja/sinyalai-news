---
title: "NVIDIA Perkenalkan Tensor Flop Utilization untuk Mengukur Efisiensi GPU dalam Skala Besar"
summary: "NVIDIA (04/12) memperkenalkan Tensor Flop Utilization (TFU), cara baru mengukur efisiensi GPU dari telemetri perangkat keras tanpa rumus FLOPs per model. Metode ini diuji pada 6.144 GPU GB200 dan disebut berkorelasi erat dengan MFU."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T16:00:00.000Z
draft: false
sourceTitle: "Measure GPU Compute Efficiency at Scale with NVIDIA Tensor Flop Utilization"
categories: ["Produk Baru","Penerapan Industri"]
---

Berdasarkan tulisan di blog NVIDIA Developer (04/12), perusahaan memperkenalkan Tensor Flop Utilization (TFU), ukuran baru yang dipakai untuk melihat seberapa sibuk Tensor Core sebuah GPU saat menjalankan sebuah pekerjaan. TFU dirancang sebagai pengganti Model FLOPs Utilization (MFU), metrik yang selama ini dipakai komunitas AI untuk menilai efisiensi pelatihan model bahasa besar, tetapi sulit dihitung pada ribuan GPU sekaligus.

MFU membandingkan jumlah token yang benar-benar diproses per detik dengan jumlah token maksimum yang secara teori bisa dicapai jika GPU bekerja penuh. Selama ini, angka itu dihitung dari rumus yang menggabungkan kecepatan puncak GPU dengan jumlah operasi floating point yang dibutuhkan tiap token. Masalahnya, rumus tersebut rapuh: presisi campuran (misalnya FP8 dan FP16 dalam satu pelatihan) membuat puncak FLOPs sulit ditentukan, arsitektur model seperti Mixture-of-Experts butuh perhitungan khusus, dan kesalahan input sering terjadi. Dalam studi NVIDIA terhadap 608 pekerjaan pelatihan H100 di lingkungan produksi, 82 di antaranya ternyata mengandung kesalahan perhitungan FLOPs.

TFU menghindari rumus itu sepenuhnya. Alih-alih menghitung FLOPs dari konfigurasi model, TFU membaca langsung dua sinyal dari GPU: seberapa aktif Tensor Core bekerja dan seberapa tinggi jam unit pemrosesan (SM clock) berjalan saat pekerjaan berlangsung. Dari dua angka itu, TFU memperkirakan berapa bagian dari throughput puncak Tensor Core yang berhasil dipakai. Karena hanya butuh telemetri, TFU bisa dikumpulkan untuk seluruh armada GPU tanpa mengganggu pekerjaan yang sedang berjalan.

NVIDIA menguji TFU pada pelatihan model hybrid Mamba-Transformer dengan arsitektur MoE dan presisi campuran yang dijalankan di 6.144 GPU GB200. Hasilnya, TFU rata-rata sepakat dengan MFU yang dilaporkan aplikasi dalam selisih satu poin persentase, dengan korelasi 0,98 di 174 pekerjaan. TFU juga disebut berlaku untuk beban kerja Tensor Core apa pun, termasuk visi komputer, ucapan, multimodal, inferensi, dan reinforcement learning, tanpa harus menyesuaikan rumus untuk tiap jenis model.

Dari pengukuran 54,8 juta jam-GPU, NVIDIA melaporkan rata-rata pelatihan model bahasa besar berada di kisaran 17,2 persen TFU, sementara pekerjaan yang paling optimal mencapai 30–40 persen. Angka yang lebih kecil wajar ditemukan pada pekerjaan inferensi yang dibatasi oleh bandwidth memori atau pada tahap rollout reinforcement learning yang lebih banyak menunggu.

Secara umum, Tensor Core adalah bagian khusus di dalam GPU yang dioptimalkan untuk operasi perkalian matriks besar, yaitu inti dari komputasi neural network modern. Istilah "FLOPs" merujuk pada jumlah operasi floating point per detik, dan semakin tinggi persentasenya terhadap puncak, semakin efisien GPU dipakai. Karena TFU hanya mengandalkan data telemetri yang sudah tersedia lewat DCGM Exporter, tim infrastruktur bisa memantau efisiensi ribuan GPU secara rutin, lalu menyelidiki pekerjaan yang nilainya jauh di bawah rata-rata tanpa harus menjalankan profiler berat di setiap node.
