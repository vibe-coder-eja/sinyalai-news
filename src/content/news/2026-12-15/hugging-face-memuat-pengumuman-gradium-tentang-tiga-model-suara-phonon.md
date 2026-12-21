---
title: "Hugging Face memuat pengumuman Gradium tentang tiga model suara Phonon"
summary: "Gradium membuka tiga model Phonon berbahasa Inggris yang dapat menghasilkan suara tanpa server atau koneksi jaringan. Model terkecil berukuran unduhan 11,5 MB; dua model mendukung suara khusus."
company: "Hugging Face"
source: "https://huggingface.co/blog/phonon-small"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T00:00:00.000Z
draft: false
sourceTitle: "Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB to 22 MB"
categories: ["Rilis Model"]
---

Gradium membuka tiga model Phonon berbahasa Inggris untuk mengubah teks menjadi suara tanpa server atau koneksi jaringan. Model terkecil berukuran unduhan 11,5 MB, lebih dari lima kali lebih kecil daripada versi sebelumnya. Dalam tulisan blognya, Hugging Face (15/12) menyampaikan pengumuman Gradium tersebut; bobot model tersedia di Hugging Face Hub.

Pilihannya mencakup Phonon 4,5 juta parameter dengan sembilan suara bawaan, serta versi 6,8 juta dan 13 juta parameter yang mendukung suara khusus. Suara khusus bisa dirancang dari deskripsi teks atau dibuat dengan meniru rekaman singkat melalui Gradium Studio. Gradium menyebut model-model kecil ini ditujukan antara lain untuk mikrokontroler, perangkat pakai, mobil, peramban, dan ponsel lama.

Menurut hasil pengujian yang dilaporkan Gradium, Phonon 13 juta memiliki tingkat kesalahan kata 1,83 persen saat membaca kalimat sulit yang memuat angka, tanggal, mata uang, singkatan, dan nama. Sebagai pembanding, Phonon 31 juta sebelumnya mencatat 2,08 persen. Dalam uji dengar buta yang juga dilakukan Gradium, pendengar memilih versi 13 juta dalam 89 dari 152 perbandingan langsung.

Model-model tersebut menggunakan lisensi CC BY-NC 4.0, yang mengizinkan penggunaan untuk penelitian dan keperluan nonkomersial. Secara umum, pemrosesan langsung di perangkat mengurangi kebutuhan untuk mengirim teks ke server; ukuran model ikut menentukan perangkat mana yang mampu menjalankannya.
