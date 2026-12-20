---
title: "Hugging Face menguji instruksi bahasa Arab pada NVIDIA Nemotron 3.5 Transcribe"
summary: "Pada 6.189 klip uji bahasa Arab, instruksi berbahasa Arab berkaitan dengan tingkat kesalahan transkripsi yang lebih rendah. Namun, perbandingan awal juga mengubah susunan kata instruksi, sehingga pengujian lanjutan diperlukan untuk membedakan pengaruh bahasa dan isi."
company: "Hugging Face"
source: "https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T05:00:13.000Z
draft: false
sourceTitle: "Arabic ASR with NVIDIA Nemotron 3.5 Transcribe: Why the Prompt Language Matters"
categories: ["Rilis Model"]
---

Hugging Face menguji pengaruh bahasa instruksi terhadap NVIDIA Nemotron 3.5 Transcribe, model pengenal ucapan otomatis atau ASR. Dalam tulisan resminya, Hugging Face (18/12) melaporkan bahwa pada 6.189 klip uji SADA, tingkat kesalahan kata dengan instruksi bahasa Arab 11,28 poin persentase lebih rendah dibanding dengan instruksi bahasa Inggris, atau turun 19,9 persen secara relatif. Namun, kedua instruksi itu juga berbeda susunan dan pilihan katanya, sehingga perbandingan awal tidak menunjukkan pengaruh bahasa saja.

Perbedaan hasil terlihat pada aksara transkrip. Keluaran yang sebagian besar memakai aksara non-Arab berkurang dari 2.317 klip dengan instruksi Inggris menjadi 422 klip dengan instruksi Arab. Pada 1.900 klip, keluaran beralih dari aksara non-Arab ke aksara Arab; menurut analisis Hugging Face, perubahan ini menyumbang sebagian besar penurunan tingkat kesalahan. Bagi orang yang perlu membaca kembali percakapan, transkrip dengan aksara yang sesuai lebih mudah digunakan.

Dalam pengujian lanjutan, Hugging Face menerjemahkan isi kedua instruksi ke bahasa lainnya untuk membandingkan pengaruh bahasa dan rumusan. Dengan isi instruksi pertama, beralih ke bahasa Arab menurunkan tingkat kesalahan 10,47 poin; dengan isi instruksi kedua, penurunannya 5,90 poin. Perbandingan pada enam set uji yang mencakup SADA juga menunjukkan tingkat kesalahan lebih rendah dengan instruksi Arab, tetapi pengujian berbahasa Inggris dan Arab menggunakan perangkat keras berbeda.

Secara umum, instruksi teks dapat memengaruhi bentuk keluaran model pengenal ucapan, misalnya apakah transkrip mengikuti ucapan apa adanya atau memakai format tertentu. Tingkat kesalahan kata mengukur perbedaan transkrip model dengan teks acuan, termasuk kata yang keliru, terlewat, atau ditambahkan.
