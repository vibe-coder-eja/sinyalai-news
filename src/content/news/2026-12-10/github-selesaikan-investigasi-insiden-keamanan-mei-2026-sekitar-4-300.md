---
title: "GitHub Selesaikan Investigasi Insiden Keamanan Mei 2026: Sekitar 4.300 Repositori Internal Tergeser"
summary: "GitHub (10/12) mengumumkan hasil akhir investigasi insiden keamanan Mei 2026 yang bermula dari ekstensi VS Code berbahaya. Sekitar 4.300 repositori internal perusahaan disalin penyerang, namun tidak ada data pelanggan yang diakses. Sebagian kecil informasi administratif pelanggan ditemukan di repositori internal dan telah diberitahukan kepada pihak terdampak."
company: "GitHub"
source: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T22:01:44.000Z
draft: false
sourceTitle: "Update on the May 2026 GitHub security incident"
categories: ["Riset & Kebijakan"]
---

GitHub (10/12) mengumumkan hasil akhir investigasi insiden keamanan yang terjadi pada Mei 2026. Perusahaan menegaskan tidak ada data di dalam repositori, organisasi, maupun akun perusahaan pelanggan yang berhasil diakses penyerang. Investigasi independen terhadap repositori internal yang terdampak telah rampung, dan pelanggan yang terdampak telah dihubungi langsung oleh tim keamanan GitHub.

Kasus ini bermula pada 18 Mei 2026 ketika seorang karyawan GitHub memasang ekstensi Visual Studio Code bernama Nx Console. Ekstensi tersebut secara otomatis memperbarui diri ke versi berbahaya v18.95.0 yang dirancang untuk mencuri kredensial dari perangkat developer. Sekitar pukul 15.21 UTC, token OAuth GitHub CLI milik karyawan tersebut dikirim ke infrastruktur milik penyerang. Hanya dalam hitungan menit, token itu dipakai untuk mendorong workflow GitHub Actions ke repositori internal, lalu menjalankan workflow tersebut untuk membocorkan rahasia (secrets) yang tersimpan di repositori. Untuk menutup jejak, penyerang menghapus log workflow yang baru saja dijalankan.

Selama beberapa jam berikutnya, penyerang mengulangi teknik yang sama menggunakan token awal serta kredensial bot yang berhasil dikumpulkan dari workflow pertama, dengan total menyentuh 11 repositori internal. Antara pukul 16.48 dan 17.47 UTC, sekitar 3.566 repositori internal privat diunduh sebagai arsip, ditambah beberapa repositori lain yang di-clone menggunakan kredensial bot yang sudah dikuasai. Angka totalnya, menurut tinjauan forensik terbaru, mencapai sekitar 4.300 repositori internal privat. Pada 19 dan 20 Mei, penyerang juga menggunakan beberapa kredensial lain, termasuk token akun otomasi internal dan token bot Slack, untuk mencari rahasia tambahan di API internal GitHub dan ruang kerja Slack. Aktivitas itu terdeteksi lewat canary token, yaitu jebakan digital yang sengaja dipasang untuk memicu peringatan bila diakses.

GitHub menyatakan insiden ini sudah dianggap tertangani sejak 23 Mei 2026. Seluruh kredensial yang berpotensi terekspos, termasuk kunci penandatanganan paket pembaruan GitHub Enterprise Server, sudah dicabut dan dirotasi. Pada 26 Mei 2026, panduan rotasi kunci GPG untuk administrator GHES juga sudah dipublikasikan. Sebagian kecil repositori internal GitHub ternyata memuat informasi yang diberikan pelanggan, terutama data operasional dan administratif, dan dalam beberapa kasus termasuk nama serta detail kontak bisnis. Pada 10 Desember 2026, pelanggan perusahaan yang terdampak sudah menerima pemberitahuan langsung. GitHub menekankan bahwa sebagian besar pelanggan tidak perlu mengambil tindakan apa pun.

Secara umum, serangan semacam ini dikenal sebagai supply-chain attack, yaitu ketika penyerang menyusupi perangkat lunak tepercaya untuk menjangkau pengguna yang memasanginya. Karena korban di sini adalah karyawan vendor besar, dampaknya bisa merembes ke sistem internal vendor tersebut. Karena itu, rotasi kunci, pencabutan token, dan audit log menjadi langkah penting untuk membatasi kerusakan. Pengguna Nx Console disarankan memastikan versi v18.95.0 tidak pernah terpasang di perangkat mereka, dan bila pernah, mengikuti panduan dari Nx serta mengganti kredensial yang pernah ada di mesin tersebut.
