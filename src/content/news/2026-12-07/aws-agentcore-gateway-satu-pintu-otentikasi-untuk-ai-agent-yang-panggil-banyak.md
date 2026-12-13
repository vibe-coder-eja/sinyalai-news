---
title: "AWS AgentCore Gateway: Satu Pintu Otentikasi untuk AI Agent yang Panggil Banyak Layanan"
summary: "Amazon Bedrock AgentCore Gateway menyatukan kredensial berbagai layanan backend di balik satu endpoint MCP, sehingga agen AI tidak lagi mengelola banyak token. Gateway mendukung tiga strategi autentikasi keluar (3LO, 2LO, dan IAM) dan memperbarui token secara otomatis."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/unify-multi-service-authentication-for-ai-agents-with-agentcore-gateway/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:54:18.000Z
draft: false
sourceTitle: "Unify multi-service authentication for AI agents with AgentCore Gateway"
categories: ["Fitur & Skills"]
---

Berdasarkan tulisan di blog AWS Machine Learning (07/12), Amazon Bedrock AgentCore Gateway dirancang untuk mengatasi salah satu masalah paling menjengkelkan saat membangun agen AI: tumpukan kredensial yang berbeda untuk setiap layanan backend. Sebelumnya, sebuah agen yang membuka pull request di GitHub, memicu build di sistem CI/CD, dan memanggil layanan internal harus memegang tiga jenis kredensial dengan masa berlaku yang berbeda-beda. Begitu salah satu kedaluwarsa di tengah tugas, pekerjaan pun terganggu hanya untuk urusan autentikasi.

Lewat AgentCore Gateway, semua kerumitan itu dipindahkan ke satu titik. Agen cukup berbicara dengan satu endpoint Model Context Protocol (MCP), standar terbuka yang dipakai agen untuk menemukan dan memanggil tool. Gateway-lah yang menyimpan kredensial, memperbarui token secara otomatis, dan menandatangani permintaan keluar atas nama agen ke setiap backend yang terdaftar. Kode agen tidak lagi menyentuh satu pun kredensial.

Yang menarik, gateway tidak memaksakan satu strategi autentikasi untuk semua backend. AWS menyediakan tiga pilihan yang bisa dicocokkan dengan sifat layanan: OAuth 2.0 tiga kaki (3LO) untuk layanan yang bertindak atas nama pengguna, seperti GitHub; OAuth 2.0 dua kaki (2LO) untuk komunikasi mesin-ke-mesin, seperti pipeline CI/CD; serta penandatanganan berbasis peran AWS Identity and Access Management (IAM) untuk layanan internal AWS. Setiap backend tetap memakai mekanisme yang paling cocok, sementara agen cukup berurusan dengan satu titik masuk.

Bayangkan seorang agen coding yang diminta menyapa pengguna lewat layanan internal, menjalankan build, lalu membalas nama GitHub pengguna tersebut. Tanpa gateway, pengembang harus memutar token secara manual dan memulai ulang sesi setiap kali kredensial mati. Dengan gateway, alur itu berlangsung mulus karena pembaruan token terjadi di belakang layar.

Secara umum, MCP adalah protokol yang belakangan populer sebagai cara standar bagi model AI untuk menemukan dan memanggil tool dari layanan luar, mirip cara browser memakai HTTP untuk memuat halaman. JWT (JSON Web Token) sendiri adalah token berisi klaim identitas yang dipakai untuk membuktikan bahwa pemanggil adalah pihak yang ia nyatakan. Ketiga strategi autentikasi di AgentCore Gateway pada dasarnya menjawab tiga pertanyaan berbeda: apakah aksi ini atas nama pengguna (3LO), antar-mesin tanpa identitas manusia (2LO), atau sepenuhnya di dalam ekosistem AWS dengan peran IAM tertentu. Karena gateway mendukung ketiganya sekaligus, tim bisa menghubungkan backend campuran tanpa menulis logika autentikasi terpisah untuk masing-masing.

Untuk menerapkan pola ini, AWS menyiapkan repositori GitHub berisi contoh konfigurasi GitHub App, Amazon Cognito, dan IAM, beserta panduan langkah demi langkah untuk alur otorisasi GitHub. Pengguna perlu memastikan gateway mereka sudah mendukung versi protokol MCP 2025-11-25, yang menambahkan fitur URL-mode elicitation agar tautan persetujuan 3LO dapat sampai ke pengguna dengan benar.
