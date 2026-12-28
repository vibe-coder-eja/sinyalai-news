---
title: "AWS dan TrendAI mengoptimalkan LLM keamanan siber untuk konteks panjang"
summary: "AWS melaporkan bahwa kerja sama dengan TrendAI meningkatkan kemampuan deteksi model keamanan siber dan menurunkan latensi P95 di us-east-1 dari 214 detik menjadi 25 detik."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/cyber-security-llm-training-and-long-context-inference-at-trendai/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T18:57:41.000Z
sitePublishedAt: 2026-12-28T15:06:16.312Z
edition: {"date":"2026-12-28","name":"malam"}
fromReleaseArchive: true
draft: false
sourceTitle: "Cyber security LLM training and long-context inference at TrendAI"
categories: ["Riset & Kebijakan"]
---

Dalam tulisan bersama TrendAI, AWS (21/12) menjelaskan upaya memperbaiki model bahasa besar (LLM) untuk analisis keamanan siber. Dengan mengembangkan kemampuan penalaran model dan mengoptimalkan pemrosesan masukan panjang, tim melaporkan latensi P95 turun dari 214 detik menjadi 25 detik di us-east-1, sementara deteksi meningkat pada setiap tugas yang dievaluasi. Angka tersebut merupakan hasil yang disampaikan oleh perusahaan.

Model yang dikembangkan TrendAI digunakan dalam solusi deteksi di platform TrendAI Vision One. Model ini dirancang untuk menelaah telemetri keamanan, yakni data aktivitas dari perangkat dan sistem yang dapat membantu menunjukkan apa yang sedang terjadi di jaringan. TrendAI memilih menyesuaikan model berukuran lebih kecil agar sesuai dengan format data dan alur deteksinya, termasuk masukan yang dapat mencapai 256 ribu token.

Salah satu tantangannya adalah memastikan model menimbang bukti secara menyeluruh, bukan terpaku pada satu tanda yang tampak mencurigakan. Misalnya, perintah PowerShell yang disamarkan bisa terlihat berbahaya, tetapi proses induk, jadwal, dan perangkat tujuan dapat menunjukkan bahwa itu bagian dari pekerjaan rutin tim TI. Jika konteks tersebut terlewat, sistem bisa memunculkan alarm palsu dan menyita waktu analis. Karena itu, pelatihan model diarahkan untuk menghasilkan penilaian yang lebih berlandaskan bukti dan penjelasan yang dapat ditinjau oleh analis.

Tantangan lainnya adalah menjaga kecepatan pemrosesan ketika panjang masukan berubah-ubah. AWS menyebut timnya mendampingi TrendAI dalam dua bidang: pelatihan, data, dan evaluasi; serta optimasi inferensi, yaitu proses ketika model mengolah masukan untuk menghasilkan jawaban. Secara umum, P95 menunjukkan batas waktu yang mencakup 95 persen permintaan dalam pengukuran, bukan waktu rata-rata. Token adalah satuan pemrosesan teks oleh model; satu kata dapat terdiri dari satu atau beberapa token, sehingga jumlah token tidak selalu sama dengan jumlah kata.
