---
title: "AWS menjelaskan Trust in Depth untuk mengatur kewenangan agen AI"
summary: "AWS memaparkan kerangka Trust in Depth untuk mengatur akses, identitas, batas tindakan, dan pengamatan terhadap agen AI. Contoh pemesanan ulang tiket menunjukkan cara AWS Greenlight dan AWS IAM for agents membantu menerapkan kendali tersebut."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/trust-in-depth-at-work-let-agents-do-more-on-your-terms/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-16T16:43:51.000Z
draft: false
sourceTitle: "Trust in Depth at work: Let agents do more, on your terms"
categories: ["Fitur & Skills"]
---

AWS menjelaskan kerangka Trust in Depth untuk membantu perusahaan memberi agen AI kewenangan kerja dengan batas yang jelas. Dalam blog resminya, AWS (16/12) memakai contoh agen maskapai yang mengatur ulang penerbangan keluarga untuk menerangkan peran AWS Greenlight dan AWS IAM for agents. Keduanya disebut sebagai bagian dari upaya mengendalikan tindakan agen saat menjalankan tugas bagi perusahaan.

Agen AI biasanya bekerja melalui rangkaian langkah: melakukan tindakan, melihat hasilnya, lalu menentukan langkah berikutnya. Karena satu tugas dapat melibatkan banyak langkah dan jalur yang berbeda, kesalahan kecil bisa berujung pada masalah yang sulit dibatalkan. AWS memberi ilustrasi bahwa jika tiap langkah benar 99,9 persen dan tidak ada kesalahan yang tertangkap, tugas 1.000 langkah hanya akan selesai dengan benar sekitar 37 persen.

Dalam contoh maskapai, sebuah keluarga dengan dua anak, termasuk bayi, perlu pindah penerbangan. Mereka harus berada di pesawat yang sama, sementara kebutuhan tempat duduk bersama, bagasi, manfaat keanggotaan, dan lama transit juga perlu diperhitungkan. Jika agen membatalkan pemesanan lama sebelum pemesanan baru dipastikan, keluarga itu bisa kehilangan tempat. AWS Greenlight, yang masih dalam versi pratinjau, menggunakan AI untuk menyusun rancangan aturan dari prosedur dan standar keamanan maskapai, lalu memakai penalaran otomatis untuk memeriksa apakah aturan tersebut tetap berlaku dalam berbagai kemungkinan tindakan. Dalam contoh ini, layanan itu menyarankan agar pemesanan lama tidak dibatalkan sebelum semua penumpang dipastikan mendapat tempat di penerbangan baru. Tim maskapai dapat meninjau skenario dan tindakan yang akan dicegah sebelum menerima aturan tersebut.

Trust in Depth mencakup empat hal: menentukan cakupan akses dan aturan agen, mengaitkan tindakan dengan identitas agen serta pihak yang memberinya wewenang, menegakkan batas di luar agen, dan mengamati tindakan agen. AWS IAM for agents, yang juga masih dalam versi pratinjau, memberikan setiap agen identitas yang dapat diverifikasi saat dijalankan. Perusahaan dapat menggunakan peran dan kebijakan IAM yang sudah dimiliki untuk membatasi akses agen tertentu.

Tidak semua kebutuhan bisa dirumuskan sebagai aturan tegas. Syarat agar bayi duduk bersama orang tua dapat dibuat spesifik, sedangkan cara menghadapi penumpang yang kesal tetap membutuhkan evaluasi dan pertimbangan manusia. Secara umum, penalaran otomatis memeriksa aturan menggunakan logika matematika; pendekatan ini dapat membantu menemukan konflik aturan, tetapi tidak menggantikan penilaian manusia untuk hal-hal yang sulit didefinisikan secara pasti.
