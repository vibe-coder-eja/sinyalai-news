---
title: "Meta Adaptasi Teknik RAG dari Model Bahasa untuk Sistem Rekomendasi Iklan"
summary: "Meta (04/12) memperkenalkan Long Memory Search Modeling, teknologi machine learning yang memakai riwayat interaksi pengguna jangka panjang untuk memperbaiki rekomendasi iklan di Facebook Feed dan Reels dengan efisiensi komputasi lebih tinggi."
company: "Meta"
source: "https://engineering.fb.com/2026/12/04/ml-applications/meta-long-memory-search/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T18:56:54.000Z
draft: false
sourceTitle: "Meta Long Memory Search Modeling: How Meta Is Scaling Extended History Context for Ads Recommendation Modeling"
categories: ["Rilis Model"]
---

Berdasarkan tulisan di blog resminya, Meta (04/12) memperkenalkan Long Memory Search Modeling, teknologi machine learning yang dirancang untuk memanfaatkan riwayat interaksi pengguna dalam jangka panjang demi memperbaiki sistem rekomendasi iklan di platformnya. Pendekatan ini mengadaptasi teknik retrieval-augmented generation (RAG), yang umum dipakai pada large language model (LLM), untuk diterapkan pada rekomendasi iklan.

Selama ini, sistem rekomendasi umumnya hanya memakai riwayat terbaru pengguna (disebut pendekatan LastN) untuk menentukan iklan yang relevan. Cara tersebut sederhana, tetapi memotong riwayat yang lebih lama dan membuang pola jangka panjang, seperti kebiasaan belanja musiman atau minat yang berkembang perlahan. Meta berargumen bahwa pola-pola seperti itu membawa sinyal penting yang tidak tertangkap oleh jendela riwayat pendek.

Long Memory Search Modeling memperlakukan riwayat interaksi pengguna sebagai kumpulan dokumen yang diindeks, lalu mengambil subset kecil yang paling relevan untuk setiap permintaan iklan. Alurnya mengikuti empat tahap ala RAG: setiap permintaan iklan menghasilkan query yang memuat sinyal seperti kategori iklan dan topik minat; riwayat pengguna dipecah menjadi unit-unit yang bisa dicari; model retrieval memilih sinyal yang relevan dan beragam; dan hasilnya dipakai sebagai konteks tambahan oleh model pemeringkat iklan.

Untuk menghindari hasil pencarian yang terlalu mirip satu sama lain, Meta menambahkan mekanisme Maximal Marginal Relevance (MMR). Kandidat yang terlalu mirip dengan yang sudah terpilih akan diberi penalti, sehingga yang muncul mencakup minat terbaru, minat yang berulang, dan siklus pertimbangan yang lebih panjang. Hasilnya, menurut klaim Meta, sistem dapat menjangkau lebih banyak variasi alasan di balik ketertarikan pengguna terhadap sebuah iklan.

Dari sisi performa, Meta menyebutkan bahwa Long Memory Search Modeling memberikan kenaikan click-through rate sebesar 1% pada Facebook Feed dan Reels, serta kenaikan conversion rate sebesar 1,2%. Teknologi ini juga disebut 5 sampai 10 kali lebih efisien secara komputasi dibanding pendekatan penskalaan riwayat secara linear. Meta menyatakan teknologi ini sudah diterapkan pada sistem rekomendasi iklan dan menjadi bagian dari upaya penskalaan model yang lebih besar, termasuk model fondasi GEM yang dilatih pada skala LLM.

Secara umum, RAG adalah teknik yang awalnya populer untuk membantu model bahasa besar menjawab pertanyaan dengan menarik potongan teks relevan dari sebuah kumpulan dokumen, sehingga model tidak hanya mengandalkan pengetahuan yang sudah tertanam di dalamnya. Dengan mengadaptasi pola tersebut ke rekomendasi iklan, Meta berusaha agar sistem melihat perilaku terkini pengguna sekaligus konteks yang lebih luas dari interaksi mereka selama ini.
