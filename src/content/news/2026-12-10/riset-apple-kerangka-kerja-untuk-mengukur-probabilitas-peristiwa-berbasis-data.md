---
title: "Riset Apple: Kerangka Kerja untuk Mengukur Probabilitas Peristiwa Berbasis Data"
summary: "Apple mempublikasikan riset yang merangkum berbagai masalah estimasi probabilitas dalam pembelajaran mesin ke dalam satu kerangka kerja, termasuk cara mengukur kesalahan model pada data uji."
company: "Apple"
source: "https://machinelearning.apple.com/research/unified-framework-probability-estimation"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T00:00:00.000Z
draft: false
sourceTitle: "A Unified Framework for Probability Estimation of Data-Dependent Events"
categories: ["Riset & Kebijakan"]
---

Berdasarkan rilis resmi Apple (10/12), tim riset machine learning perusahaan mempublikasikan makalah berjudul "A Unified Framework for Probability Estimation of Data-Dependent Events". Penelitian ini berupaya menyatukan beragam persoalan klasik dalam statistik dan pembelajaran mesin ke dalam satu rumusan matematis yang sama, sehingga para peneliti dapat membandingkan dan menganalisisnya dengan cara yang konsisten.

Inti persoalan yang diteliti adalah bagaimana memperkirakan peluang suatu peristiwa terjadi pada sebuah distribusi data yang tidak diketahui, ketika peristiwa tersebut justru ditentukan oleh sampel data yang sama. Dalam istilah teknis, peneliti ingin menaksir nilai D(G(S)), yaitu probabilitas yang diberikan distribusi D pada peristiwa yang dibentuk oleh pemetaan G dari sampel S. Algoritme yang dipakai hanya mengetahui G dan S, tanpa akses ke sampel tambahan dari D. Rumusan ini ternyata cukup luas untuk mencakup beberapa masalah yang selama ini ditangani secara terpisah, seperti memperkirakan massa data yang hilang (missing mass), menaksir kesalahan model pada data uji, dan persoalan pada adaptive data analysis serta post-selection inference, yaitu analisis statistik yang dilakukan setelah data dipilih berdasarkan kriteria tertentu.

Peneliti Apple kemudian membandingkan dua pendekatan klasik. Pendekatan pertama adalah plug-in empiris, yang langsung menghitung proporsi peristiwa pada sampel; pendekatan kedua adalah leave-one-out, yang meniru estimator Good-Turing, sebuah metode terkenal untuk menaksir probabilitas kemunculan peristiwa yang belum pernah diamati. Hasil analisis menunjukkan bahwa estimator leave-one-out bekerja akurat ketika pemetaan G bersifat stabil terhadap penghapusan satu titik data, misalnya saat G hanya melihat lingkungan sekitar sampel atau himpunan yang ditembus oleh sampel.

Aplikasi utama makalah ini adalah pada situasi di mana sebuah prediktor menggabungkan pengklasifikasi dasar dengan pengecualian yang dihafal, pola yang umum dijumpai baik dalam teori maupun praktik. Dalam kasus tersebut, estimator empiris selalu bernilai nol dan leave-one-out bisa gagal. Peneliti merumuskan masalah adaptive missing mass estimation dan mengusulkan estimator hibrida berupa Good-Turing yang dibatasi pada wilayah kesalahan yang dipilih oleh sampel itu sendiri. Mereka juga menunjukkan bahwa generalisasi pengklasifikasi dasar saja tidak menjamin akurasi estimator ini, lalu menurunkan dua batas kesalahan: satu berdasarkan dimensi VC dari kemungkinan wilayah kesalahan, dan satu lagi berdasarkan mutual information antara wilayah terpilih dengan sampel.

Secara umum, istilah missing mass merujuk pada total probabilitas peristiwa yang muncul di distribusi asli tetapi tidak terwakili dalam sampel yang diamati, sehingga keberadaannya harus ditaksir. Konsep leave-one-out sendiri berarti mengulang perhitungan dengan membuang satu titik data demi satu, lalu menggabungkan hasilnya untuk memperoleh estimasi yang lebih stabil. Pendekatan seperti ini lazim dipakai ketika data uji terbatas dan peneliti ingin tahu seberapa besar kesalahan yang dapat diharapkan dari sebuah model tanpa harus mengumpulkan sampel baru.
