---
title: "AWS Pangkas Latensi Agen Dokumen dari Belasan Detik ke Sub-Milidetik lewat Cache Empat Lapis"
summary: "AWS (07/12) mempublikasikan arsitektur multi-tier cache di Amazon Bedrock AgentCore dan Amazon ElastiCache yang memproses dokumen sekali lalu menyajikan jawaban lanjutan dalam waktu kurang dari 1 milidetik."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/high-performance-document-and-image-search-using-a-multi-tiered-cache-with-amazon-bedrock-agentcore-and-amazon-elasticache/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T17:08:31.000Z
draft: false
sourceTitle: "High-performance document and image search using a multi-tiered cache with Amazon Bedrock AgentCore and Amazon ElastiCache"
categories: ["Rilis Model"]
---

Tim teknis yang harus menggali informasi dari dokumen panjang seperti manual teknis, laporan kepatuhan, atau laporan teknik berisi banyak gambar kini sering menunggu belasan detik setiap kali mengajukan pertanyaan lanjutan ke agen percakapan. AWS (07/12) memperkenalkan pendekatan baru: arsitektur cache empat lapis yang dibangun di atas Amazon Bedrock AgentCore dan Amazon ElastiCache, sehingga dokumen diproses satu kali dan jawaban berikutnya disajikan dari memori sementara dengan latensi sub-milidetik.

Masalah utamanya, menurut AWS, adalah agen dokumen konvensional mengulang empat pekerjaan berat pada setiap pertanyaan, meskipun dokumen tidak berubah: mengunduh ulang file dari Amazon S3, mengekstrak ulang teks (termasuk OCR untuk halaman hasil pindaian), merasterisasi ulang halaman menjadi bitmap untuk model penglihatan, dan mengirim seluruh gambar halaman ke model meski hanya sebagian yang relevan. Pada sesi berisi 5 sampai 20 pertanyaan atas dokumen yang sama, setiap giliran menambah 5 sampai 12 detik pemrosesan yang sebenarnya tidak perlu.

Solusinya membagi pekerjaan agen ke empat tingkatan cache yang diurutkan dari yang paling murah dan paling sering dipakai kembali. Setiap tingkatan disimpan di Amazon ElastiCache dengan kunci yang diturunkan dari hash isi dokumen, sehingga hasil identik untuk dokumen identik. Agen memeriksa tingkatan dari yang paling murah dan berhenti di tingkatan pertama yang bisa menjawab pertanyaan.

Tingkat pertama menyimpan teks lengkap hasil ekstraksi, sehingga unduhan dan ekstraksi ulang yang biasanya memakan 800 sampai 3.000 milidetik per giliran turun menjadi kurang dari 1 milidetik. Tingkat kedua menyimpan ringkasan padat beserta inventaris gambar per halaman yang dihasilkan model fondasi murah; sebagian besar pertanyaan lanjutan dijawab langsung dari ringkasan ini, menggantikan pemanggilan ringkasan ulang yang biasanya butuh 4.000 sampai 12.000 milidetik. Tingkat ketiga menyimpan encoding gambar per halaman agar tidak perlu rasterisasi ulang, dan tingkat keempat menyimpan hasil analisis visual yang sudah pernah dilakukan. Dengan begitu, panggilan ke model penglihatan yang biasanya 5 sampai 6 detik digantikan oleh pembacaan cache sub-milidetik.

Dalam pengujian internal AWS, waktu respons pertanyaan lanjutan turun dari 3 sampai 12 detik menjadi kurang dari 1 milidetik, dan biaya per giliran menurun seiring bertambahnya jumlah pertanyaan. AWS menekankan bahwa hasil tiap pengguna dapat bervariasi.

Secara umum, cache multi-tingkat seperti ini bekerja dengan prinsip content-addressed storage: hasil kerja diidentifikasi berdasarkan sidik jari isi dokumen, sehingga dokumen yang sama selalu mengambil hasil yang sama tanpa perlu dihitung ulang. Amazon Bedrock AgentCore adalah layanan AWS untuk membangun dan menjalankan agen AI skala besar dengan pilihan model dan framework, sedangkan Amazon ElastiCache adalah layanan penyimpanan data di memori yang umum dipakai untuk mempercepat akses data dengan latensi sangat rendah.
