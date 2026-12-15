---
title: "AWS Quick: Pelajaran dari Penerapan Skala Besar di Ribuan Karyawan"
summary: "AWS (14/12) membagikan kerangka kerja empat dimensi untuk membawa AWS Quick dari tahap uji coba ke produksi di perusahaan besar, berdasarkan pengalaman dengan pelanggan seperti DXC Technology yang menerapkannya ke 115.000 karyawan di 70 negara."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/from-pilot-to-production-what-it-takes-to-deploy-aws-quick-at-enterprise-scale/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T20:02:11.000Z
draft: false
sourceTitle: "From pilot to production: What it takes to deploy AWS Quick at enterprise scale"
categories: ["Penerapan Industri","Riset & Kebijakan"]
---

Berdasarkan tulisan di blog AWS (14/12), perusahaan teknologi DXC Technology berhasil menerapkan AWS Quick ke 115.000 karyawan di 70 negara. Dari pengalaman itu, AWS merangkum pelajaran penerapan AI di perusahaan besar ke dalam empat dimensi yang harus dikerjakan bersamaan: Govern (tata kelola), Integrate (integrasi), Enable (pemberdayaan pengguna), dan Measure (pengukuran dampak).

AWS Quick adalah ruang kerja AI yang terhubung ke berbagai alat dan data yang sudah dipakai karyawan, sehingga pengguna bisa mencari jawaban, membangun agen dan aplikasi, serta mengotomatisasi pekerjaan di satu tempat. Layanan ini berjalan di atas infrastruktur AWS dengan keamanan dan tata kelola tingkat perusahaan sejak awal.

Perbedaan terbesar antara tahap uji coba dan produksi bukan sekadar jumlah pengguna. Setelah pilot berhasil, pertanyaan yang muncul biasanya bergeser: bagaimana cara meluncurkan ke ribuan karyawan, dan bagaimana memastikan nilai yang diberikan benar-benar terasa. Karyawan ingin AI yang memahami pekerjaan mereka dan mudah dipakai, sementara pemimpin perusahaan perlu jaminan bahwa data tetap di bawah kendali mereka dan akses bisa diatur sesuai kebijakan internal.

Dimensi pertama, Govern, menekankan pentingnya keputusan tata kelola yang sulit atau mustahil diubah belakangan. AWS merekomendasikan tiga pilihan yang perlu ditetapkan sebelum pilot berkembang: metode identitas pengguna (misalnya AWS IAM Identity Center), wilayah AWS sebagai basis sign-in dan penagihan kapasitas indeks, serta kunci enkripsi default di AWS KMS. Setelah knowledge base, ruang kerja, atau agen pertama dibuat, kunci tersebut tidak bisa diganti, bahkan dengan mengubah pengaturan default.

Dimensi kedua, Integrate, berkaitan dengan bagaimana Quick terhubung ke sistem yang dipakai sehari-hari. Pada tahap produksi, Quick harus menjangkau sistem produksi tempat tim benar-benar bekerja, bukan lagi data non-produksi seperti saat pilot. Setiap tim biasanya memiliki kebutuhan integrasi yang berbeda, sehingga pembagian tanggung jawab antar-tim perlu jelas.

Dimensi ketiga, Enable, menyangkut kesiapan pengguna. DXC, misalnya, memberikan waktu khusus bagi karyawan untuk belajar, dengan tujuan mencapai AI fluency, bukan sekadar adopsi. Perusahaan juga menambah peran AI advisor agar tim tidak terhambat oleh dewan AI pusat yang terlalu lambat memproses kasus penggunaan baru.

Dimensi keempat, Measure, menjawab pertanyaan: apakah pekerjaan benar-benar membaik, dan bagian bisnis mana yang harus difokuskan berikutnya? Pada tahap pilot, keberhasilan sering diukur dari keberhasilan teknis. Di produksi, metrik bergeser ke dampak bisnis dan perubahan cara kerja sehari-hari.

Secara umum, AWS Quick adalah salah satu layanan dari Amazon yang dirancang untuk membantu perusahaan menerapkan AI generatif dengan tetap menjaga kontrol data dan kepatuhan internal. Istilah agen di sini merujuk pada program AI yang bisa menjalankan tugas secara otomatis, seperti menjawab pertanyaan atau mengambil data dari sistem lain atas nama pengguna. AWS menekankan bahwa penskalaan AI di perusahaan besar lebih sering ditentukan oleh perubahan pola pikir dan cara kerja, bukan sekadar kemampuan teknologi.
