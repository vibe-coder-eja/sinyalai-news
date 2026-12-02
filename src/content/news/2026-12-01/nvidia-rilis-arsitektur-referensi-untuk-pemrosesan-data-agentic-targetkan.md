---
title: "NVIDIA Rilis Arsitektur Referensi untuk Pemrosesan Data Agentic, Targetkan Bottleneck Penyimpanan ke GPU"
summary: "NVIDIA memperkenalkan Reference Architecture for Data Processing berbasis Vera RTX PRO Servers dan Vera CPU, yang memindahkan lalu lintas penyimpanan ke jaringan scale-out agar GPU tidak lagi menunggu data."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/scaling-data-processing-for-agentic-workloads-with-nvidia-reference-architecture/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T19:00:00.000Z
draft: false
sourceTitle: "Scaling Data Processing for Agentic Workloads with NVIDIA Reference Architecture"
categories: ["Fitur & Skills","Penerapan Industri"]
---

Berdasarkan tulisan di blog NVIDIA Developer (01/12), perusahaan memperkenalkan NVIDIA Reference Architecture for Data Processing, sebuah rancangan referensi yang diklaim mengoptimalkan seluruh jalur data untuk beban kerja agentic—yakni sistem AI agen yang perlu membaca data perusahaan dan bertindak berdasarkan data itu. Arsitektur ini dibangun di atas NVIDIA Vera RTX PRO Servers dan sistem NVIDIA Vera CPU, dengan dukungan luas dari mitra ekosistem penyimpanan dan perangkat lunak.

Latar belakangnya, menurut NVIDIA, adalah bahwa infrastruktur data perusahaan konvensional kini kewalahan. Agen AI membutuhkan akses cepat ke data yang tersebar di berbagai aplikasi, basis data, dan data lakehouse, sementara arsitektur lama—yang mengandalkan CPU x86 serba guna dan penyimpanan Fibre Channel—tidak dirancang untuk volume dan konkurensi setinggi ini. GPU memang mempercepat komputasi, tetapi kalau jalur data dari penyimpanan ke GPU tidak ikut dipercepat, kinerja keseluruhan tidak naik.

Di sinilah letak bottleneck yang coba dipecahkan. Dalam susunan umum, GPU terhubung ke penyimpanan lewat jaringan scale-in (north-south) menggunakan BlueField-4 DPU, yang hanya menyediakan sekitar 12,5 GB/s per GPU. NVIDIA menyebut, untuk beban kerja analitik yang intensif pemindaian—misalnya membaca data terkompresi berformat Parquet—diperlukan sedikitnya 35 GB/s per GPU dari penyimpanan. Artinya, GPU sering menunggu data.

Rancangan referensi NVIDIA memindahkan lalu lintas penyimpanan dan komputasi ke jaringan scale-out (east-west), di mana kartu jaringan ConnectX SuperNIC dapat menyediakan hingga 50 GB/s per GPU melalui NVIDIA Spectrum-X Ethernet. Penyimpanan dirancang bersama mitra untuk menggunakan RDMA dan NVIDIA GPUDirect Storage, yang memungkinkan data bergerak langsung dari penyimpanan jarak jauh ke memori GPU tanpa membebani CPU. NVIDIA menyediakan dua konfigurasi: Vera RTX PRO RA dengan dua CPU Vera dan hingga delapan GPU RTX PRO 6000 Blackwell Server Edition untuk kinerja maksimum, serta Vera CPU RA untuk analitik yang menuntut performa per-core dan bandwidth memori tinggi. Pustaka sumber terbuka CUDA-X seperti cuDF dan cuVS mempercepat pemrosesan SQL, data terstruktur, pembangunan indeks vektor, dan pencarian kemiripan melalui integrasi dengan Apache Spark, Ray, Polars, Presto, DuckDB, Starburst, pandas, OpenSearch, Elasticsearch, Milvus, dan Faiss.

Secara umum, arsitektur referensi semacam ini berfungsi sebagai cetak biru yang bisa diadopsi atau diuji oleh integrator dan pelanggan untuk merancang susunan sesuai kebutuhan mereka—bukan produk jadi yang langsung dipasang. NVIDIA juga mengajak pembaca membandingkan platform mereka pada arsitektur ini untuk menentukan ukuran konfigurasi yang tepat, serta menyaksikan sesi spotlight di NVIDIA GTC Washington, D.C. untuk penjelasan lebih lanjut.
