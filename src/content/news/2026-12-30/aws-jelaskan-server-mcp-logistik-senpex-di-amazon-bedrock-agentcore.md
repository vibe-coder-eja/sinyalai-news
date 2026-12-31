---
title: "AWS jelaskan server MCP logistik Senpex di Amazon Bedrock AgentCore"
summary: "Senpex memakai server MCP buatan New Math Data di Amazon Bedrock AgentCore untuk menjawab pertanyaan operasional dalam bahasa sehari-hari dan membuat laporan kinerja pengemudi otomatis. Menurut AWS, jawaban kerap tersedia dalam waktu kurang dari 60 detik."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-senpex-built-a-logistics-mcp-server-on-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-30T19:26:23.000Z
sitePublishedAt: 2026-12-31T15:07:23.912Z
edition: {"date":"2026-12-31","name":"malam"}
draft: false
sourceTitle: "How Senpex built a logistics MCP server on Amazon Bedrock AgentCore"
categories: ["Standar Umum"]
---

Dalam tulisan blognya, AWS (30/12) menjelaskan bahwa New Math Data membangun server Model Context Protocol (MCP) untuk Senpex di Amazon Bedrock AgentCore. Dengan sistem ini, petugas pengiriman dapat bertanya dalam bahasa sehari-hari tentang data operasional terkini dan, menurut AWS, kerap memperoleh jawaban dalam waktu kurang dari 60 detik. Laporan kinerja pengemudi juga dibuat otomatis, sehingga tim tidak perlu menunggu pengembang menyiapkan kueri untuk setiap permintaan data.

Senpex mengelola platform pengantaran tahap akhir di Amerika Serikat dan Kanada, dengan ratusan pengemudi aktif serta ribuan pesanan setiap hari. Data operasionalnya tersimpan di Amazon Redshift. Sebelumnya, petugas mengirim permintaan kepada tim data, lalu seorang pengembang atau analis menulis kueri SQL—perintah untuk mengambil informasi dari basis data—yang hasilnya bisa menunggu beberapa menit hingga beberapa jam. Jeda itu menyulitkan tim mengenali pesanan yang berisiko melewati batas waktu layanan, atau SLA, sebelum masalahnya terlambat ditangani.

Server yang dibuat dengan FastMCP di Python menerima pertanyaan melalui aplikasi yang mendukung MCP, seperti Anthropic Claude. Setelah petugas masuk melalui Auth0, AgentCore memeriksa izin akses dan meneruskan permintaan ke alat yang sesuai. Untuk pertanyaan analitik, model Anthropic Claude di Amazon Bedrock membantu mengubah bahasa sehari-hari menjadi SQL; kueri lalu dijalankan ke Redshift. Alat lain dapat menyusun laporan kinerja pengemudi dan memberikan tautan ke berkas yang disimpan di Amazon S3. AWS menyebut AgentCore mengelola hosting server, sedangkan catatan dan jejak proses dikirim ke Amazon CloudWatch untuk pemantauan.

Secara umum, MCP adalah protokol yang memungkinkan aplikasi berbasis AI terhubung dengan alat atau sumber data melalui cara yang seragam. Dalam contoh Senpex, protokol ini menjadi penghubung antara pertanyaan petugas dan sistem data perusahaan, sementara pemeriksaan akses membantu memastikan alat hanya digunakan oleh pengguna yang berwenang.
