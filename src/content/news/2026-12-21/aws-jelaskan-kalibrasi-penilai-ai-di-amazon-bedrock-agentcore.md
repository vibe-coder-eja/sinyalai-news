---
title: "AWS jelaskan kalibrasi penilai AI di Amazon Bedrock AgentCore"
summary: "AWS memaparkan cara membandingkan penilaian model AI dengan skor pakar manusia menggunakan kumpulan sesi agen yang tersimpan. Metode ini membantu tim menguji apakah penilai AI memahami hasil bisnis yang seharusnya dicapai."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/calibrate-llm-judges-with-human-experts-using-dataset-generation-in-amazon-bedrock-agentcore-evaluation/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T21:20:55.000Z
draft: false
sourceTitle: "Calibrate LLM judges with human experts using dataset generation in Amazon Bedrock AgentCore evaluation"
categories: ["Riset & Kebijakan"]
---

AWS (21/12) menjelaskan cara menyelaraskan penilaian model kecerdasan buatan dengan penilaian pakar manusia melalui fitur pembuatan kumpulan data di Amazon Bedrock AgentCore. Fitur yang diluncurkan dalam pratinjau publik pada November itu mengubah sesi agen yang tersimpan menjadi skenario pengujian, lalu tim dapat membandingkan skor penilai AI dengan penilaian pakar untuk mengukur kesesuaiannya.

Penilai AI, atau model bahasa besar yang bertindak sebagai penilai, digunakan untuk menilai jawaban dan tindakan agen secara berulang. Namun, jawaban yang terdengar jelas dan meyakinkan belum tentu menyelesaikan kebutuhan pengguna. Dalam contoh asisten klaim asuransi, agen bisa menjelaskan dokumen yang harus disiapkan, tetapi tidak menjawab apakah kerusakan yang dilaporkan ditanggung polis atau perlu diperiksa spesialis. Penilai umum mungkin tetap memberi skor tinggi, sementara pakar menilai tugasnya belum selesai.

Untuk menguji keselarasan itu, tim memilih sesi nyata yang sudah tersimpan, termasuk permintaan umum dan kasus yang ambigu. Sesi dapat dipilih berdasarkan ID, atribut seperti maksud pengguna atau versi agen, jumlah giliran percakapan, maupun skor evaluasi sebelumnya. Sesi terpilih kemudian dimasukkan ke kumpulan data sebagai skenario tetap yang mempertahankan percakapan asli; tersedia pula skenario dinamis yang menggambarkan pengguna simulasi.

Pakar bidang terkait lalu menentukan hasil bisnis yang semestinya dicapai dan menilai tindakan agen secara terpisah. Tim membandingkan skor itu dengan penilaian dari beberapa kandidat penilai AI, kemudian menyempurnakan penilai jika ditemukan perbedaan yang berarti. AWS mengingatkan bahwa jawaban dan panggilan alat yang disalin dari sesi hanya merekam tindakan agen, bukan jawaban yang benar; tim perlu menetapkan acuan yang tepat sendiri. Data pribadi seperti alamat surel dan nomor telepon juga dapat disamarkan.

Secara umum, penilai AI hanya dapat menggunakan kriteria dan contoh yang diberikan kepadanya, sehingga konteks keahlian suatu organisasi perlu diterjemahkan menjadi panduan penilaian. Menyimpan versi penilai dan kumpulan datanya membantu tim mengukur perubahan agen dengan standar yang sama dari waktu ke waktu.
