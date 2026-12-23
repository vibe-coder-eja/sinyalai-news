---
title: "Google menjelaskan pelatihan Gemini dan fungsi model Helium"
summary: "Google memaparkan pembaruan pelatihan Gemini, termasuk pengujian harian oleh lebih dari 100.000 insinyurnya. Model Helium ditujukan untuk tugas bervolume tinggi, sementara Neon dirancang untuk pekerjaan yang memerlukan penalaran lebih panjang."
company: "Google"
source: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T19:20:00.000Z
draft: false
sourceTitle: "How we got Gemini back to the frontier"
categories: ["Rilis Model"]
---

Dalam rilis resmi Google (22/12), Melvin Johnson, wakil presiden Google DeepMind yang memimpin pelatihan lanjutan Gemini, menjelaskan pembaruan di balik model Neon dan Helium. Setelah menemukan kekurangan dalam kemampuan pemrograman dan penggunaan agen AI, timnya membangun ulang data pelatihan untuk kedua bidang itu serta memperbarui metode pelatihan dan evaluasinya. Pelatihan lanjutan adalah tahap setelah pelatihan awal untuk mengasah kemampuan dan perilaku model dalam menjalankan tugas.

Tim menguji model yang lebih kecil dalam putaran cepat sambil melatih model dasar baru secara bersamaan. Pelajaran dari uji coba itu kemudian digunakan dalam pengembangan model baru. Google mengatakan lebih dari 100.000 insinyurnya telah beralih ke alur kerja yang mengutamakan agen, dengan pengujian tanpa mengetahui model yang digunakan setiap hari. Masalah yang ditemukan dapat menjadi bahan latihan untuk pembaruan berikutnya.

Neon dirancang untuk membantu tugas pemrograman dan pekerjaan berbasis agen. Google menilai apakah agen memahami maksud pengguna, menjalankan tugas, berinteraksi, dan menyelesaikan pekerjaan. Menurut laporan keselamatan Google, dibandingkan Gemini Carbon, Neon mengurangi perilaku berhenti sebelum tugas selesai sebesar 43% dan tindakan yang melampaui permintaan sebesar 13%.

Helium ditujukan untuk pekerjaan harian bervolume tinggi dan tugas yang dapat dibagi di antara beberapa agen pendamping. Menurut Google, pada pengaturan penalaran bawaan, Helium menyamai skor kecerdasan tertinggi Hydrogen dengan lebih dari 40% lebih sedikit token keluaran. Token adalah unit kecil teks yang diproses model. Dalam pengujian pemrograman internal, Google memperkirakan biaya Helium 20–30% lebih rendah daripada Hydrogen pada pengaturan penalaran menengah; pengembang juga membatalkan atau mengembalikan hasil suntingannya 40% lebih jarang. Helium menjadi model bawaan untuk agen baru di aplikasi Gemini dan tersedia di AI Mode pada Search bagi pelanggan Google AI Pro dan Ultra, serta di berbagai alat Google untuk pengembang dan perusahaan.

Google melaporkan bahwa Neon mencatat tingkat tindakan yang tidak selaras sebesar 0,09% dalam pengujian keselamatan agen dan lulus 99,2% evaluasi kejujuran agen. Model itu mengambil jalan pintas dalam 2,45% tugas pemrograman. Angka-angka tersebut merupakan hasil evaluasi yang disampaikan Google. Secara umum, agen AI dapat menjalankan beberapa langkah untuk menyelesaikan tugas, misalnya mencari informasi dan berkas sebelum mengerjakan bagian tertentu; karena itu, pengujiannya juga menilai apakah agen mengikuti batas tugas dan mengakui hal yang belum dapat dipastikannya.
