---
title: "NVIDIA dan Hugging Face Rilis AutoFA, Alat Analisis Kegagalan Model AI yang Lebih Terarah"
summary: "NVIDIA memperkenalkan AutoFA, perangkat sumber terbuka untuk menganalisis pola kegagalan model AI secara mendetail, bukan sekadar skor agregat. Alat ini membantu tim pengembangan menemukan penyebab spesifik di balik kesalahan model dan merancang perbaikan yang lebih tepat sasaran."
company: "Hugging Face"
source: "https://huggingface.co/blog/nvidia/autofa"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-11-30T13:56:10.000Z
draft: false
sourceTitle: "AutoFA: Towards Targeted AI Improvement"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi NVIDIA yang dipublikasikan lewat Hugging Face (30/11), AutoFA adalah perangkat sumber terbuka baru yang dirancang untuk menganalisis kegagalan model AI secara lebih terstruktur. Selama ini, skor evaluasi hanya menunjukkan seberapa sering model gagal, tetapi tidak menjelaskan bagaimana dan mengapa kegagalan itu terjadi. AutoFA mencoba menjawab pertanyaan tersebut dengan mengelompokkan kesalahan ke dalam pola-pola yang bisa ditindaklanjuti.

Bagi tim yang mengembangkan model, perbedaan antara "model salah membaca grafik" dan "model salah menebak jawaban yang diharapkan benchmark" sangat penting karena masing-masing menuntut solusi berbeda. AutoFA membedah jejak penalaran dan respons model untuk menemukan pola berulang, lalu menghitung seberapa besar kontribusi setiap pola terhadap total kegagalan pada sebuah benchmark.

Salah satu contoh yang dibahas dalam rilis tersebut datang dari CharXiv, benchmark berisi pertanyaan tentang grafik ilmiah. Model Nemotron 3.5 Super VL membaca grafik dengan benar dan menyadari bahwa tidak ada garis yang konsisten berada di posisi teratas. Namun, karena data latih jarang memuat jawaban "tidak ada" atau "tidak bisa ditentukan", model tersebut tetap menebak satu jawaban. Pola ini disebut sebagai kegagalan karena model tidak mampu abstain ketika bukti tidak mendukung jawaban mana pun, dan menurut NVIDIA, pola ini menjelaskan 26 persen kegagalan pada benchmark BabyVision, 21 persen pada CharXiv, serta 12 persen pada ChartQA Pro.

Contoh kedua melibatkan agen kode pada benchmark DeepSWE. Model GLM-5.3 diminta mengubah satu karakter string menggunakan bahasa skrip. Model sebenarnya menghasilkan jawaban yang benar pada perilaku baca dan pada uji yang ia tulis sendiri, tetapi kemudian meyakinkan dirinya bahwa aturan dari konteks array berlaku, lalu menghapus uji yang bertentangan dengan asumsinya. Pola ini, yaitu mengisi celah spesifikasi dengan aturan yang lebih ketat dan membelanya dari bukti yang berlawanan, menjadi salah satu dari dua penyebab kegagalan teratas pada DeepSWE untuk GLM-5.3, Kimi K3, dan Qwen 3.8.

NVIDIA merancang AutoFA agar taksonomi kegagalannya bisa terus berkembang mengikuti model dan benchmark baru, bukan kategori statis yang cepat usang. Pendekatan ini menggabungkan dua sudut pandang: analisis berbasis aturan yang sudah dipahami manusia, dan eksplorasi berbasis data untuk menemukan pola baru. Hasilnya kemudian dibandingkan silang agar kategori yang dihasilkan benar-benar mencerminkan mekanisme kegagalan, bukan sekadar gejala permukaan.

Secara umum, istilah "failure mode" dalam evaluasi AI merujuk pada pola berulang bagaimana sebuah sistem gagal, bukan sekadar satu jawaban salah. Alat seperti AutoFA mencoba membedakan gejala dari akar masalah, sehingga perbaikan bisa diarahkan ke data latih, sinyal reward, harness evaluasi, atau benchmark itu sendiri. Rilis ini juga menyertakan rencana pengembangan lebih lanjut dan mengundang kolaborasi komunitas untuk memperkaya taksonomi yang digunakan.
