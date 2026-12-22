---
title: "AWS menghadirkan Claude Opus 5.6 dan Claude Sonnet 5.6 di Amazon Bedrock"
summary: "Claude Opus 5.6 dan Claude Sonnet 5.6 kini tersedia di Amazon Bedrock dan Claude Platform on AWS. AWS menyoroti peningkatan untuk pengodean, pekerjaan berbasis agen, serta pemrosesan dokumen dan gambar."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-claude-opus-5-6-and-claude-sonnet-5-6-on-aws/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T19:58:28.000Z
draft: false
sourceTitle: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6 on AWS"
categories: ["Rilis Model","Produk Baru"]
---

AWS mengumumkan Claude Opus 5.6 dan Claude Sonnet 5.6 tersedia di Amazon Bedrock serta Claude Platform on AWS untuk pekerjaan pengodean, otomatisasi berbasis agen, dan tugas profesional. Berdasarkan rilis resmi AWS (21/12), kedua model juga dapat dipadukan: Opus menangani persoalan yang lebih rumit, sementara Sonnet mengerjakan tugas-tugas yang lebih terarah.

Menurut AWS, Opus 5.6 ditujukan untuk pekerjaan kompleks, seperti menelusuri penyebab gangguan perangkat lunak dan memahami dokumen panjang. Model ini juga ditingkatkan untuk membaca gambar dan memahami tata ruang, dengan kegunaan yang disebut mencakup simulasi teknik, pengembangan 3D, serta pembuatan video melalui kode. Sonnet 5.6 ditujukan untuk pekerjaan sehari-hari seperti memperbaiki kode, meninjau laporan, dan mengolah formulir pindai atau bagan menjadi ringkasan maupun data terstruktur.

Dalam alur kerja agen, Opus dapat menyerahkan tugas terbatas—misalnya menjelajahi kode atau menjalankan pengujian—kepada Sonnet. AWS menyebut beberapa pekerjaan Sonnet dapat berjalan secara paralel. Kedua model juga mendukung pemrosesan kelompok atau batch inference, yakni menjalankan banyak permintaan secara asinkron untuk tugas yang tidak membutuhkan jawaban langsung; menurut AWS, opsi ini mendapat diskon 50 persen dibandingkan harga penggunaan sesuai permintaan.

Ada ketentuan retensi data yang perlu diperhatikan untuk Opus 5.6. Anthropic menetapkannya sebagai model yang tercakup dalam kebijakan khusus, sehingga secara bawaan prompt dan jawaban dapat disimpan hingga 30 hari dan menjalani peninjauan keselamatan oleh manusia; di Bedrock, peninjauan dilakukan personel AWS dalam lingkungan AWS. Pelanggan yang memenuhi syarat Enterprise Frontier Safeguards dapat menggunakan retensi data nol. Untuk kedua model di Bedrock, AWS juga menyediakan kontrol akses, pencatatan aktivitas, pemantauan metrik, dan perlindungan konten. Secara umum, alur kerja agen membagi pekerjaan menjadi tugas-tugas kecil yang dapat dikerjakan model berbeda sebelum hasilnya dirangkum.
