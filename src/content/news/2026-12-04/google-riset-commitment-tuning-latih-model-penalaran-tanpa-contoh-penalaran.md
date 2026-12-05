---
title: "Google Riset Commitment Tuning: Latih Model Penalaran Tanpa Contoh Penalaran Berlabel"
summary: "Google (04/12) memperkenalkan commitment tuning, metode pasca-pelatihan yang menyatukan dua pendekatan utama (SFT dan RLVR) lewat satu parameter bernama commitment. Dengan parameter ini, model penalaran dapat dilatih hanya dari pasangan pertanyaan-jawaban, tanpa memerlukan jejak penalaran berlabel."
company: "Google"
source: "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T16:05:12.000Z
draft: false
sourceTitle: "Commitment tuning: Training reasoning models without annotated rationales"
categories: ["Rilis Model"]
---

Google (04/12) memperkenalkan metode pasca-pelatihan baru bernama commitment tuning, yang diklaim dapat melatih model penalaran hanya dari pasangan pertanyaan dan jawaban, tanpa memerlukan jejak penalaran berlabel. Dalam tulisan di blog risetnya, tim Google Cloud yang terdiri dari Software Engineer Chu-Cheng Lin dan Senior Engineering Director Eugene Ie menjelaskan bahwa pendekatan ini menyatukan dua pendekatan standar—supervised fine-tuning (SFT) dan reinforcement learning from verifiable rewards (RLVR)—melalui satu parameter bernama commitment.

Selama ini, alur umum untuk melatih model penalaran terdiri dari dua tahap. Tahap pertama, model dilatih lewat SFT pada contoh penalaran berlabel agar mampu berpikir langkah demi langkah. Tahap kedua, RLVR digunakan untuk meningkatkan akurasi jawaban. Metode ini efektif, tetapi memiliki prasyarat: harus tersedia jejak penalaran yang bersih. Jika tidak ada, tahap pertama tidak punya bahan untuk dipelajari, dan RLVR saja sering mandek ketika model hampir tidak pernah menjawab benar di awal. Masalah ini makin besar ketika pelatihan merambah ke domain seperti robotika, kontrol lintas-modal, dan sains, di mana jejak penalaran sulit ditulis dalam bahasa alami dan sulit diberi label.

Commitment tuning menjawab keterbatasan itu lewat keluarga fungsi rugi baru bernama JQ losses, yang dibangun di atas logaritma Tsallis. Fungsi rugi ini dikendalikan oleh satu parameter skalar q dengan nilai antara 0 dan 1. Pada q = 0, fungsi rugi berperilaku seperti RLVR; pada q = 1, fungsi rugi menyerupai SFT. Yang berubah di sepanjang sumbu ini adalah faktor penguatan per-contoh: semakin tinggi nilai q, semakin kuat tarikan gradien pada contoh yang sedang gagal dijawab model. Dengan kata lain, model ditarik paling keras pada pertanyaan-pertanyaan yang saat ini dianggap sulit.

Menurut tim peneliti, parameter commitment juga menjelaskan mengapa alur SFT lalu RLVR selama ini dianggap baku. Commitment tinggi membantu model lepas dari kondisi cold start—yakni saat model hampir tidak pernah menjawab benar—dengan cepat, tetapi rentan menghafalkan noise pada label. Commitment rendah lebih tahan terhadap label berisik, tetapi lambat lepas dari cold start. Karena itulah SFT dijalankan lebih dulu dengan commitment tinggi, lalu RLVR dengan commitment rendah. Jika urutannya dibalik, model akan mandek di awal dan kemudian rentan menghafalkan kesalahan.

Secara umum, istilah cold start merujuk pada situasi ketika model hampir tidak pernah menghasilkan jawaban benar di awal pelatihan, sehingga sinyal pembaruan bobot terlalu lemah untuk mendorong perbaikan. Commitment tuning dirancang untuk mengatasi kondisi ini dengan memperkuat sinyal pada contoh yang sulit, sehingga model bisa mulai belajar dari sekadar pasangan pertanyaan-jawaban. Pendekatan ini diuji pada tugas penalaran teks, tetapi dirancang agar dapat diterapkan pula pada domain yang lebih menantang, seperti robotika dan sains, di mana jejak penalaran sulit diberi label.
