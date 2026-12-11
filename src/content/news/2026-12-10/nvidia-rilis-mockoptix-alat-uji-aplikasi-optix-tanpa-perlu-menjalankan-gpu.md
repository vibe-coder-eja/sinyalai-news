---
title: "NVIDIA Rilis MockOptix: Alat Uji Aplikasi OptiX Tanpa Perlu Menjalankan GPU"
summary: "NVIDIA (10/12) memperkenalkan MockOptix, kerangka uji berbasis Google Mock yang memungkinkan developer menguji interaksi API OptiX tanpa eksekusi di GPU. Alat ini dirancang untuk mendampingi alur kerja berbasis agen AI dalam refaktor kode dan pengembangan fitur baru."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/develop-nvidia-optix-applications-faster-with-mockoptix/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T17:00:00.000Z
draft: false
sourceTitle: "Develop NVIDIA OptiX Applications Faster with MockOptix"
categories: ["Fitur & Skills"]
---

NVIDIA (10/12) memperkenalkan MockOptix, komponen baru dalam NVIDIA OptiX Toolkit yang membantu developer menguji aplikasi OptiX tanpa harus menjalankan kode di GPU. MockOptix adalah kerangka pengujian berbasis Google Mock yang mencegat panggilan ke OptiX API, sehingga perilaku kode bisa diamati dan diverifikasi lewat unit test biasa di komputer tanpa GPU.

Bagi tim yang mengandalkan agen AI untuk menulis atau merapikan kode, MockOptix menjawab satu masalah yang sering muncul: perubahan pada panggilan API atau isi struktur data OptiX bisa tersembunyi sampai kode benar-benar dijalankan di GPU. Dengan unit test yang menangkap interaksi OptiX sejak awal, kesalahan sederhana bisa ditemukan lebih cepat, sebelum masuk ke tahap integrasi yang lebih berat.

MockOptix bekerja dengan cara memanfaatkan cara OptiX API dimuat. OptiX API diambil secara dinamis dari pustaka bersama ke dalam tabel penunjuk fungsi, dan header optix_stubs.h menyediakan fungsi global yang mendelegasikan panggilan ke tabel tersebut. Lapisan indireksi ini memungkinkan MockOptix menyisipkan metode mock ke tabel fungsi, sehingga kode produksi tetap memanggil API seperti biasa, sementara unit test mengamati dan mengendalikan setiap panggilan tanpa benar-benar mengeksekusi operasi OptiX di GPU. Nama metode di mock menghilangkan awalan "optix" yang berulang, misalnya optixModuleCreate menjadi MockOptix::moduleCreate.

NVIDIA merancang MockOptix untuk tiga alur kerja utama. Pertama, characterization test: developer meminta agen AI menulis uji yang merekam interaksi OptiX yang ada, lalu agen boleh merapikan struktur kelas, memecah fungsi, atau menyederhanakan alur kontrol. Jika interaksi OptiX berubah tanpa sengaja, uji akan gagal dan memberi tahu agen bahwa perilakunya bergeser. Kedua, test-driven development (TDD) dengan siklus red/green/refactor: developer menulis ekspektasi ketat terhadap panggilan OptiX yang diinginkan, menjalankan kode sampai lulus, lalu memperbaiki desain sambil ekspektasi menjaga interaksi API tetap sesuai niat. Ketiga, error injection: MockOptix bisa menyuntikkan kegagalan pada setiap panggilan OptiX untuk menguji jalur penanganan error yang jarang disentuh di kode produksi.

Secara umum, OptiX adalah API NVIDIA untuk ray tracing di GPU, umum dipakai di rendering grafis, visualisasi, dan simulasi. Karena kode OptiX biasanya hanya bisa diuji saat berjalan di GPU, MockOptix memindahkan sebagian verifikasi ke tahap unit test yang lebih ringan. NVIDIA juga menyediakan pembanding dan matcher bernama di header OptiXToolkit/Testing/Matchers.h dan OptiXToolkit/Testing/OptixCompare.h agar struktur OptiX yang rumit bisa dibandingkan dengan cara yang lebih terbaca, tanpa harus menelusuri pointer atau menyalin memori perangkat secara manual.

MockOptix tersedia sebagai bagian dari OptiX Toolkit di GitHub. NVIDIA juga merujuk contoh uji di DemandPbrtScene sebagai rujukan pola characterization test dan penggunaan matcher.
