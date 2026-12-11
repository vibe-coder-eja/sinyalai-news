---
title: "Amazon SageMaker AI Terhubung dengan AWS Glue Data Catalog dan AWS Context"
summary: "Amazon SageMaker AI kini terintegrasi dengan AWS Glue Data Catalog dan AWS Context. Tim data dan ML bisa menemukan, mengatur, serta menelusuri asal-usul model, fitur, evaluator, dan dataset di satu tempat yang sama dengan katalog data analitik mereka."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-ai-now-announces-integration-with-aws-glue-data-catalog-and-aws-context/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T18:52:09.000Z
draft: false
sourceTitle: "Amazon SageMaker AI now announces integration with AWS Glue Data Catalog and AWS Context"
categories: ["Fitur & Skills"]
---

Amazon Web Services (AWS) mengumumkan integrasi baru antara Amazon SageMaker AI dengan AWS Glue Data Catalog dan AWS Context (10/12). Dengan integrasi ini, model, feature group, evaluator, dan dataset yang digunakan dalam proyek machine learning otomatis terdaftar di katalog data yang sudah dipakai tim analitik, lengkap dengan catatan asal-usul (lineage) dari data mentah hingga tahap deployment.

Bayangkan tim yang sedang membangun model deteksi penipuan. Sebelum membuat fitur baru atau menjalankan pelatihan, anggota tim cukup membuka SageMaker AI Studio dan mencari tabel pelanggan, feature group, hingga model yang sudah ada di katalog. Glosarium bisnis dan metadata tambahan membantu mereka memahami konteks, tujuan, dan pemilik setiap aset. Jika sebuah model terlihat relevan, mereka bisa mengunduh lineage-nya untuk melihat bagaimana model tersebut terhubung dengan data pelatihannya, sehingga pekerjaan rekayasa baru bisa difokuskan pada hal yang memang belum tersedia.

Integrasi ini menggabungkan beberapa kemampuan dalam satu alur. Pertama, fitur Discover memungkinkan pencarian lintas tabel AWS Glue, feature group, dataset, model, dan evaluator dari satu tempat di SageMaker AI Studio, dengan dukungan pencarian berbasis istilah bisnis dan metadata kustom. Kedua, Context-aware search memungkinkan pengguna bertanya dalam bahasa alami dan menemukan aset berdasarkan maksud melalui integrasi server MCP dengan AWS Context, sebuah knowledge graph yang berada di atas katalog. Ketiga, Access dikelola lewat peran AWS Identity and Access Management (IAM) yang sudah dipakai organisasi, sehingga tidak ada skema izin terpisah untuk setiap layanan. Keempat, Consume memungkinkan aset yang sudah terdaftar dipakai langsung di tahap persiapan data, pelatihan, evaluasi, kustomisasi large language model (LLM), dan deployment tanpa perlu menyalin data atau melacak lokasi file. Kelima, Govern menelusuri aset dari ujung ke ujung dengan lineage data dan ML yang kompatibel dengan standar OpenLineage, lengkap dengan glosarium bisnis dan formulir metadata kustom.

AWS juga membuka pintu untuk katalog pihak ketiga. Tim bisa menghubungkan Databricks Unity Catalog dan Snowflake Horizon Catalog, sehingga aset yang sudah ada di sana ikut muncul di SageMaker AI Studio berdampingan dengan aset AWS. Pendekatan ini menjawab keluhan umum di industri: aset AI dan data analitik sering tersebar di layanan berbeda, membuat ilmuwan data menghabiskan waktu berhari-hari hanya untuk menemukan data yang tepercaya dan tim sering membangun ulang fitur atau evaluasi yang sebenarnya sudah dibuat orang lain.

Bayer Crop Science menjadi salah satu pengguna awal integrasi ini. Michael Madsen, Senior Data Engineer di Bayer Crop Science, menyebut perpindahan model dari laptop lokal ke SageMaker AI Catalog yang terpadu membuat riset mereka dapat diulang, valid secara ilmiah, dan siap diskalakan. Menurut Madsen, sistem ini menggantikan persiapan data manual dan utang teknis, mengurangi pemborosan komputasi hingga 70 persen dan menghemat lebih dari 700 jam waktu developer untuk setiap 10 model yang di-deploy, sehingga peneliti bisa fokus pada pengembangan kekayaan intelektual untuk pipeline riset pertanian mereka.

Secara umum, AWS Glue Data Catalog adalah tempat penyimpanan metadata terpusat untuk data lake dan analitik di AWS, sementara lineage adalah catatan jejak yang menunjukkan dari mana sebuah aset berasal dan bagaimana aset itu dibangun. Dengan menjadikan katalog tersebut sebagai tulang punggung, AWS tidak menciptakan silo metadata baru khusus untuk machine learning, melainkan memperluas peran katalog yang sudah dikenal tim data. Hasilnya, satu katalog bisa melayani kebutuhan analitik dan AI sekaligus, dengan izin dan tata kelola yang konsisten di seluruh organisasi.
