---
title: "AWS: Nice One beralih ke pencarian produk berbasis AI untuk bahasa Arab"
summary: "Nice One mengganti pencarian berbasis kata kunci dengan pencarian semantik berbahasa Arab menggunakan Amazon Bedrock dan Amazon OpenSearch Service. AWS melaporkan keterlibatan pelanggan naik 10 persen dan sistem kini menangani lebih dari satu juta pencarian per hari."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/from-keywords-to-intent-how-nice-one-built-ai-powered-arabic-product-search-on-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T23:03:22.000Z
sitePublishedAt: 2026-12-28T03:36:48.561Z
edition: {"date":"2026-12-28","name":"pagi"}
fromReleaseArchive: true
draft: false
sourceTitle: "From keywords to intent: How Nice One built AI-powered Arabic product search on Amazon Bedrock"
categories: ["Penerapan Industri"]
---

AWS (22/12) menjelaskan bahwa Nice One, platform belanja produk kecantikan dan perawatan diri di Arab Saudi, mengganti pencarian berbasis kata kunci dengan pencarian semantik berbantuan AI. Sistem baru ini dirancang agar pelanggan dapat mencari dengan bahasa sehari-hari, termasuk dialek, salah eja, atau manfaat yang dicari, bukan hanya nama produk. AWS menyebut perubahan tersebut membantu pencarian lebih sesuai dengan maksud pelanggan.

Bagi pelanggan, perubahan ini berarti permintaan seperti mencari produk untuk kulit kering tidak harus memakai nama atau istilah produk yang tepat. Sebelumnya, pencarian kata kunci kerap gagal memahami ragam bahasa Arab dan istilah sehari-hari, sehingga hasilnya kurang relevan atau tidak muncul. Menurut angka yang disampaikan AWS untuk Oktober 2026, keterlibatan pelanggan naik 10 persen dibandingkan pencarian lama, sementara platform menangani lebih dari satu juta pencarian setiap hari.

Amazon Bedrock digunakan untuk mengolah maksud pencarian. Model Claude Haiku dari Anthropic menyusun ulang kueri, lalu Amazon OpenSearch Service menggabungkan pencocokan kata kunci dengan pencarian semantik berbasis vektor. Embedding dibuat menggunakan Amazon Titan Text Embeddings V2, dan model Cohere Rerank mengurutkan kembali hasil berdasarkan relevansi. Hasilnya juga dipertimbangkan berdasarkan ketersediaan stok dan peringkat produk.

AWS menyatakan Nice One membawa sistem ini dari konsep ke produksi dalam hitungan minggu tanpa menambah staf operasional. Secara umum, pencarian semantik membantu sistem menangkap kemiripan makna, sedangkan pencarian kata kunci mencocokkan istilah yang diketik; pendekatan gabungan dapat menangani kedua jenis pencarian tersebut.
