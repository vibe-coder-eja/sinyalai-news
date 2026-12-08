---
title: "Hugging Face Siapkan Rotasi Kunci SSH dengan Perlindungan Pasca-Kuantum pada 9 Desember"
summary: "Hugging Face (08/12) mengumumkan rotasi kunci SSH untuk hf.co, ssh.hf.space, dan ssh.hf.jobs pada 9 Desember 2026, termasuk kunci baru yang tahan terhadap serangan komputer kuantum. Pengguna yang mengakses Hub lewat SSH perlu memperbarui daftar known_hosts agar koneksi tidak terganggu."
company: "Hugging Face"
source: "https://huggingface.co/blog/ssh-post-quantum"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T00:00:00.000Z
draft: false
sourceTitle: "Post-quantum SSH on the Hub"
categories: ["Standar Umum"]
---

Hugging Face (08/12) mengumumkan rencana rotasi kunci SSH untuk tiga layanan utamanya: hf.co untuk akses Git, ssh.hf.space untuk Spaces, dan ssh.hf.jobs untuk Jobs. Rotasi akan dilakukan pada 9 Desember 2026 pukul 09.00 UTC, dan untuk pertama kalinya Hugging Face menyertakan kunci host pasca-kuantum dalam paket kunci baru tersebut. Pengguna yang terbiasa mengakses Hub lewat HTTPS atau lewat token API tidak terdampak oleh perubahan ini.

Bagi pengguna yang selama ini menarik atau mendorong repositori lewat SSH, atau yang menjalankan Spaces dan Jobs lewat SSH, koneksi berikutnya setelah rotasi akan berhenti dengan pesan "WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!" Cara mengatasinya cukup dengan menghapus entri lama di berkas known_hosts dan menambahkan entri baru yang disediakan Hugging Face, lalu menyambungkan kembali dengan StrictHostKeyChecking=yes. Petunjuk lengkap, termasuk sidik jari SHA256 untuk masing-masing kunci, sudah dimuat di halaman pengumuman.

Hugging Face juga menonaktifkan dukungan terhadap tanda tangan RSA berbasis SHA-1 (ssh-rsa). Kunci RSA dengan ukuran berapa pun tetap bisa dipakai, karena OpenSSH sejak versi 7.2 (2016) sudah menandatangani RSA dengan SHA-2. Pengguna dengan klien lama atau pustaka yang masih memaksa SHA-1 perlu memperbarui perangkat lunak atau mengganti kuncinya. Kunci DSA (ssh-dss) tidak lagi diterima, sementara Ed25519, ECDSA, dan RSA tetap bekerja seperti biasa.

Untuk pertukaran kunci, server Hugging Face kini menawarkan algoritme hybrid pasca-kuantum mlkem768x25519-sha256, yang sudah aktif sejak 3 Desember 2026. Sejak 7 Desember 2026, pengguna juga sudah bisa menambahkan kunci SSH jenis ssh-mldsa44-ed25519 di pengaturan akun, sehingga koneksi dari sisi klien pun terlindungi oleh kriptografi pasca-kuantum.

Secara umum, komputer kuantum berskala besar di masa depan dikhawatirkan mampu memecahkan algoritme kriptografi yang banyak dipakai saat ini, seperti RSA dan Diffie-Hellman. Kunci pasca-kuantum dirancang agar tahan terhadap serangan jenis itu, dan kini mulai diadopsi oleh layanan besar sebagai persiapan jangka panjang. Hugging Face menyarankan siapa pun yang menggunakan SSH di CI, image Docker, atau skrip deploy untuk menambahkan entri known_hosts baru sebelum rotasi, lalu menghapus entri lama setelahnya, agar pipeline otomatis tidak terputus saat pergantian berlangsung.
