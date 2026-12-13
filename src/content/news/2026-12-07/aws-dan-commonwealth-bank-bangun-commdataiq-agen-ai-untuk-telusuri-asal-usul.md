---
title: "AWS dan Commonwealth Bank Bangun CommDataIQ, Agen AI untuk Telusuri Asal-Usul Data"
summary: "AWS bersama Commonwealth Bank of Australia membangun CommDataIQ, aplikasi yang menjawab pertanyaan soal data bank dalam bahasa alami dan mensimulasikan dampak perubahan dalam hitungan detik. Sistem ini diklaim memangkas waktu analisis dampak lebih dari 50%."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-commonwealth-bank-of-australia-built-agentic-data-lineage/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:45:13.000Z
draft: false
sourceTitle: "How Commonwealth Bank of Australia built agentic data lineage"
categories: ["Fitur & Skills"]
---

AWS melalui Generative AI Innovation Center bekerja sama dengan Commonwealth Bank of Australia (CBA) untuk membangun CommDataIQ, aplikasi kecerdasan data yang bisa menjawab pertanyaan tentang data bank dalam bahasa sehari-hari. Berdasarkan rilis resmi AWS (07/12), aplikasi ini berjalan di atas Amazon Bedrock AgentCore dan Amazon Neptune Analytics, dan diklaim mampu memangkas waktu analisis dampak perubahan data lebih dari 50%.

Pada bank besar, data tidak tersimpan di satu tempat. Ia tersebar di kode ETL, konfigurasi scheduler, log kueri, hingga pengetahuan insinyur yang membangun pipeline-nya. Begitu kode berubah, peta data itu langsung usang. Diagram statis sulit dibaca ketika ribuan pipeline dan tabel saling terkait, dan pencarian berbasis kata kunci tidak lagi memadai. Akibatnya, aset data saling duplikat, komputasi membengkak, keputusan diambil dari data yang sudah lama, dan tim bergantung pada segelintir orang yang hapal detail yang tidak tertulis di mana pun.

CommDataIQ menggabungkan knowledge graph dengan kecerdasan buatan generatif. Pengguna cukup bertanya dalam bahasa alami, misalnya "tabel mana saja yang terdampak jika pipeline X gagal", dan sistem menjawab dengan informasi yang bisa diverifikasi dalam hitungan detik. Kemampuan ini membantu tim menavigasi lingkungan data yang rumit, melihat seberapa segar dan andalnya data, menilai dampak hilir, dan menemukan peluang efisiensi biaya di seluruh pipeline.

Arsitekturnya mengalir melalui lima tahap. Sumber data dan pengetahuan subject matter expert masuk ke sistem, lalu AWS Step Functions dan AWS Lambda mengorkestrasi kurasi: mengurai kode sumber, mengekstrak hubungan lineage, menyeragamkan metadata dari berbagai sistem, dan memuat hasilnya ke graph store. Amazon Neptune Analytics menyimpan lineage sebagai property graph, dengan tabel, kolom, transformasi, dan hubungan pipeline sebagai node dan edge, sementara Amazon S3 menyimpan metadata operasional. Di atas semuanya, sebuah agen AI yang dibangun dengan Strands Agents SDK berjalan di dalam AgentCore, dengan alat kueri graph yang dicakup sesuai kebutuhan.

CBA adalah salah satu institusi keuangan terbesar di Australia dengan lebih dari 18 juta nasabah ritel, bisnis, dan institusi. Bank ini tunduk pada regulasi APRA dan AUSTRAC, sehingga keterlambatan atau ketidakakuratan pelaporan dapat meningkatkan risiko kepatuhan, operasional, dan reputasi. Karena itulah CBA membutuhkan cara untuk menalar lineage secara dinamis, mendeteksi masalah secara proaktif, dan memperpendek jarak antara peristiwa data dan keputusan yang bisa dipercaya.

Secara umum, knowledge graph adalah struktur data yang menyimpan hubungan antar-entitas dalam bentuk simpul dan sambungan, sehingga komputer bisa menelusuri keterkaitan dengan lebih efisien dibanding tabel datar. Agen AI di sini berperan sebagai perantara: ia menerima pertanyaan bahasa alami, menerjemahkannya menjadi kueri graph, lalu menyajikan jawaban yang sudah dirangkum. Dengan cara ini, analis tidak perlu lagi menghafal nama tabel atau menggambar diagram sendiri untuk memahami apa yang akan terjadi jika satu bagian sistem berubah.
