---
title: "Google Antigravity Tambah Orchestrator dan /swarm untuk Rekayasa Perangkat Lunak Berbasis Agen"
summary: "Google (30/11) memperkenalkan fitur agentic baru di Google Antigravity: Orchestrator, /swarm, dan Remote Agents, yang dikoordinasikan lewat model Gemini 4 Neon, Hydrogen, dan Carbon untuk menangani tugas coding multi-langkah lintas repositori."
company: "Google"
source: "https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-11-30T17:00:00.000Z
draft: false
sourceTitle: "How agents are reshaping software engineering"
categories: ["Rilis Model"]
---

Google (30/11) mengumumkan pembaruan besar pada Google Antigravity, platform rekayasa perangkat lunak berbasis agen yang dikembangkan di bawah Google DeepMind. Pemimpin produk Antigravity, Varun Mohan, memperkenalkan tiga fitur agentic baru, yaitu Orchestrator, /swarm, dan Remote Agents, yang memungkinkan developer mengelola tugas coding kompleks dan bertahap panjang di banyak repositori secara terkoordinasi.

Ketiga fitur itu berjalan berdampingan dengan tiga varian model Gemini 4 yang baru dirilis di Antigravity: Neon, Hydrogen, dan Carbon. Ketiganya dirancang untuk peran berbeda dalam satu alur kerja. Neon menjadi model kerja sehari-hari untuk basis kode yang luas, Carbon menangani penalaran dan verifikasi terberat, sementara Hydrogen menawarkan eksekusi cepat dengan empat tingkat "berpikir" yang bisa disesuaikan. Developer dapat mengakses fitur ini lewat aplikasi desktop Antigravity, antarmuka baris perintah (CLI), dan ekstensi IDE.

Perubahan paling terasa adalah cara kerja sehari-hari para engineer. Jika dulu asisten coding hanya membantu melengkapi baris demi baris dalam satu file, kini agen bisa menangani tugas yang lebih panjang dan bercabang di seluruh repositori. Sub-agen menangani pekerjaan multi-langkah, sementara manusia berpikir dalam skala tugas, bukan baris kode. Lewat Plugin Marketplace, agen dapat menarik konteks dari lebih dari 50 alat developer, layanan cloud, dan server MCP. Dengan Remote Agents yang berjalan di mesin virtual cloud, developer bisa memulai refaktor atau pembangunan fitur, menutup laptop, lalu memantau progres dari peramban ponsel atau desktop dan kembali dengan hasil tes yang lolos serta pull request siap tinjauan.

Untuk tugas yang melampaui satu sesi, seperti migrasi yang menyentuh puluhan file, fitur /swarm mengoordinasikan tim agen paralel di ruang kerja terisolasi sehingga suntingan tidak saling bertabrakan, lengkap dengan agen pemverifikasi yang menjalankan tes dan menantang diff. Orchestrator, di sisi lain, berpindah dinamis antara Carbon dan Hydrogen dalam satu tugas: Carbon memetakan arsitektur dan menyusun rencana, lalu menyerahkannya ke Hydrogen untuk menulis kode, memperbarui paket, dan menjalankan tes, serta turun tangan lagi bila Hydrogen menemui hambatan. Menurut Google, pada benchmark Terminal-Bench 4.0, Orchestrator mencapai tingkat keberhasilan mendekati Carbon dengan tugas selesai 19% lebih cepat dan pemakaian kuota 24% lebih hemat.

Mohan juga menyoroti perubahan cara tim membangun perangkat lunak. Repositori, sistem build, dan dokumentasi selama puluhan tahun dirancang untuk kenyamanan manusia; kini agen hanya seandal umpan balik yang diberikan untuk memverifikasi pekerjaannya sendiri. Tim yang paling produktif bersama Antigravity berinvestasi pada basis kode yang bisa diverifikasi: tes yang cepat dan deterministik, sinyal compiler dan linter yang bersih, lingkungan tes terisolasi, serta konteks repositori yang jelas seperti keterampilan (skills) dan spesifikasi yang hidup. Kebersihan rekayasa perangkat lunak, katanya, menjadi pengganda besar bagi kinerja agen.

Secara umum, istilah "agen" di sini merujuk pada program AI yang dapat menjalankan tugas secara mandiri, memecah pekerjaan menjadi langkah-langkah, menggunakan alat lain, dan memeriksa hasilnya sendiri, berbeda dari chatbot yang hanya menjawab satu pertanyaan dalam satu waktu. Konsep multi-agen berarti beberapa agen AI bekerja bersama dalam satu alur kerja, masing-masing memegang bagian tugas yang berbeda.
