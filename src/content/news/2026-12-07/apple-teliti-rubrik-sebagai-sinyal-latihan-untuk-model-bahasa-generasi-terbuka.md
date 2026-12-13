---
title: "Apple Teliti Rubrik sebagai Sinyal Latihan untuk Model Bahasa Generasi Terbuka"
summary: "Riset Apple (07/12) memperkenalkan RuPI, metode self-distillation yang memakai rubrik sebagai privileged information untuk melatih model bahasa pada tugas generasi terbuka, dan menunjukkan hasil lebih baik dibanding pendekatan reinforcement learning berbasis rubrik."
company: "Apple"
source: "https://machinelearning.apple.com/research/rubrics-privileged-information"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T00:00:00.000Z
draft: false
sourceTitle: "Rubrics as Privileged Information for Open-Ended Generation"
categories: ["Riset & Kebijakan"]
---

Riset terbaru dari Apple (07/12) memperkenalkan metode pelatihan model bahasa yang disebut RuPI, singkatan dari Rubrics as Privileged Information. Dalam makalah yang dipresentasikan di konferensi EACL tersebut, tim peneliti Apple menunjukkan bahwa rubrik—daftar kriteria penilaian yang biasanya dipakai manusia untuk menilai kualitas jawaban—bisa dipakai sebagai sinyal pelatihan yang lebih kaya dibanding satu jawaban referensi yang lazim digunakan pada teknik self-distillation.

Selama ini, on-policy self-distillation (OPSD) bekerja dengan baik di ranah yang jawabannya bisa diverifikasi, seperti matematika, karena ada jawaban benar yang tegas. Untuk tugas generasi terbuka—misalnya menjawab pertanyaan kesehatan secara bebas—pendekatan itu menurut Apple jadi kurang cocok, karena satu jawaban referensi hanyalah salah satu dari banyak jawaban yang sama-sama valid. Tim Apple lalu mengusulkan agar rubrik dipakai sebagai informasi istimewa yang membimbing model tanpa memaksanya meniru satu jawaban tertentu.

Dalam eksperimennya, Apple membandingkan RuPI dengan dua pendekatan lain: rubric-as-reward reinforcement learning (RaR RL), yang memakai rubrik sebagai hadiah skalar, serta distillation berbasis satu jawaban referensi. Pengujian dilakukan pada benchmark HealthBench, yang menilai jawaban terbuka di bidang kesehatan menggunakan rubrik buatan dokter, dengan model dari keluarga Qwen dan Llama. Menurut Apple, RuPI mengungguli RaR RL hingga selisih skor absolut +0,10 dan mengalahkan distillation berbasis jawaban referensi sebesar +0,034 hingga +0,079 pada tiga model yang diuji dengan resep dan arah regularisasi KL yang sama.

Apple juga menguji temuan ini di luar domain kesehatan dengan melatih pada korpus RubricHub Science dan mengevaluasi pada ResearchQA. Hasilnya, RuPI mencapai 66,6 persen, dibanding 64,2 persen untuk distillation jawaban referensi dan 57,6 persen untuk RaR RL. Angka-angka ini merupakan klaim perusahaan berdasarkan eksperimen internal mereka.

Secara umum, self-distillation adalah teknik di mana sebuah model belajar dari keluarannya sendiri yang dinilai oleh versi dirinya yang berperan sebagai pengajar. Istilah privileged information merujuk pada informasi tambahan yang hanya tersedia saat pelatihan, bukan saat model dipakai pengguna. Dengan memakai rubrik—yang mencantumkan aspek-aspek kualitas seperti ketepatan, kelengkapan, dan kejelasan—sebagai sinyal latihan, model mendapat umpan balik yang lebih terstruktur dibanding sekadar skor angka, sehingga bisa belajar menghasilkan jawaban terbuka yang bervariasi namun tetap memenuhi kriteria kualitas yang diharapkan.
