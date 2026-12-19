---
title: "AWS menghadirkan GLM 5.4 di Amazon Bedrock untuk tugas pemrograman"
summary: "AWS menyatakan GLM 5.4 dari Z.ai kini tersedia di Amazon Bedrock. Model ini berfokus pada pemrograman dan penalaran bertahap, menerima masukan gambar serta video, dan dapat digunakan melalui konsol, API, atau OpenCode."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T19:10:24.000Z
draft: false
sourceTitle: "Introducing GLM 5.4 on Amazon Bedrock"
categories: ["Produk Baru"]
---

Dalam rilis AWS (18/12), perusahaan menyatakan GLM 5.4, model terbaru dari Z.ai, kini tersedia di Amazon Bedrock. Pengguna dapat menjalankannya melalui layanan inferensi terkelola dengan biaya berdasarkan penggunaan token, tanpa mengelola infrastruktur penyajian model sendiri.

GLM 5.4 dirancang untuk tugas pemrograman dan penalaran bertahap. Model ini juga menerima masukan gambar dan video, kemampuan yang tidak tersedia pada GLM 5.3. Pengguna bisa mencoba model lewat konsol Amazon Bedrock, memanggilnya melalui API dari Python, atau menghubungkannya ke OpenCode untuk membantu pekerjaan pemrograman. Bagi pengembang, misalnya, model dapat digunakan untuk menyusun saran pengujian kode sebelum hasilnya ditinjau dan dicoba.

Menurut AWS, pemrosesan di Amazon Bedrock berlangsung dalam batas data AWS. Z.ai tidak memiliki akses ke perintah, jawaban, atau log pengguna, dan data tidak digunakan untuk melatih model. Namun, perlindungan ini tunduk pada deteksi penyalahgunaan dan materi pelecehan seksual terhadap anak yang khusus berlaku untuk model tersebut. Permintaan dapat dirutekan lintas wilayah AWS melalui profil inferensi Global atau profil geografis AS.

Z.ai menyebut GLM 5.4 sebagai model unggulan pertamanya yang memakai arsitektur loop transformer: blok bersama berisi 28 lapisan dijalankan dua kali agar pemrosesan kedua dapat memperbaiki hasil pertama tanpa menggandakan bobotnya. Secara umum, biaya per token berarti penggunaan dihitung berdasarkan unit-unit teks yang diproses atau dihasilkan model.
