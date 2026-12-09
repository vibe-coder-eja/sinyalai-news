---
title: "AWS dan Odyssey Tingkatkan Inferensi World Model Real-Time di EC2 P6-B200"
summary: "AWS (08/12) mengumumkan hasil kolaborasi dengan Odyssey untuk mengoptimalkan inferensi model dunia secara real-time pada instans Amazon EC2 P6-B200 berbasis NVIDIA B200. Lewat dua tahap optimasi, kecepatan naik dari 1,6x menjadi 2,1x lipat dibanding NVIDIA H100, mendekati batas teoritis 2,3x."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/odysseys-path-to-real-time-world-model-inference-on-amazon-ec2-p6-b200/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T21:36:23.000Z
draft: false
sourceTitle: "Odyssey’s path to real-time world model inference on Amazon EC2 P6-B200"
categories: ["Produk Baru"]
---

Berdasarkan tulisan di blog AWS Machine Learning (08/12), AWS bekerja sama dengan Odyssey, laboratorium AI yang membangun foundation world models, untuk memindahkan beban kerja inferensi real-time dari GPU NVIDIA H100 ke instans Amazon EC2 P6-B200 yang memakai NVIDIA B200. Tujuannya adalah memenuhi target 16 frame per detik (FPS) untuk model Odyssey-2 Max, yang membutuhkan komputasi enam kali lebih besar per langkah generasi dibanding pendahulunya, Odyssey-2 Pro.

World model adalah sistem AI generatif yang mensimulasikan evolusi dunia secara koheren, dan sering dipakai pada aplikasi seperti kontrol robotika serta gim generatif. Dalam skenario tersebut, latensi menjadi syarat produk: pengalaman pengguna terasa patah jika respons tidak datang secara real-time. Karena biaya komputasi adalah komponen utama biaya penyajian model generatif, setiap FPS yang tidak tercapai berarti biaya per frame yang lebih tinggi.

Pemindahan langsung ke P6-B200 awalnya hanya menghasilkan 10 FPS, atau peningkatan 1,6x dibanding baseline H100 sebesar 6,3 FPS. Spesifikasi NVIDIA B200 menjanjikan 2,3x lebih banyak komputasi dense half-precision dibanding H100, sehingga hasil tersebut jauh dari potensi perangkat keras. AWS dan Odyssey membagi pekerjaan menjadi dua fase: fase pertama menutup kesenjangan efisiensi pada presisi native, dan fase kedua mengeksplorasi trade-off kualitas-performa atau paralelisme tambahan bila target belum tercapai.

Pada fase pertama, tim AWS Forward Deployed Engineering (FDE) memulai dengan profil mendalam terhadap denoiser model difusi Odyssey-2 Max menggunakan PyTorch 2.9.1 dan CUDA 12.9 di atas AWS Deep Learning AMI. Profil menunjukkan tiga hambatan utama: GPU menganggur selama 18 persen waktu karena kernel berjalan terlalu cepat sehingga overhead peluncuran tidak bisa disembunyikan, Torch Compile melewatkan beberapa peluang fusion kernel seperti layer normalization, serta kernel alternatif yang lebih baru seperti FlashAttention-4 layak dievaluasi.

Untuk mengatasi hambatan tersebut, tim merekam semua kernel dalam CUDA Graph agar biaya peluncuran dibayar sekali per grafik, sehingga waktu menganggur turun menjadi 0,4 persen. Mereka juga menyederhanakan jalur kode yang di-trace agar compiler bisa melakukan optimasi lebih agresif, serta mengaktifkan kernel fused dari pustaka eksternal. Hasilnya, throughput naik menjadi 13,3 FPS, atau peningkatan 2,1x dibanding H100, mendekati batas teoritis 2,3x. Setelah itu, tim Odyssey menerapkan pendekatan fase kedua dengan beralih ke kernel MXFP8 yang dioptimasi, dengan dampak minimal terhadap kualitas, untuk menutup sisa kesenjangan menuju target 16 FPS.

Secara umum, CUDA Graph adalah teknik di mana serangkaian operasi GPU direkam terlebih dahulu lalu dijalankan ulang sebagai satu kesatuan, sehingga mengurangi overhead peluncuran kernel satu per satu. Istilah kernel sendiri merujuk pada fungsi kecil yang berjalan langsung di GPU untuk menjalankan bagian tertentu dari komputasi. Pendekatan yang dipakai AWS dan Odyssey menggambarkan pola yang umum dijumpai pada migrasi ke GPU generasi baru: peningkatan spesifikasi di atas kertas tidak otomatis terasa di aplikasi nyata tanpa profil dan optimasi yang cermat.
