---
title: "NVIDIA Pamerkan Deretan Model Terbuka untuk Riset di NeurIPS 2025"
summary: "NVIDIA (07/12) merilis dan memamerkan sejumlah model terbuka di NeurIPS 2025, termasuk Nemotron-Labs-Sigma untuk generasi teks cepat dan Nemotron-Cascade peraih penghargaan, guna mendukung riset di bidang agen, AI fisik, dan simulasi."
company: "NVIDIA"
source: "https://blogs.nvidia.com/blog/neurips-open-models-research/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T22:09:17.000Z
draft: false
sourceTitle: "NVIDIA Open Models Invite Researchers to Break Ground Across Fields"
categories: ["Rilis Model"]
---

NVIDIA (07/12) memanfaatkan konferensi machine learning NeurIPS 2025 di Sydney untuk memamerkan deretan model terbuka yang bisa diadaptasi peneliti sesuai kebutuhan bidangnya. Rilis ini mencakup model bahasa untuk agen, model untuk robot dan kendaraan otonom, hingga alat simulasi atmosfer, dengan sebagian besar tersedia bebas di Hugging Face.

Sorotan utama datang dari Nemotron-Cascade, keluarga model penalaran terbuka yang memenangkan penghargaan best paper di NeurIPS. Cara melatihnya berbeda dari pendekatan lazim: alih-alih mencampur semua domain sekaligus, model dilatih satu domain pada satu waktu dengan metode berjenjang. Hasilnya, kemampuan dari tahap awal jarang hilang dan bahkan bisa meningkat. Versi 14 miliar parameternya diklaim mengungguli model gurunya, DeepSeek-R1-0528, pada benchmark coding dan meraih performa setara medali perak di International Olympiad in Informatics 2025.

NVIDIA juga memperkenalkan Nemotron-Labs-Sigma, model 8 miliar parameter pertama dari keluarga Nemotron yang dirilis terbuka. Cara kerjanya berbeda dari model bahasa pada umumnya. Jika model bahasa biasa menulis satu kata pada satu waktu dan setiap kata harus menunggu kata sebelumnya, Sigma menulis satu blok teks sekaligus, dimulai dari derau dan dipertajam menjadi teks, mirip cara generator gambar membentuk gambar. Pendekatan ini membuatnya menulis lebih dari 16 token atau potongan kata per langkah pada penalaran matematika dan coding. Bagi asisten agen yang menjalankan loop berpikir panjang, coding, dan pemanggilan alat, setiap detik sangat berarti. Generasi yang lebih cepat berarti setiap langkah lebih singkat, agen bisa menyelesaikan tugas lebih cepat, menjajal lebih banyak solusi, dan melayani lebih banyak pengguna pada perangkat keras yang sama. Dalam dua minggu sejak rilis, keluarga model ini sudah diunduh lebih dari 40.000 kali.

Di sisi pengujian agen, NVIDIA menggelar workshop tentang NeMo User Sim, kerangka sumber terbuka yang dibangun di atas koleksi Nemotron-Personas. Alat ini menguji agen dengan pengguna simulasi untuk menemukan kesalahan sebelum agen dipakai pengguna sungguhan.

Untuk AI fisik, NVIDIA menyoroti tantangan langkanya data pelatihan dunia nyata. Platform Cosmos, kumpulan model fondasi dunia terbuka, digunakan peneliti untuk menghasilkan data sintetis dalam skala besar. Di atas Cosmos, tersedia PhyProbe yang menilai apakah video hasil generasi mengikuti hukum fisika, WorldTrace yang membantu model video dunia mengingat tampilan suatu tempat saat kamera kembali, serta benchmark Physical AI Smart Spaces untuk pelacakan objek 3D di gudang dan rumah sakit. NVIDIA juga memamerkan Alpamayo 2 Edge untuk navigasi robot industri dan humanoid, GR00T 2 untuk manipulasi humanoid, serta Halos SAFE untuk evaluasi keselamatan kendaraan otonom. Untuk sains, peneliti mempresentasikan STRATA, model terbuka untuk simulasi atmosfer dengan efisiensi energi yang lebih baik.

Secara umum, model terbuka adalah model yang bobot dan kode pelatihannya tersedia untuk umum, sehingga peneliti bisa menjalankan, mengaudit, dan menyesuaikannya tanpa bergantung pada penyedia tertentu. Istilah token merujuk pada potongan kata yang dipakai model bahasa sebagai unit dasar saat membaca dan menulis teks. Konferensi NeurIPS sendiri merupakan salah satu forum machine learning terbesar di dunia, tempat peneliti mempresentasikan makalah dan alat terbaru setiap tahun.
