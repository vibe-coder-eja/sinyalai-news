---
title: "OpenAI: Meesho Pakai GPT-6.1 Sol dan Codex SDK untuk Tinjau Kode Otomatis Lewat mReview"
summary: "OpenAI (15/12) mempublikasikan kisah pelanggan Meesho yang membangun mReview dengan GPT-6.1 Sol dan Codex SDK untuk menandai bug pada pull request dan hanya meneruskan perubahan berisiko tinggi ke reviewer manusia."
company: "OpenAI"
source: "https://openai.com/business/customer-stories/meesho-code-review-codex"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T08:00:00.000Z
draft: false
sourceTitle: "How Meesho lets AI clear low-risk pull requests"
categories: ["Produk Baru","Riset & Kebijakan"]
---

Berdasarkan kisah pelanggan yang dipublikasikan OpenAI (15/12), Meesho, marketplace e-commerce India yang melayani banyak pembeli dan penjual di luar kota besar, membangun sistem code review otomatis bernama mReview menggunakan GPT-6.1 Sol dan Codex SDK. Sistem ini dirancang untuk menandai perubahan kode yang berisiko, sementara pull request berisiko rendah bisa lolos otomatis tanpa menunggu reviewer manusia.

Bagi tim engineering Meesho, persoalan yang ingin dijawab adalah apakah perubahan kecil di satu layanan bisa menimbulkan efek di layanan lain yang bergantung padanya. Vibin Reddy, principal engineer di Meesho, menjelaskan bahwa pelanggan mereka banyak yang baru pertama kali berjualan atau berbelanja online, sehingga stabilitas layanan menjadi hal yang sensitif. mReview dipasang di dalam alur kerja developer: begitu seorang engineer membuat pull request, sistem langsung membaca perubahan dan kode di sekitarnya, lalu memberi komentar sebelum kode digabungkan ke cabang utama.

Cara kerja mReview dibagi ke beberapa agen yang punya tugas berbeda. Satu agen mencari kesalahan logika, satu agen lain fokus pada isu keamanan, dan agen ketiga melihat potensi perubahan yang bisa memperlambat aplikasi. Agen-agen ini cenderung menandai temuan meski belum yakin, karena dalam tahap ini biaya karena luput menangkap bug dianggap lebih besar daripada biaya karena alarm palsu. Setelah itu, agen terpisah memeriksa setiap temuan dengan menelusuri jalur kode yang memanggil perubahan tersebut dan layanan yang berinteraksi dengannya. Jika tidak ada bukti kode yang mendukung temuan itu, komentar tidak jadi dipasang di pull request. Agen terakhir menggabungkan temuan yang mirip dan memilih yang paling penting; hanya yang berstatus blocker dan warning yang sampai ke pull request.

Vibin menyebut alasan Meesho memilih GPT-6.1 Sol adalah kemampuannya menalar masalah yang melibatkan banyak kode dengan biaya yang sebelumnya dianggap tidak scalable. Ukuran kepercayaan developer terhadap mReview, katanya, tidak dilihat dari jumlah komentar yang muncul, melainkan dari berapa banyak komentar yang benar-benar diselesaikan oleh engineer. "Kami tahu developer percaya pada tool ini hanya jika mereka menyelesaikan komentarnya," ujarnya.

Salah satu contoh yang dibagikan Vibin menggambarkan kegunaan sistem ini. Sebuah pull request menambahkan harga produk ke laporan analitik beserta tes otomatis yang dimaksudkan untuk memeriksa keselarasan harga dengan item di halaman. Tes tersebut memberi harga yang sama untuk setiap item, sehingga menukar urutan dua item tidak akan membuat tes gagal. mReview menandai ini sebagai blocker; engineer kemudian memberi harga unik untuk tiap item, menambahkan pengecekan yang hilang, dan mendorong perbaikan dalam hitungan detik sebelum perubahan digabungkan. Tes yang tidak pernah gagal memang sulit dideteksi dalam review karena tidak ada yang rusak, dan kasus seperti ini makin sering muncul ketika coding agent ikut menulis tes.

Pada lapisan terakhir, mReview menilai tingkat risiko setiap pull request. Jika sistem ragu, pull request diberi label risiko lebih tinggi supaya engineer meninjaunya lebih saksama. Persetujuan otomatis hanya diberikan bila pull request berisiko rendah dan semua komentar di dalamnya sudah diselesaikan. Hasilnya, perubahan berisiko rendah bergerak lebih cepat, sementara reviewer manusia bisa memusatkan waktu pada perubahan yang berpotensi memengaruhi layanan lain.

Secara umum, pull request adalah usulan perubahan kode yang diajukan developer untuk digabungkan ke cabang utama sebuah proyek, dan code review adalah proses di mana rekan setim memeriksa perubahan itu sebelum disetujui. Pendekatan multi-agen seperti di mReview adalah salah satu cara memakai model bahasa besar untuk tugas yang mengharuskan penalaran berlapis: satu agen mengusulkan temuan, agen lain memverifikasi, dan agen lain lagi memprioritaskan. Pola ini mulai umum dipakai di perusahaan yang ingin mengotomatiskan bagian review yang repetitif sambil tetap menahan keputusan akhir untuk manusia pada perubahan yang berisiko.
