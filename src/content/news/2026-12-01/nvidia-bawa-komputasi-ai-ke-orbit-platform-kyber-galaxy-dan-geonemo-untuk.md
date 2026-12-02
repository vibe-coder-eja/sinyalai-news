---
title: "NVIDIA Bawa Komputasi AI ke Orbit: Platform Kyber Galaxy dan GeoNeMo untuk Satelit"
summary: "NVIDIA memperkenalkan Space Computing Platform yang mencakup Kyber Galaxy, sistem komputasi orbital berbasis GPU Vera Rubin NVL72, dan GeoNeMo, perangkat lunak sumber terbuka untuk agen AI geospasial. Planet Labs menjadi mitra awal yang mengadopsi GeoNeMo untuk mempercepat analisis citra satelit."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/nvidia-space-computing-platform-expands-computing-in-orbit-and-accelerates-geospatial-agents/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T19:40:00.000Z
draft: false
sourceTitle: "NVIDIA Space Computing Platform Expands Computing in Orbit and Accelerates Geospatial Agents"
categories: ["Fitur & Skills"]
---

NVIDIA memperkenalkan platform komputasi luar angkasa yang dirancang untuk membawa kapasitas AI dari pusat data di Bumi ke orbit, lewat dua komponen utama: Kyber Galaxy sebagai perangkat keras dan GeoNeMo sebagai perangkat lunak. Berdasarkan rilis resmi NVIDIA (01/12), platform ini ditujukan untuk membantu satelit mengubah data mentah dari sensor menjadi informasi yang siap dipakai, mulai dari pemantauan lingkungan hingga respons bencana.

Kyber Galaxy adalah sistem komputasi yang mengemas arsitektur Vera Rubin NVL72, sebuah rak berisi 72 GPU Rubin dan 36 CPU Vera yang saling terhubung tanpa kabel melalui NVLink, ke dalam bentuk yang lebih ringkas dan tahan terhadap kondisi luar angkasa. Menurut NVIDIA, sistem ini memiliki sekitar sepertiga massa dan volume dibanding versi daratnya, mengandalkan tenaga surya dan pendinginan radiasi, serta mampu menghasilkan hingga 3,6 exaflops performa inferensi NVFP4 per satelit. Angka itu diklaim sekitar 900 kali lipat dibanding satu GPU NVIDIA H100. NVIDIA menyediakan bagian komputasinya, sementara mitra dirgantara akan mengintegrasikan sistem ini ke dalam bus satelit mereka beserta catu daya, komunikasi, dan operasi misi.

Komponen kedua, GeoNeMo, adalah perangkat lunak sumber terbuka yang berfungsi sebagai pelatih bagi agen AI agar mampu memahami data geospasial. Perangkat ini memanfaatkan pustaka akselerasi seperti cuGeo dan cuRF untuk pemrosesan data, serta cuVS untuk kurasi pengetahuan yang dirancang khusus untuk agen. Hasilnya, data dari satelit, baik citra visual, radar, maupun sensor lain, bisa diolah menjadi peta tiga dimensi yang siap dipakai di Omniverse NuRec, kemudian diuji pada robot simulasi di Isaac Sim dan Isaac Lab sebelum diterapkan di lapangan.

Planet Labs, operator konstelasi satelit pengamatan Bumi terbesar saat ini, menjadi mitra awal yang mengadopsi GeoNeMo. Perusahaan ini menggunakan Jetson AGX Orin di satelit Pelican untuk praproses citra dan pembuatan embedding, yaitu representasi numerik dari gambar yang membantu model AI memahaminya, dan berencana memakai Jetson Thor untuk satelit generasi berikutnya, Owl. Tujuannya agar pengguna Planet AI dapat bertanya soal perubahan yang terjadi di permukaan Bumi dan mendapat jawaban lebih cepat.

Secara umum, inferensi agen adalah proses di mana model AI tidak hanya menjawab pertanyaan, tetapi juga mengambil keputusan dan menjalankan langkah-langkah secara mandiri untuk menyelesaikan tugas. Dalam konteks ini, memindahkan sebagian proses inferensi ke orbit berarti satelit tidak perlu mengirim seluruh data mentah ke Bumi, melainkan cukup mengirim hasil yang sudah diolah, sehingga menghemat bandwidth dan mempercepat respons. NVIDIA juga merilis tutorial GeoNeMo agar pengembang dapat mencoba alur kerja AI geospasial secara langsung, sementara pustaka GeoNeMo, cuGeo, dan cuRF tersedia di GitHub untuk diunduh dan dimodifikasi.
