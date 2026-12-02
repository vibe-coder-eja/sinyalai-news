---
title: "NVIDIA dan AWS Hadirkan Platform Vera Rubin di Amazon EC2 untuk Dukung AI Agen dan Robotik"
summary: "NVIDIA (01/12) mengumumkan ketersediaan umum Amazon EC2 P7 UltraServers dan instans berbasis platform Vera Rubin lewat kerja sama dengan AWS, mencakup GPU Rubin, CPU Vera, serta integrasi perangkat lunak untuk pelatihan model, inferensi, agen, dan robotik."
company: "NVIDIA"
source: "https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T18:00:22.000Z
draft: false
sourceTitle: "NVIDIA and AWS Bring Vera Rubin to General Availability on Amazon EC2, Advancing Agentic and Physical AI"
categories: ["Fitur & Skills","Penerapan Industri"]
---

Berdasarkan rilis resmi NVIDIA (01/12), Amazon EC2 P7 UltraServers dan instans P7-Rubin yang ditenagai platform Vera Rubin—termasuk sistem Vera Rubin NVL72—sekarang tersedia secara umum di layanan AWS. Pelanggan AWS kini bisa mengakses infrastruktur terbaru NVIDIA untuk melatih model, menjalankan inferensi, serta membangun aplikasi AI agen dan robotik tanpa meninggalkan layanan serta alat operasional AWS yang sudah mereka pakai sehari-hari.

Pengumuman ini disampaikan di acara AWS re:Invent dan memperluas kolaborasi strategis yang sudah disepakati kedua perusahaan awal tahun ini, termasuk rencana penambahan sekitar 2 juta GPU NVIDIA di infrastruktur AWS pada 2027–2028. Kerja sama tersebut kini merambah ke integrasi perangkat lunak untuk inferensi, pemrosesan data, agen perusahaan, dan pengembangan robotik. AWS sendiri menyatakan menawarkan variasi instans berbasis GPU paling luas di antara penyedia layanan cloud.

Amazon EC2 P7-VeraRubin UltraServers menawarkan sekitar 2,3 kali lipat kapasitas komputasi GPU dibanding generasi sebelumnya, P6e-GB300 UltraServers. Konfigurasi ini dirancang untuk menyajikan model mixture-of-experts dengan parameter triliunan, penalaran dengan konteks panjang, serta penyempurnaan model besar. Dalam skala EC2 UltraCluster, sistem ini juga dapat dipakai untuk melatih dan menyajikan model frontier terbesar. Sementara itu, instans P7-Rubin memberikan sekitar 2,6 kali lipat komputasi GPU dibanding P6-B300, dan ditenagai GPU Rubin untuk pelatihan skala menengah hingga besar, inferensi multimodal, serta tahap pasca-pelatihan berbasis reinforcement learning.

Salah satu pelanggan awal, Datadog, menggunakan Vera Rubin untuk melatih dan menyajikan model internalnya, termasuk Toto untuk deteksi anomali pada data deret waktu dan Scout sebagai model SRE di balik Bits AI. NVIDIA juga menyebut bahwa AWS dan NVIDIA tengah menyiapkan infrastruktur berbasis CPU Vera di AWS. CPU berperan penting pada sistem agen—menjalankan sandbox, agen, perkakas, kode, serta memproses konteks—dan Vera dirancang mempercepat tahap-tahap yang banyak memakai CPU tersebut.

Di sisi perangkat lunak, Amazon SageMaker HyperPod Inference bulan lalu menambahkan dukungan untuk NVIDIA Dynamo, yang menggabungkan kemampuan inferensi terdistribusi Dynamo dengan manajemen infrastruktur HyperPod. Pelanggan dapat menyajikan model di banyak server, mengatur langkah baca-permintaan dan tulis-jawaban secara terpisah, serta mengarahkan permintaan agar pekerjaan yang sudah selesai bisa dipakai ulang. NVIDIA juga menyediakan model terbuka Nemotron 3.5 Super VL melalui Amazon SageMaker JumpStart untuk pemahaman gambar, video, dan dokumen. Di sisi lain, AWS memperkenalkan Amazon Ergo, model terbuka frontier untuk pekerjaan rekayasa perangkat lunak dan agen, dengan benchmark awal dari NVIDIA yang menunjukkan peningkatan performa sekitar 10 kali lipat pada Vera Rubin dibanding GB300. Terakhir, AWS menambahkan dukungan GPU untuk Event Functions di Lambda Managed Instances, sehingga developer bisa menjalankan inferensi, pemrosesan media, rendering 3D, dan simulasi ilmiah pada instans EC2 seri-G tertentu.

Secara umum, GPU adalah komponen khusus yang menangani komputasi paralel masif—misalnya pelatihan dan menjalankan model AI—sementara CPU lebih cocok untuk tugas-tugas serba guna seperti orkestrasi dan pemrosesan konteks pada agen. Platform Vera Rubin menggabungkan keduanya dalam satu desain, sehingga alur kerja AI dari pelatihan hingga penerapan agen dan robotik bisa berjalan pada tumpukan yang sama. Untuk pengembangan robotik, kombinasi instans GPU Rubin dan perangkat lunak seperti simulasi serta kerangka kerja orkestrasi membantu tim memindahkan robot dari lingkungan virtual ke dunia nyata dengan lebih mulus.
