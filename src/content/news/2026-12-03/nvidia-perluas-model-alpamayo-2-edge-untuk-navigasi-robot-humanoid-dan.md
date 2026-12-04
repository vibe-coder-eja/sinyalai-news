---
title: "NVIDIA Perluas Model Alpamayo 2 Edge untuk Navigasi Robot Humanoid dan Kendaraan Off-Road"
summary: "NVIDIA (03/12) merilis varian Alpamayo 2 Edge untuk robotika, model vision-language-action 2 miliar parameter yang memprediksi titik jalan dari kamera dan instruksi bahasa alami untuk navigasi di dalam maupun luar ruangan. Perusahaan juga membagikan resep fine-tuning untuk robot humanoid dan mixture-of-experts untuk kendaraan off-road."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T15:00:00.000Z
draft: false
sourceTitle: "Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo"
categories: ["Rilis Model"]
---

NVIDIA (03/12) memperkenalkan perluasan model Alpamayo 2 Edge ke luar kendaraan penumpang, mencakup robot humanoid, kendaraan industri, autonomous mobile robot (AMR), dan robot berkaki empat. Varian baru bernama Alpamayo 2 Edge for robotics adalah model vision-language-action (VLA) dengan 2 miliar parameter yang memprediksi titik jalan (waypoint) dari hasil kamera dan instruksi bahasa alami, lalu menyerahkannya ke motion controller yang kompatibel. Model ini dibangun di atas arsitektur Alpamayo 2 Edge untuk kendaraan penumpang dan dilatih dengan data navigasi sintetis maupun dunia nyata, sehingga dapat bekerja di rumah, kantor, taman, hingga jalanan.

Dalam rilis di blog NVIDIA Developer, perusahaan menjelaskan bahwa mengadaptasi model ke bentuk robot baru memerlukan penyesuaian terhadap sudut pandang kamera, batasan gerak, jenis tugas, dan lingkungan operasi. Untuk itu, NVIDIA merilis dua resep pelatihan: supervised fine-tuning (SFT) untuk varian robotika, dan mixture-of-experts (MoE) untuk varian kendaraan. Resep SFT memungkinkan model belajar dari demonstrasi tugas tertentu, sementara resep MoE menggabungkan beberapa ahli pengemudi melalui router terlatih agar performa tetap seimbang di berbagai domain.

Untuk robot humanoid, NVIDIA menunjukkan alur kerja menggunakan demonstrasi Unitree G1 di lingkungan simulasi Matterport3D. Setelah fine-tuning, tingkat penyelesaian tujuan dalam evaluasi closed-loop meningkat dibanding model dasar. Pada pengujian benchmark room-to-room, room-across-room, dan object-goal navigation, Alpamayo 2 Edge for robotics meraih tingkat keberhasilan tertinggi di antara model yang dibandingkan, meski ukurannya paling kecil. Model ini mendukung hingga empat kamera (depan, belakang, kiri, kanan) dan dapat berjalan secara real-time di NVIDIA Jetson Thor.

Untuk kendaraan off-road, NVIDIA menguji Alpamayo 2 Edge di lingkungan tambang simulasi menggunakan NVIDIA Isaac Sim. Checkpoint dasar sudah mampu bernavigasi tanpa pelatihan tambahan (zero-shot), dan akurasi lintasannya membaik setelah fine-tuning pada 60 skenario. Resep MoE yang menggabungkan ahli off-road hasil fine-tuning pada dataset TartanDrive dengan checkpoint pengemudi dasar menurunkan metrik off-road minADE sebesar 13,0% sambil memulihkan 5,6% akurasi on-road.

Secara umum, vision-language-action model adalah jenis model AI yang menggabungkan pemahaman gambar dan bahasa untuk menghasilkan perintah kendali, sehingga robot dapat "melihat" lingkungannya dan merespons instruksi seperti "pergi ke dapur" atau "lewati tumpukan batu". Waypoint prediction berarti model tidak mengendalikan motor secara langsung, melainkan menentukan titik-titik tujuan di peta yang kemudian dijalankan oleh pengendali gerak. Pendekatan mixture-of-experts memungkinkan satu model besar berisi beberapa sub-model spesialis yang dipilih secara otomatis sesuai konteks, sehingga sistem tidak perlu dilatih ulang dari nol saat menghadapi medan baru.
