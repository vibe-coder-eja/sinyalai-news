---
title: "Google merilis EmbeddingGemma for Biomedicine untuk pencarian data kesehatan privat"
summary: "Model terbuka Google ini mengubah citra medis, catatan klinis, dan profil ekspresi gen sel tunggal menjadi representasi yang dapat dicari bersama. Model dapat dijalankan secara lokal atau luring untuk membantu pencarian, klasifikasi, dan sistem tanya jawab berbasis data kesehatan."
company: "Google"
source: "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-17T17:00:00.000Z
draft: false
sourceTitle: "Introducing EmbeddingGemma for Biomedicine"
categories: ["Fitur & Skills","Produk Baru"]
---

Google merilis EmbeddingGemma for Biomedicine pada 17/12, sebuah model terbuka untuk membantu peneliti dan pengembang mencari, mengelompokkan, serta mengklasifikasikan data kesehatan. Dalam rilis resminya, Google (17/12) menjelaskan bahwa model ini menyatukan citra medis, teks klinis, dan profil ekspresi gen sel tunggal dalam satu ruang representasi, serta dapat dijalankan di komputer lokal, server rumah sakit, atau tanpa koneksi internet. Tujuannya, data pasien dapat tetap berada di lingkungan organisasi saat dipakai untuk pencarian dan pengolahan.

Bagi tenaga kesehatan, kemampuan menghubungkan beragam jenis informasi dapat membantu saat mencari catatan atau pedoman yang berkaitan dengan suatu kasus. Model ini dirancang untuk kebutuhan tersebut, termasuk pencarian, klasifikasi, pengelompokan, dan aplikasi berbasis agen. Pengembang dapat memilih model teks saja dengan 270 juta parameter atau model teks dan gambar dengan 440 juta parameter; keduanya memakai ruang representasi berdimensi 768. Google juga menyebut model ini memiliki konteks hingga 8.192 token, sehingga dapat memproses dokumen seperti laporan radiologi atau bagian pedoman klinis dalam satu kali pemrosesan.

Menurut evaluasi yang dicantumkan Google dalam kartu model, EmbeddingGemma for Biomedicine melampaui model pembanding pada 32 dari 33 tolok ukur biomedis utama. Google juga melaporkan bahwa saat dipasangkan dengan MedGemma 2 26B A4B, sistemnya memperoleh akurasi 95 persen pada pengujian tanya jawab berbasis rekam kesehatan longitudinal sintetis dengan mengambil lima catatan teratas. Angka itu dibandingkan dengan batas atas 97,4 persen ketika semua catatan yang relevan diberikan; hasil ini berasal dari pengujian sintetis, bukan ukuran kinerja dalam praktik klinis. Google menyebut pengembang Crane AI Labs di Uganda menggunakan model tersebut untuk membuat pencarian luring bagi pedoman klinis, catatan rujukan, dan citra medis.

Secara umum, model embedding mengubah informasi menjadi rangkaian angka yang memudahkan sistem menemukan data dengan makna atau ciri yang mirip, meskipun bentuk asalnya berbeda. Jika dipakai dalam sistem pengambilan informasi untuk menghasilkan jawaban, atau RAG, model pencari memilih dokumen yang relevan untuk menjadi bahan bagi model bahasa. Dalam penggunaan klinis, hubungan ke dokumen sumber penting agar jawaban dapat ditelusuri kembali, sementara pengaturan lokal dapat membantu organisasi menjaga data tetap di infrastrukturnya.
