---
title: "AWS Hadirkan Continuous Insights di Amazon Bedrock AgentCore untuk Pantau Kegagalan Agen AI"
summary: "Amazon Bedrock AgentCore menambahkan fitur continuous insights yang melacak pola kegagalan agen AI dari waktu ke waktu. Setiap jenis kegagalan diberi identitas tetap sehingga tim bisa melihat apakah perbaikan benar-benar mengurangi masalah atau justru memunculkan pola baru."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/track-agent-failures-with-continuous-insights-in-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T19:11:01.000Z
draft: false
sourceTitle: "Track agent failures with continuous insights in Amazon Bedrock AgentCore"
categories: ["Standar Umum"]
---

Amazon Web Services (AWS) memperkenalkan continuous insights, kemampuan baru di Amazon Bedrock AgentCore yang dirancang untuk memantau kegagalan agen AI secara berkelanjutan. Berdasarkan rilis resmi AWS (10/12), fitur ini mengelompokkan kegagalan yang berulang ke dalam kategori bernama dengan identitas stabil, sehingga tim yang menjalankan agen di lingkungan produksi bisa melihat apakah perubahan pada prompt, tool, atau model benar-benar memperbaiki masalah yang dituju.

Continuous insights berjalan otomatis di latar belakang pada sesi-sesi yang dinilai oleh evaluator Failure Analysis bawaan AgentCore. Pengguna tidak perlu menjadwalkan atau menjalankan ulang proses ini; begitu sesi dievaluasi, sistem membangun dan memperbarui katalog kegagalan agen. Setiap kategori kegagalan memiliki ID permanen, nama singkat, deskripsi, akar penyebab beserta saran perbaikan, serta contoh sesi yang gagal. Dengan begitu, tim bisa menelusuri kapan suatu pola kegagalan terakhir muncul dan seberapa sering terjadi lintas rilis.

Cara kerjanya bertahap. Dari kumpulan sesi awal yang sudah dievaluasi, sistem mengelompokkan kegagalan berdasarkan jenis masalah, bukan berdasarkan kemiripan teks. Misalnya, klaim yang ditolak karena "Hotel Inventory Partner 503 Service Unavailable Errors" dan yang ditolak karena "Hotel Search Service Unavailable (503 Error)" akan masuk ke kategori yang sama: "Hotel Inventory Partner Timeout". Saat sesi baru dievaluasi, kegagalan dicocokkan dengan kategori yang ada. Jika kecocokan cukup dekat, kegagalan ditambahkan ke kategori tersebut dan jumlah sesi yang terdampak diperbarui. Jika tidak ada kategori yang cocok, kegagalan disimpan di kumpulan sementara hingga cukup bukti untuk membentuk kategori baru atau menambah yang sudah ada.

Pendekatan ini menjawab keterbatasan analisis batch, di mana setiap putaran evaluasi menghasilkan nama dan ID kategori yang bisa berubah-ubah sehingga tim harus mencocokkan laporan secara manual. Dengan identitas yang konsisten, tim bisa menjawab pertanyaan seperti apakah peningkatan model justru membuat satu jenis kegagalan lebih sering terjadi, apakah perubahan prompt mengurangi masalah yang ditargetkan, atau kapan pola kegagalan baru pertama kali muncul.

Continuous insights merupakan bagian dari kemampuan optimasi Amazon Bedrock AgentCore, layanan AWS untuk membangun dan menjalankan agen AI. Secara umum, agen AI adalah sistem yang menggunakan model bahasa untuk mengambil tindakan melalui tool atau API, sehingga kegagalan bisa muncul dari banyak titik: prompt yang kurang tepat, tool yang lambat merespons, atau perilaku model yang berubah. Fitur semacam continuous insights membantu tim membedakan antara perbaikan yang benar-benar efektif dan perubahan yang hanya memindahkan masalah ke pola lain.
