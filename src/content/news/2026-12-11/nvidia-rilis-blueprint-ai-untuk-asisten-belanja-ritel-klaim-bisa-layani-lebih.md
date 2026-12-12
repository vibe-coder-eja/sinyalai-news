---
title: "NVIDIA Rilis Blueprint AI untuk Asisten Belanja Ritel, Klaim Bisa Layani Lebih Banyak Pelanggan Sekaligus"
summary: "NVIDIA (11/12) memperkenalkan AI Blueprint untuk asisten belanja ritel berbasis model Nemotron 3.5 Super VL, lengkap dengan alat ukur biaya inferensi dan optimasi seperti prefix caching yang diklaim meningkatkan throughput hingga 1,7 kali lipat."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/serve-more-shoppers-at-once-scale-your-retail-ai-assistant-with-nvidia-nemotron/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-11T22:35:56.000Z
draft: false
sourceTitle: "Serve More Shoppers at Once: Scale Your Retail AI Assistant with NVIDIA Nemotron"
categories: ["Rilis Model","Fitur & Skills","Penerapan Industri"]
---

NVIDIA (11/12) merilis referensi terbuka bernama AI Blueprint for retail shopping assistants, sebuah rancangan agen AI yang dirancang untuk membantu pengecer membangun dan menjalankan asisten belanja milik sendiri di atas model NVIDIA Nemotron 3.5 Super VL. Blueprint ini menyertakan alat untuk menelusuri setiap pemanggilan model, merekam lalu lintas percakapan pelanggan, dan memutar ulang beban kerja tersebut pada GPU milik pengecer sendiri guna mengukur serta menekan biaya inferensi.

Latar belakangnya, menurut NVIDIA, adalah makin banyak agen AI pihak ketiga yang menjadi jembatan antara pengecer dan pembeli. Kanal itu memperluas jangkauan, tetapi hubungan langsung dengan pelanggan dan data milik pengecer tetap menjadi aset strategis. Karena setiap putaran percakapan dikenai biaya komputasi, semakin banyak pelanggan yang dilayani sekaligus, semakin besar biaya yang harus ditanggung pengecer. Blueprint ini mencoba menjawab tantangan tersebut dengan pendekatan yang bisa diukur.

Secara teknis, agen referensi ini dibangun di atas kerangka LangChain Deep Agents dan Nemotron 3.5 Super VL, dengan komponen pendukung seperti basis data vektor yang bisa dipercepat GPU lewat NVIDIA cuVS. Dari setiap interaksi pembeli, hanya tiga langkah yang benar-benar memanggil model, yaitu pemilihan keterampilan, pemanggilan alat, dan tahap verifikasi jawaban. Sisanya berjalan sebagai kode deterministik. Setiap pemanggilan model dilacak menggunakan OpenTelemetry dan bisa dibaca di Arize Phoenix, sehingga pengecer bisa membedakan apakah model mengabaikan aturan atau aturan tersebut memang tidak pernah sampai ke model.

Dalam pengujian menggunakan AIPerf pada empat GPU NVIDIA H100 dengan 25 skrip perjalanan pembeli, NVIDIA melaporkan beberapa temuan. Menonaktifkan prefix caching membuat waktu hingga token pertama (TTFT) hampir dua kali lebih lama dan menurunkan throughput hingga 40 persen. Saat prefix caching diaktifkan, sekitar 60 persen token prompt dilayani dari cache, sehingga komputasi prefill berkurang sekitar 2,5 kali lipat dan throughput naik 1,4 sampai 1,7 kali lipat tergantung tingkat konkurensi. NVIDIA juga menyebut throughput 5,4 permintaan per detik per server empat GPU sebagai titik awal untuk memperkirakan jumlah GPU yang dibutuhkan.

Optimalisasi tambahan seperti NVIDIA Dynamo KV-aware routing dengan session affinity dan KV cache offload diklaim dapat melayani hingga 8 kali lebih banyak pengguna dan memangkas latensi token pertama hingga 85 persen pada GPU B200. Blueprint ini tersedia di repositori publik dan bisa dijalankan dengan kunci API dari build.nvidia.com tanpa GPU lokal, sementara pengujian beban kerja penuh membutuhkan mesin dengan empat GPU H100.

Secara umum, prefix caching adalah teknik menyimpan bagian awal percakapan yang berulang agar tidak dihitung ulang oleh model pada setiap permintaan, sehingga menurunkan latensi dan biaya. Istilah inferensi di sini merujuk pada proses menjalankan model AI untuk menghasilkan jawaban dari setiap pesan pembeli, dan biayanya biasanya dihitung per token yang diproses. Karena itulah efisiensi pada tahap ini menjadi penentu utama total biaya kepemilikan sebuah asisten belanja berbasis AI.
