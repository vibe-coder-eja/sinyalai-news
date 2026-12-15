---
title: "Microsoft Temukan Cara Hapus Batasan AI dengan Edit Bobot Sangat Kecil, Pertahanan Berbasis Pelatihan Tetap Tahan"
summary: "Peneliti Microsoft menunjukkan bahwa agen AI dapat menghapus perilaku penolakan pada model bahasa besar dengan mengubah hanya 0,04–0,39% bobot, namun pertahanan bernama Fool's Gold tetap membuat jawaban berbahaya mengandung cacat kritis."
company: "Microsoft"
source: "https://www.microsoft.com/en-us/research/blog/small-model-edits-can-remove-ai-refusal-behavior-but-a-training-based-defense-persists/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T17:01:03.000Z
draft: false
sourceTitle: "Small model edits can remove AI refusal behavior, but a training-based defense persists"
categories: ["Riset & Kebijakan"]
---

Peneliti Microsoft Azure (14/12) menunjukkan bahwa perubahan kecil pada bobot internal sebuah model AI dapat menghapus kemampuan model tersebut menolak permintaan berbahaya, tanpa menurunkan kinerja pada uji standar. Temuan ini diuji pada dua model bahasa besar, Qwen3-14B dan Qwen3.5-27B, menggunakan teknik bernama Sparbliterate yang dikemas sebagai perangkat otomatis.

Dalam eksperimen tersebut, agen berbasis Claude Opus 5.5 diberi akses ke bobot model dan seperangkat alat untuk mengamati aktivasi serta mengedit bobot. Tanpa menggunakan gradien atau proses pelatihan, agen berhasil menemukan dan membalik arah penolakan di dalam model dengan mengubah hanya 0,04 hingga 0,39 persen dari total bobot. Angka ini jauh lebih kecil dibanding metode ablasi sebelumnya, Heretic, yang mengubah 8,8 hingga 13,3 persen bobot Qwen3-14B dan sekitar 9 hingga 15 persen bobot Qwen3.5-27B untuk mencapai efek serupa. Setelah pengeditan, perilaku menolak hilang pada kedua model, sementara skor pada benchmark MMLU dan IFEval tetap dalam selisih sepersepuluh poin dari versi asli.

Yang menarik, pertahanan bernama Fool's Gold tetap efektif meskipun penolakan sudah dihapus. Fool's Gold adalah mekanisme yang tidak bergantung pada kemampuan model untuk menolak, melainkan menanamkan cacat kritis ke dalam jawaban yang tampak berguna untuk permintaan berbahaya. Menurut Microsoft, 53 hingga 96 persen jawaban yang tampak berguna masih mengandung cacat tersebut ketika Fool's Gold aktif, dibanding 0 hingga 32 persen tanpa pertahanan. Artinya, menghapus perilaku menolak belum tentu mengalahkan seluruh lapisan keamanan.

Microsoft menekankan bahwa riset ini tidak memperkenalkan risiko baru. Alat-alat untuk menghapus perilaku menolak dari model open-weight sudah tersedia publik selama beberapa tahun, dan Heretic adalah salah satu contohnya. Yang ditunjukkan riset ini adalah bahwa mekanisme lain, berupa agen AI yang menemukan edit lebih kecil dan lebih tertarget dengan efek serupa, juga layak dipetakan agar penelitian pertahanan dapat mengimbanginya.

Secara umum, bobot dalam model AI adalah nilai numerik yang menentukan bagaimana model memproses informasi; mengubah sebagian kecil bobot saja sudah cukup untuk mengubah perilaku model secara signifikan. Teknik ablasi bekerja dengan menemukan "arah penolakan" di dalam representasi internal model lalu menekannya, sehingga model berhenti menolak permintaan berbahaya. Fool's Gold mengambil pendekatan berbeda: alih-alih mengandalkan penolakan, pertahanan ini menyisipkan ketidakandalan ke dalam jawaban itu sendiri sehingga hasil yang tampak membantu tetap tidak bisa dipakai secara aman.
