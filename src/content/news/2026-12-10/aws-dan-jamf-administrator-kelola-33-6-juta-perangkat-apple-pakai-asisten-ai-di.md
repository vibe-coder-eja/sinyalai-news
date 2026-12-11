---
title: "AWS dan Jamf: Administrator Kelola 33,6 Juta Perangkat Apple Pakai Asisten AI di Bedrock AgentCore"
summary: "Jamf membangun asisten AI berbasis Amazon Bedrock AgentCore yang memungkinkan administrator IT mengelola armada perangkat Apple lewat pertanyaan bahasa alami. Sejak tersedia umum, penggunaan mingguan naik sekitar tiga kali lipat menurut data internal Jamf."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-jamf-built-an-agentic-ai-assistant-with-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T22:29:27.000Z
draft: false
sourceTitle: "How Jamf built an agentic AI assistant with Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Produk Baru","Riset & Kebijakan"]
---

Administrator IT yang mengelola ribuan perangkat Apple kini bisa bertanya soal kondisi armada perangkat mereka dalam bahasa sehari-hari, tanpa harus menghafal API atau duduk berjam-jam di konsol. Dalam tulisan di blog AWS (10/12), Jamf menjelaskan asisten AI produksinya yang berjalan di atas Amazon Bedrock AgentCore dan kini sudah tersedia umum bagi seluruh pelanggannya.

Jamf, perusahaan yang mengelola lebih dari 33,6 juta perangkat Apple untuk sekitar 76.600 organisasi, merancang asisten ini agar administrator cukup mengetik pertanyaan seperti "Berapa perangkat di departemen Penjualan yang menjalankan macOS 15.2.1?" atau "Perangkat mana yang gagal memenuhi standar Production Security?". Sistem kemudian menjawab dengan data yang ditarik langsung dari API Jamf, dengan tetap menghormati hak akses masing-masing pengguna. Menurut data internal Jamf, penggunaan mingguan naik sekitar tiga kali lipat sejak asisten ini tersedia umum.

Secara alur kerja, setiap permintaan dari administrator melewati API gateway Jamf yang memverifikasi identitas dan organisasi pengguna. Permintaan kemudian diteruskan ke aplikasi FastAPI yang berjalan di AgentCore runtime, lalu diorkestrasi oleh Strands Agents SDK. Untuk penalaran, sistem memanggil Amazon Bedrock dengan model Anthropic Claude, sementara sub-agen terpisah menerjemahkan pertanyaan ke GraphQL untuk Jamf Protect atau RSQL untuk Jamf Pro, dan sub-agen ketiga merangkum respons API yang panjang. Amazon Bedrock Guardrails dipakai untuk mendeteksi upaya injeksi perintah pada masukan pengguna.

Untuk pertanyaan berbasis pengetahuan, asisten memanggil layanan referensi Jamf lewat Model Context Protocol (MCP), yaitu jalur retrieval-augmented generation (RAG) yang mengambil dokumen Jamf yang sudah diindeks menggunakan pgvector di Amazon RDS for PostgreSQL. Percakapan disimpan di Amazon DynamoDB dengan desain multi-tenant dan otomatis terhapus setelah 30 hari. Seluruh jejak aktivitas diekspor lewat OpenTelemetry ke AWS X-Ray, CloudWatch, dan SNS untuk pemantauan dan peringatan. Stack ini berjalan terpisah di tiga wilayah AWS: US East (N. Virginia), Eropa (Frankfurt), dan Asia Pasifik (Tokyo), dengan data yang tidak direplikasi lintas wilayah.

Secara umum, agentic AI merujuk pada asisten yang tidak hanya menjawab, tetapi juga merencanakan langkah dan menjalankan tindakan lewat alat yang terhubung ke sistem lain. AgentCore adalah layanan AWS yang dirancang untuk menjalankan agen semacam itu dalam skala besar dengan isolasi multi-tenant, sehingga satu organisasi tidak dapat mengakses data organisasi lain. Pendekatan ini memungkinkan Jamf memindahkan logika orkestrasi dari fungsi Lambda kustom ke platform agen terkelola seiring bertambahnya kompleksitas produk dan jumlah pelanggan.
