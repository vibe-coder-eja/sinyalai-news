---
title: "AWS dan GUESS Bangun Asisten Gaya Virtual Berbasis Amazon Bedrock untuk Rekomendasi Outfit"
summary: "GUESS membangun asisten gaya virtual di atas Amazon Bedrock dari AWS yang menerjemahkan permintaan terbuka seperti outfit makan malam berkilau menjadi beberapa tampilan siap beli dari katalog terkini. Arsitekturnya memisahkan pemahaman niat, pencarian katalog, dan kurasi produk agar tiap tahap bisa diuji terpisah."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-guess-builds-shoppable-looks-with-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T16:52:43.000Z
draft: false
sourceTitle: "How GUESS builds shoppable looks with Amazon Bedrock"
categories: ["Standar Umum"]
---

Berdasarkan tulisan di blog resmi AWS (10/12), GUESS bekerja sama dengan AWS membangun asisten gaya virtual yang ditenagai Amazon Bedrock. Saat pembeli mengetik permintaan terbuka seperti "I need a date night outfit that sparkles", asisten tersebut menelusuri katalog GUESS yang aktif dan mengembalikan beberapa tampilan siap beli yang terdiri dari item-item yang saling melengkapi.

Permintaan fashion pada dasarnya memadukan beberapa jenis informasi sekaligus. "Date night" menjelaskan acara, sementara "sparkles" mengekspresikan preferensi gaya yang bisa tercermin pada payet, studs, atau perhiasan. Pembeli juga bisa menyebut kategori, warna, merek, atau anggaran. Menerjemahkan kata-kata seperti ini menjadi operasi pencarian membutuhkan kemampuan memahami makna sekaligus data katalog yang terstruktur.

Untuk satu permintaan, sistem dapat menghasilkan hingga tiga tampilan yang disarankan. Pada contoh date-night, tampilan pertama memadukan mini dress pink berspayet, anting-anting gold-tone, dan hak strappy metalik. Tampilan kedua memadukan mini dress hitam berspayet, anting gold-tone, dan hak strappy hitam. Setiap item ditampilkan dalam kartu produk tersendiri lengkap dengan gambar dan harga dari katalog.

Agar hasilnya bisa diaudit, alur kerjanya sengaja dipisah menjadi tiga tahap. Panggilan model pertama menerjemahkan pesan pembeli menjadi rencana pencarian dalam format JSON yang bisa diperiksa. Kode aplikasi kemudian mengambil dan menyaring kandidat produk dari katalog. Panggilan model kedua memilih kombinasi dari kandidat yang lolos. Dengan pemisahan ini, tim GUESS bisa mengubah konfigurasi model untuk setiap tahap secara terpisah, misalnya memakai model yang lebih kecil untuk tahap seleksi yang ruang geraknya lebih sempit.

Amazon Bedrock menyediakan inferensi model untuk tahap pemahaman niat dan kurasi outfit, ditambah embeddings teks dan gambar untuk pencarian katalog. Amazon S3 dan Amazon CloudFront melayani frontend berbasis React, sementara permintaan melewati Amazon API Gateway menuju fungsi orkestrasi di AWS Lambda. Fungsi ini memuat konteks percakapan dari Amazon DynamoDB, lalu memanggil fungsi pemahaman niat dan fungsi pencarian. Fungsi pencarian menghasilkan embeddings kueri dan mengambil kandidat dari Amazon OpenSearch Serverless, lalu menambahkan informasi ketersediaan sebelum meminta model kedua di Amazon Bedrock untuk menyusun tampilan akhir.

Katalog GUESS berputar mengikuti musim dan mencakup banyak SKU di kategori pakaian, aksesori, dan sub-merek. Fungsi Lambda pengindeksan memuat catatan produk dan gambar dari Amazon S3, membangun teks deskriptif, lalu menghasilkan vektor teks dengan Amazon Titan Text Embeddings V2 dan vektor gambar dengan Amazon Titan Multimodal Embeddings. Indeks produk memuat dua bidang vektor berdimensi 1.024 beserta teks deskriptif, atribut bernilai pasti, harga, dan informasi tampilan.

Secara umum, embeddings adalah representasi numerik dari teks atau gambar yang memungkinkan sistem menemukan item yang mirip secara makna, bukan hanya cocok kata kunci. Pemisahan antara pemahaman niat dan pencarian juga membuat waktu tampil di layar bisa dipecah menjadi dua metrik terpisah: waktu sampai niat dipahami dan waktu sampai tampilan rekomendasi muncul di layar pembeli.
