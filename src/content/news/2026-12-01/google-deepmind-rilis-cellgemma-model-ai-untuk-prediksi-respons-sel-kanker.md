---
title: "Google DeepMind Rilis CellGemma, Model AI untuk Prediksi Respons Sel Kanker terhadap Obat"
summary: "Google DeepMind (01/12) memperkenalkan CellGemma, model fondasi terbuka yang memprediksi bagaimana sel manusia bereaksi terhadap kandidat obat. Dalam uji kolaborasi dengan mitra akademis, prediksinya berhasil menemukan obat yang membuat sel tumor resisten menjadi sensitif terhadap imunoterapi CAR T."
company: "Google"
source: "https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T17:01:46.000Z
draft: false
sourceTitle: "CellGemma: Predicting cell responses to help accelerate cancer research"
categories: ["Riset & Kebijakan"]
---

Google DeepMind (01/12) memperkenalkan CellGemma, model fondasi terbuka yang dirancang untuk memprediksi bagaimana sel manusia bereaksi terhadap kandidat obat. Model ini membantu peneliti menyaring ribuan obat dan target gen secara virtual, sehingga prioritas strategi pengobatan bisa ditentukan sebelum masuk ke tahap laboratorium.

Dalam kolaborasi dengan mitra akademis, prediksi CellGemma sudah diuji langsung di laboratorium. Hasilnya, peneliti berhasil mengidentifikasi obat-obat kandidat yang membuat sel tumor yang sebelumnya resisten menjadi sensitif terhadap imunoterapi CAR T. Temuan ini telah diverifikasi secara eksperimental di laboratorium.

CellGemma dibangun di atas arsitektur Gemma 4 E4B dan dilatih menggunakan lebih dari 564 juta data sel. Model ini memprediksi respons sel terhadap empat jenis intervensi biologis utama: obat kimiawi, pengeditan gen, sinyal imun, serta data pengobatan dari pasien. Keunggulan teknisnya, CellGemma hanya membutuhkan satu workstation GPU modern untuk menjalankan penyaringan virtual berskala besar secara cepat dan privat, tanpa harus mengandalkan kluster komputasi awan yang mahal.

Secara desain, CellGemma membedakan dirinya dari model bahasa standar dengan memperlakukan setiap gen manusia sebagai satu unit utuh, bukan memotongnya menjadi kepingan kecil. Model ini juga dilengkapi konteks biologis mendalam, termasuk struktur molekuler untuk obat kimia dan jaringan protein lokal untuk target gen. Hasilnya, CellGemma mampu menangkap sekitar 50% lebih banyak sinyal biologis nyata dibanding rata-rata statistik sederhana, dan menjadi satu-satunya model dalam studi internal yang mengalahkan rata-rata populasi di 32 evaluasi pembanding.

Pada uji tantang onkologi, peneliti menggunakan CellGemma untuk menjalankan lebih dari satu juta simulasi virtual, mencakup penyaringan genomik terhadap hampir 20.000 gen manusia dan penyaringan kimia terhadap 15.000 obat. Tujuannya adalah menemukan cara meningkatkan ekspresi antigen GPNMB pada permukaan sel tumor agar bisa dikenali oleh sel CAR T. Prediksi model lalu diuji pada lini sel kanker tiroid dengan kadar GPNMB rendah, dan beberapa obat kandidat menunjukkan hasil yang menjanjikan.

Secara umum, imunoterapi CAR T adalah metode yang merekayasa sel imun pasien untuk mengenali dan menyerang sel kanker berdasarkan penanda permukaan tertentu. Tantangan utamanya adalah sel tumor yang tidak cukup mengekspresikan penanda tersebut menjadi sulit diserang, sehingga pendekatan seperti yang ditawarkan CellGemma dapat membantu menemukan kombinasi obat yang membuka jalan bagi terapi ini di jenis kanker yang sebelumnya sulit dijangkau.
