---
title: "Perplexity Computer dan NVIDIA: Agen AI yang Bisa Jalan di Cloud maupun di Perangkat Lokal"
summary: "Perplexity memperluas agen AI dari cloud ke perangkat lokal lewat Perplexity Computer, ditenagai chip dan model terbuka NVIDIA. Di internal NVIDIA sendiri, platform ini dipakai untuk riset, kepatuhan, hingga otomasi operasional."
company: "NVIDIA"
source: "https://blogs.nvidia.com/blog/perplexity-computer-accelerated-computing-productivity/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T16:12:03.000Z
draft: false
sourceTitle: "Perplexity Computer Runs on NVIDIA Accelerated Computing, Speeding Productivity at NVIDIA"
categories: ["Rilis Model","Riset & Kebijakan"]
---

Berdasarkan rilis resmi NVIDIA (08/12), Perplexity mengumumkan perluasan platform agen AI-nya, Perplexity Computer, agar bisa berjalan tidak hanya di cloud tetapi juga langsung di perangkat pengguna. Agen-agen ini ditenagai oleh chip akselerasi NVIDIA dan model terbuka NVIDIA Nemotron, sehingga pekerjaan yang melibatkan banyak langkah bisa ditangani secara otomatis di mana pun data berada.

Di lingkungan internal NVIDIA sendiri, Perplexity Computer sudah dipakai oleh berbagai tim setelah peluncuran globalnya. Dalam empat hari pertama, ribuan karyawan mendaftar lewat acara hybrid yang memamerkan alur kerja dan demo langsung. Tim lapangan, perencanaan bisnis GeForce, rekayasa kendaraan otonom, hingga IT menggunakan platform ini untuk menyambungkan pengetahuan internal dengan riset luar, lalu mengubah riset dan pelaporan bertingkat menjadi alur otomatis.

Secara umum, agen AI adalah program yang bisa menjalankan beberapa langkah pekerjaan secara mandiri, misalnya mencari informasi, membandingkan data, lalu menyusun laporan. Perplexity Computer membagi pekerjaan itu ke beberapa lapisan: satu lapisan menghasilkan jawaban, lapisan lain memilih apakah tugas dijalankan di cloud atau di perangkat lokal, dan lapisan ketiga mengatur apa saja yang boleh diakses agen. Pendekatan ini penting bagi perusahaan yang menangani data sensitif, karena sebagian proses bisa tetap berjalan di dalam jaringan internal tanpa harus mengirim data ke luar.

Dari sisi infrastruktur, mesin pencari dan API Perplexity dijalankan pada GPU NVIDIA di pusat data, dengan optimasi dari NVIDIA Dynamo, FlashInfer, dan kernel khusus CuTeDSL untuk menjaga kecepatan serta biaya. Untuk beban kerja yang perlu tetap di lokasi, Perplexity Portable Computer berjalan di DGX Spark, RTX Spark, dan PC berbasis RTX, dengan inferensi berbiaya marginal nol dan data yang tidak pernah meninggalkan perangkat. Pengguna tetap bisa mengalihkan tugas ke cloud ketika riset yang lebih luas dibutuhkan.

Model terbuka NVIDIA Nemotron menjadi pengendali utama di balik layar. Nemotron 3.5 Super VL dan Nemotron 3 Ultra dipakai untuk orkestrasi multi-model di Perplexity Search, sementara Nemotron 3.5 Bolt menjalankan agen lokal di DGX Spark, didukung Nemotron 3.5 ASR untuk perintah suara. Perplexity juga menjadi anggota Nemotron Coalition dan kontributor untuk keluarga model NVIDIA Nemotron 4 yang diumumkan di GTC Washington, D.C.

Soal keamanan, Perplexity mengadopsi OpenShell, runtime aman yang membatasi akses agen ke sistem berkas dan jaringan, sehingga interaksi dengan sistem perusahaan tetap terisolasi, bisa diaudit, dan memenuhi aturan kepatuhan. Dalam uji coba internal yang melibatkan lebih dari dua juta sesi dengan rata-rata 15 tindakan agen per sesi, tim NVIDIA melaporkan hasil yang cukup konkret: laporan strategis mingguan yang biasanya memakan waktu lebih dari satu jam kini selesai dalam hitungan menit, dan akurasi pencocokan daftar produk ritel naik dari 95% menjadi 99%. Contoh pemakaian lain termasuk pemeriksaan kepatuhan cookie otomatis, draf tinjauan tahunan, pengisian laporan biaya secara offline, hingga pembuatan video dan presentasi all-hands dari materi yang sudah ada.

Secara umum, istilah GPU merujuk pada chip grafis yang kini banyak dipakai untuk menjalankan komputasi AI karena kemampuannya memproses banyak operasi secara paralel. Istilah inferensi berarti proses menjalankan model AI yang sudah dilatih untuk menjawab pertanyaan atau menghasilkan teks. Dengan memadukan model terbuka, chip akselerasi, dan runtime aman, kolaborasi NVIDIA dan Perplexity menggambarkan arah baru adopsi agen AI di perusahaan: sebagian besar pekerjaan terjadi di cloud untuk kecepatan, sementara data sensitif tetap bisa diproses di perangkat lokal tanpa harus bolak-balik ke server.
