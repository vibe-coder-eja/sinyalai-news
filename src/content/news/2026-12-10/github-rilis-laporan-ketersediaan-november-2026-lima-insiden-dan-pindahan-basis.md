---
title: "GitHub Rilis Laporan Ketersediaan November 2026: Lima Insiden dan Pindahan Basis Data ke Azure"
summary: "GitHub (10/12) melaporkan lima insiden yang menurunkan performa layanan pada November 2026, termasuk gangguan Actions dan pull request. Pada 5 Desember, enam basis data inti dipindahkan ke Azure Central US, sehingga sekitar 90% permintaan kini dilayani dari wilayah tersebut."
company: "GitHub"
source: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T01:36:41.000Z
draft: false
sourceTitle: "GitHub availability report: November 2026"
categories: ["Standar Umum"]
---

GitHub (10/12) merilis laporan ketersediaan untuk November 2026 yang merinci lima insiden yang menurunkan performa layanan-layanan utamanya. Bulan tersebut diwarnai gangguan pada GitHub Actions, pull request, dan repositori, namun diakhiri dengan tonggak infrastruktur besar: pemindahan enam basis data inti ke Azure Central US pada 5 Desember.

Insiden paling signifikan terjadi pada 9 November pukul 18:12 UTC dan berlangsung selama 47 menit. Saat itu, hingga 65% workflow runs di GitHub Actions gagal dimulai, berhenti di tengah jalan, atau menampilkan status yang keliru. Layanan yang bergantung pada Actions—seperti webhooks, deployment GitHub Pages, code review Copilot, dan migrasi GitHub Enterprise Importer—juga ikut terdampak. Akar masalahnya adalah migrasi basis data Actions ke wilayah cloud baru: batas kapasitas dan rate limit di wilayah baru ternyata ditetapkan terlalu rendah, sementara layanan tidak melakukan back-off saat menerima respons rate limit, sehingga permintaan terus berdatangan dan makin banyak yang ditolak. Setelah insiden, GitHub menaikkan kapasitas di wilayah baru dan memperbarui layanan agar retries dapat mundur secara otomatis saat menemui kelas kesalahan ini.

Insiden kedua pada 10 November berlangsung 1 jam 45 menit dan membuat halaman pull request serta repositori lambat dimuat, pembaruan dan penggabungan pull request tertunda, serta Git fetch melambat. Sekitar 7% workflow event yang dipicu pull request ikut terlambat, kebanyakan antara 1,5 hingga 3,5 menit dan sebagian hingga 10 menit. Tiga insiden lainnya juga dilaporkan dalam rilis tersebut, dengan rincian penyebab dan langkah perbaikan masing-masing.

Di sisi infrastruktur, pemindahan 5 Desember menjadi sorotan. GitHub memindahkan enam basis data yang saling terkait erat—mencakup repositori, issues, pull request, dan sign-in—sekaligus ke Azure Central US pada akhir pekan dengan lalu lintas rendah. Hasilnya, 46 dari 51 primary database MySQL produksi kini berjalan di Azure, naik dari 32 di awal November. Sebelum pemindahan, Central US melayani puncak 78,6% permintaan ke aplikasi inti GitHub; setelah pemindahan, angkanya naik ke sekitar 90%. Untuk mengimbangi pertumbuhan, GitHub memperluas sembilan cluster Kubernetes di Central US dari 880 menjadi 1.030 node dan hampir menggandakan kapasitas load balancer.

GitHub juga mulai mengaktifkan wilayah Azure kedua, East US 3, pada 1 Desember. Wilayah ini masih kecil—sekitar 1% lalu lintas github.com dan hanya untuk permintaan baca—dengan target sekitar 30% lalu lintas baca pada akhir tahun. Sebagai lapisan pertahanan tambahan, fitur priority-based load shedding kini diterapkan di setiap situs komputasi: dalam uji terbatas pada repositori internal, permintaan prioritas rendah ditolak sementara Git clone dan halaman issues serta pull request tetap tersedia. Satu pemindahan basis data juga dijalankan sebagai latihan pemulihan bencana dan pulih dalam 4 menit 40 detik tanpa kehilangan data, jauh di bawah target satu jam.

Secara umum, migrasi ke Azure dilakukan untuk mendapatkan kapasitas yang lebih besar dan dapat diskalakan secara independen, namun setiap perpindahan wilayah cloud membawa batas-batas baru yang harus ditemukan dan dihilangkan. Prioritas GitHub tetap sama: ketersediaan dulu, lalu kapasitas, lalu fitur. Bagi pengguna yang mengandalkan Actions untuk alur kerja otomatis atau yang mengelola repositori besar, laporan ini menjadi pengingat bahwa gangguan masih mungkin terjadi, dan pembaruan seperti back-off retries serta perluasan kapasitas adalah bagian dari upaya berkelanjutan untuk mengurangi dampaknya di bulan-bulan mendatang.
