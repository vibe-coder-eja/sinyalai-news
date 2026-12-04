---
title: "Google Rilis MedGemma 2, Model AI Kesehatan Terbuka dengan Kemampuan Memanggil Alat Medis"
summary: "Google mengumumkan ketersediaan umum MedGemma 2, model AI terbuka untuk pengembang kesehatan yang dibangun di atas Gemma 4. Model ini hadir dalam dua ukuran dan menambahkan kemampuan memanggil alat medis serta merujuk sumber klinis."
company: "Google"
source: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T17:11:00.000Z
draft: false
sourceTitle: "Introducing MedGemma 2: Our most capable open model for health AI developers"
categories: ["Rilis Model","Produk Baru"]
---

Berdasarkan tulisan di blog Google Research (03/12), Google mengumumkan ketersediaan umum MedGemma 2, model terbuka terbaru mereka yang dirancang khusus untuk pengembang aplikasi kecerdasan buatan di bidang kesehatan. MedGemma 2 dibangun di atas Gemma 4 dan melangkah lebih jauh dari generasi sebelumnya yang hanya mampu menjawab pertanyaan sederhana, kini membantu pengembang membangun alur kerja yang lebih kompleks dengan dukungan alat medis bawaan.

MedGemma 2 menerima masukan multimodal dan menghasilkan keluaran berupa teks. Google menyediakan model ini dalam dua ukuran agar bisa menyesuaikan dengan kebutuhan infrastruktur yang beragam. Versi 26B MoE (Mixture-of-Experts) memiliki 26 miliar parameter, tetapi hanya mengaktifkan 4 miliar parameter untuk setiap token yang diproses. Versi ini ditujukan untuk dijalankan di server rumah sakit lokal, private cloud, atau Virtual Private Cloud. Versi kedua, E4B (Effective 4-billion-parameter), dirancang untuk perangkat bergerak dan workstation offline di klinik dengan sumber daya terbatas.

Salah satu pembaruan utama MedGemma 2 adalah kemampuan memanggil alat secara native. Artinya, model dapat mengenali kapan informasi tambahan dibutuhkan, lalu memanggil alat yang sesuai dan memproses hasilnya dalam satu atau beberapa putaran percakapan. Google menjelaskan bahwa kemampuan ini menjadikan MedGemma 2 sebagai tulang punggung penalaran dan orkestrasi untuk agen klinis. Dalam evaluasi internal pada beberapa alur kerja perwakilan, model menunjukkan peningkatan akurasi dibanding Gemma 4, misalnya pada benchmark MedAgentBench untuk pencarian informasi multi-langkah di catatan kesehatan elektronik, serta AgentEHR untuk pembuatan kueri SQL. Pada benchmark MedCalc-Bench yang menguji perhitungan klinis, versi E4B disebut mengalami peningkatan akurasi relatif sebesar 56 persen dibanding Gemma 4.

MedGemma 2 juga dilatih untuk merujuk jawaban ke sumber yang diberikan, seperti pedoman institusi atau literatur biomedis, sehingga klinisi dapat memverifikasi respons terhadap sumber aslinya. Google melaporkan peningkatan akurasi grounding sebesar 5 persen untuk versi 26B MoE dan 11 persen untuk versi E4B pada benchmark internal mereka. Untuk versi E4B, pada presisi 16-bit model dapat berjalan pada satu GPU 24 GB seperti NVIDIA L4 atau RTX 4090, atau MacBook Pro dengan memori 24 GB ke atas. Pada presisi 4-bit, model dapat berjalan lebih cepat di perangkat bergerak seperti Pixel 11 Pro atau Samsung Galaxy S26.

Secara umum, model AI untuk kesehatan bekerja dengan menerima data pasien, seperti teks keluhan, hasil laboratorium, atau gambar medis, lalu menghasilkan analisis atau rekomendasi. Istilah multimodal berarti model dapat memproses lebih dari satu jenis data, misalnya teks dan gambar sekaligus. Sementara tool calling atau pemanggilan alat adalah kemampuan model untuk menggunakan program atau fungsi lain di luar dirinya, misalnya basis data obat atau sistem catatan kesehatan elektronik, agar jawaban yang dihasilkan lebih akurat dan dapat ditelusuri. MedGemma 2 tersedia sebagai model terbuka, sehingga pengembang dapat menyesuaikan dan menjalankannya di infrastruktur mereka sendiri, termasuk di tempat data pasien diproses, tanpa harus mengirim data ke server luar.
