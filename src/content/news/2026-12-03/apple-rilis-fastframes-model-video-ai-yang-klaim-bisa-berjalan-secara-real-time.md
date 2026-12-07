---
title: "Apple Rilis FastFrames, Model Video AI yang Klaim Bisa Berjalan Secara Real-Time"
summary: "Apple (03/12) memperkenalkan FastFrames, keluarga model difusi video autoregresif yang dirancang untuk menghasilkan gambar bergerak dengan latensi rendah. Versi 1,3 miliar parameternya diklaim mencapai 36 milidetik per bingkai pada satu GPU B200."
company: "Apple"
source: "https://machinelearning.apple.com/research/fastframes-video-generation"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T00:00:00.000Z
draft: false
sourceTitle: "FastFrames: Video Generation at Interactive Latency"
categories: ["Riset & Kebijakan"]
---

Apple (03/12) memperkenalkan FastFrames, keluarga model difusi video yang dirancang agar bisa menghasilkan gambar bergerak dalam hitungan milidetik. Riset ini dipublikasikan lewat halaman Machine Learning Research milik Apple dan ditulis bersama oleh Gene Chou, Guandao Yang, dan tim peneliti lain dari perusahaan tersebut.

Model video generatif pada umumnya bekerja dengan cara memprediksi bingkai demi bingkai secara berurutan, lalu menyusunnya menjadi klip pendek. Masalahnya, proses itu biasanya memakan waktu beberapa detik untuk satu klip, sehingga sulit dipakai dalam aplikasi yang butuh respons cepat, seperti permainan, simulasi, atau pratinjau kamera yang mengikuti gerakan pengguna. FastFrames mencoba menutup celah itu dengan tetap memakai pendekatan autoregresif, tetapi memangkas bagian-bagian yang selama ini dianggap tidak bisa dikompresi.

Dalam tulisannya, tim Apple menelusuri rantai kerja model video terkini dan menemukan bahwa komponen seperti VAE decoding dan pembaruan KV cache ternyata menyumbang lebih dari separuh waktu pemrosesan. VAE decoder adalah bagian yang menerjemahkan representasi internal model menjadi piksel gambar, sedangkan KV cache adalah memori singkat yang menyimpan perhitungan sebelumnya agar model tidak mengulang kerja dari nol. Kedua komponen itu sering dianggap sebagai detail teknis yang tidak bisa disentuh, padahal kontribusinya terhadap total waktu cukup besar. FastFrames mengganti keduanya dengan versi yang lebih ringan.

Hasilnya, varian 1,3 miliar parameter dari FastFrames diklaim mampu menghasilkan satu bingkai dalam 36 milidetik, atau sekitar 28 respons per detik, pada satu GPU B200. Angka itu disebut setara dengan kualitas model referensi yang hampir delapan kali lebih lambat. Varian yang lebih besar, 14 miliar parameter, berjalan pada delapan GPU B200 sekaligus dengan 45 milidetik per bingkai atau 22 respons per detik, dan menurut Apple menghasilkan kualitas visual yang lebih realistis. Angka-angka tersebut merupakan klaim perusahaan, bukan hasil pengujian independen.

Apple juga menunjukkan dua contoh pemakaian: generasi video yang dikontrol oleh arah kamera dan generasi video yang mengikuti aturan fisika sederhana. Kedua kasus itu biasanya dipakai dalam prototyping game dan simulasi, di mana desainer ingin melihat hasil perubahan parameter secara langsung, bukan menunggu render beberapa detik.

Secara umum, istilah latensi interaktif merujuk pada jeda waktu yang cukup pendek sehingga pengguna merasa sistem merespons secara langsung, biasanya di bawah sekitar 50 milidetik untuk satu bingkai. Mencapai angka itu pada model video berarti pengguna bisa mengubah arah kamera atau parameter fisika dan melihat hasilnya hampir seketika, sesuatu yang sebelumnya hanya mungkin pada pratinjaunya grafis tradisional, bukan pada model generatif.
