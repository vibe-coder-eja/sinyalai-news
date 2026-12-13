---
title: "OpenAI pakai Codex untuk mempercepat respons terhadap kerentanan perangkat lunak"
summary: "OpenAI (08/12) menjelaskan penggunaan Codex dan model Daybreak untuk menelusuri dampak kerentanan di banyak produk sekaligus, menguji perlindungan sementara, dan membantu koordinasi dengan vendor sebelum tambalan tersedia."
company: "OpenAI"
source: "https://openai.com/index/vulnerability-response-with-ai"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T18:00:00.000Z
draft: false
sourceTitle: "Scaling a coordinated response to critical vulnerabilities"
categories: ["Riset & Kebijakan"]
---

OpenAI (08/12) memaparkan bagaimana Codex dan model Daybreak dipakai untuk mempercepat respons terhadap kerentanan kritis pada perangkat lunak yang dipakai luas. Dalam rilis berjudul "Scaling a coordinated response to critical vulnerabilities", perusahaan menjelaskan bahwa Codex digunakan untuk menganalisis biner, memetakan jangkauan kerentanan, dan menguji perlindungan sementara di laboratorium internal sembari menunggu vendor merilis tambalan resmi.

Kasus terbaru yang disorot adalah kerentanan bernama NemesIIS, ditemukan oleh peneliti Adam Kues dari Searchlight Cyber menggunakan Codex dan model Daybreak. Cacat tersebut berupa rantai kelemahan logika pada komponen perangkat lunak yang dipakai bersama oleh Microsoft Exchange Server dan SharePoint Server. OpenAI, Searchlight Cyber, dan CISA (Badan Keamanan Siber dan Infrastruktur Amerika Serikat) kemudian melaporkan temuan ini ke Microsoft. Sementara Microsoft menyiapkan perbaikan, OpenAI menggunakan Codex untuk merancang dan menguji perlindungan sementara di lingkungan riset terkendali.

Hasil pengujian menunjukkan perbedaan dampak yang signifikan: pada Exchange Server, penyerang dapat menjalankan kode tanpa masuk ke sistem (eksekusi kode jarak jauh tanpa autentikasi), sedangkan pada SharePoint Server, serangan serupa membutuhkan akun dengan izin menambah atau mengubah konten situs. Perbedaan sekecil apa pun dalam konfigurasi atau versi perangkat lunak dapat mengubah siapa yang berisiko dan langkah perlindungan yang perlu diambil, sehingga tim keamanan harus memilah prioritas dengan hati-hati.

Microsoft kemudian merilis pembaruan keamanan yang menunjukkan kerentanan tersebut juga memengaruhi versi .NET Framework lain di lingkungan Windows. OpenAI menyarankan organisasi memeriksa di mana versi .NET Framework yang terdampak terpasang, menerapkan pembaruan yang sesuai, dan meninjau panduan Microsoft secepat mungkin.

OpenAI juga memperluas akses Daybreak bagi peneliti keamanan tepercaya, perusahaan keamanan, pengelola proyek sumber terbuka, dan organisasi yang melindungi layanan penting. Lewat program bernama Patch the Planet, OpenAI membantu pengelola proyek terbuka menyelidiki kerentanan serta mengembangkan dan menguji perbaikan. Dengan vendor perangkat lunak komersial dan penyedia keamanan, perusahaan menilai dampak kerentanan lintas produk, mengoordinasikan pengungkapan, dan mempercepat penyampaian perbaikan ke pelanggan.

Secara umum, kerentanan adalah cacat pada perangkat lunak yang dapat dieksploitasi penyerang, dan tambalan (patch) adalah pembaruan yang memperbaiki cacat tersebut. Banyak perangkat lunak modern dibangun di atas komponen bersama, sehingga satu cacat pada komponen itu bisa berdampak ke banyak produk sekaligus. Karena itu, koordinasi antara peneliti, vendor, dan pihak keamanan sangat menentukan seberapa cepat pengguna terlindungi.
