---
title: "AWS: Sevii memakai Amazon Bedrock untuk agen pertahanan siber otonom"
summary: "Sevii membangun platform pertahanan siber di AWS dengan agen berbasis Amazon Bedrock untuk menyelidiki ancaman dan menjalankan tindakan perbaikan sesuai izin yang ditetapkan pelanggan."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-sevii-builds-autonomous-cyber-defense-agents-with-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-16T19:53:32.000Z
draft: false
sourceTitle: "How Sevii builds autonomous cyber defense agents with Amazon Bedrock"
categories: ["Penerapan Industri","Riset & Kebijakan"]
---

Sevii membangun platform pertahanan dan pemulihan siber otonom di AWS, dengan Amazon Bedrock sebagai penggerak agen yang menyelidiki ancaman dan dapat menjalankan tindakan perbaikan sesuai izin pelanggan. Dalam rilisnya, AWS (16/12) menjelaskan bahwa agen bernama Cyber Warrior menggabungkan informasi dari berbagai alat keamanan untuk memeriksa dugaan serangan, lalu menentukan langkah penanganan.

Bagi tim keamanan, banyaknya peringatan bisa membuat pemeriksaan satu per satu memakan waktu, sementara ancaman dapat menyebar. Sevii merancang platformnya untuk menangani proses investigasi lintas sumber data. AWS menyebut salah satu pelanggan Sevii, organisasi ilmu hayati dalam daftar Fortune 100, mengelola sekitar 2,1 juta aset. Pada contoh kasus lain, alat deteksi menemukan trojan akses jarak jauh yang berkomunikasi dengan alamat berbahaya. Cyber Warrior memeriksa data dari alat deteksi perangkat, sistem pengelolaan informasi dan peristiwa keamanan, indikator kompromi, serta kasus terdahulu. Setelah menilai ancaman itu nyata, agen menyusun rencana untuk memutus komunikasi dan menghapus program berbahaya yang menetap di perangkat.

Alur kerjanya ditopang beberapa layanan AWS. Amazon MSK memproses puluhan ribu pesan keamanan dan intelijen per hari, lalu AWS Lambda menata pesan agar dapat diselidiki. Amazon EC2 menjalankan alur kerja yang menghubungkan platform dengan alat keamanan lain. Amazon Bedrock memungkinkan Sevii memakai beberapa model fondasi dalam satu lingkungan terkelola, sehingga perusahaan dapat mengganti model tanpa mengubah pendekatan operasional platform. Fitur pencarian web Amazon Bedrock AgentCore juga mengambil dokumentasi terkini tentang kerentanan, peningkatan perangkat lunak, dan prosedur pemulihan untuk membantu menentukan langkah penanganan.

Otomatisasi itu dibatasi oleh aturan pelanggan: tindakan tertentu boleh dilakukan agen sendiri, sementara tindakan lain harus menunggu persetujuan manusia. AWS menjelaskan bahwa Sevii menggunakan kebijakan akses dengan hak minimum, kredensial sementara, autentikasi multifaktor, serta pembatasan koneksi ke Amazon Bedrock. AWS juga menyatakan penyedia model tidak dapat mengakses permintaan dan hasil yang dikirim pelanggan melalui layanan tersebut. Secara umum, EDR membantu mendeteksi dan merespons ancaman pada perangkat, sedangkan SIEM mengumpulkan serta menghubungkan informasi keamanan dari berbagai sumber. Menggabungkan keduanya membantu agen menilai satu peringatan dengan konteks yang lebih luas, tetapi izin untuk mengisolasi perangkat atau menghapus ancaman tetap ditentukan oleh kebijakan organisasi.
