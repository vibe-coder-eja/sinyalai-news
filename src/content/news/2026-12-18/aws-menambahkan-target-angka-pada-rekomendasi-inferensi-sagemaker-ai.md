---
title: "AWS menambahkan target angka pada rekomendasi inferensi SageMaker AI"
summary: "AWS kini memungkinkan pengguna menetapkan batas angka untuk latensi, kapasitas pemrosesan, atau biaya. SageMaker AI menguji konfigurasi dan mengurutkan pilihan yang memenuhi target berdasarkan biaya."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T18:44:55.000Z
draft: false
sourceTitle: "Set numeric targets in Amazon SageMaker AI inference recommendations"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi AWS (18/12), Amazon SageMaker AI kini memungkinkan pengguna menetapkan target angka untuk kinerja inferensi, yaitu proses saat model menghasilkan jawaban. Pengguna dapat menentukan batas latensi, kapasitas pemrosesan, atau biaya yang dibutuhkan aplikasi; SageMaker AI lalu menguji konfigurasi dan menandai apakah masing-masing memenuhi target. Pilihan yang lolos diurutkan berdasarkan biaya, dari yang terendah.

Bagi tim yang menjalankan layanan AI, menetapkan batas kinerja dapat membantu mencari konfigurasi yang sesuai kebutuhan tanpa harus memilih opsi tercepat atau termurah secara membabi buta. Dalam ilustrasi AWS, model sekitar 120 miliar parameter menerima 48 permintaan serentak dengan target p90 maksimal 8,5 detik. P90 berarti batas waktu yang dipenuhi oleh 90 persen respons. Opsi termurah dalam contoh itu tidak mencapai target, sementara opsi tercepat berharga sekitar empat kali opsi termurah yang memenuhi target.

Pengguna memasukkan model, pola beban kerja—termasuk jumlah permintaan serentak serta panjang masukan dan keluaran—target kinerja, dan hingga tiga jenis instans. Layanan menguji konfigurasi pada instans GPU nyata, lalu melaporkan hasil pengukuran dan perkiraan biaya. Target latensi dinilai berdasarkan satu salinan model, sedangkan target kapasitas pemrosesan dan biaya dinilai untuk keseluruhan penerapan. Pengujian dengan lebih dari satu persen permintaan gagal tidak dihitung memenuhi target.

Jika tidak ada konfigurasi yang mencapai target, SageMaker AI menampilkan pilihan terdekat dan, bila dapat ditentukan, bagian yang belum terpenuhi. AWS menyatakan pengujian dikenai biaya penggunaan SageMaker AI standar, tanpa biaya tambahan untuk fitur target angka. Secara umum, sasaran tingkat layanan adalah batas kinerja yang ditetapkan agar layanan tetap memenuhi kebutuhan penggunanya, misalnya waktu tunggu respons atau anggaran biaya.
