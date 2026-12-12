---
title: "AWS: Databox Bikin Genie Punya Memori Jangka Panjang Lewat Amazon Bedrock AgentCore Memory"
summary: "Databox menambahkan kemampuan memori jangka panjang pada Genie, analis AI miliknya, menggunakan Amazon Bedrock AgentCore Memory dari AWS. Fitur ini membuat Genie mengingat konteks dan preferensi tiap pengguna dari satu percakapan ke percakapan berikutnya."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-databox-built-personalization-into-genie-with-amazon-bedrock-agentcore-memory/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T20:12:17.000Z
draft: false
sourceTitle: "How Databox built personalization into Genie with Amazon Bedrock AgentCore Memory"
categories: ["Produk Baru"]
---

Databox memberikan Genie, analis AI buatannya, kemampuan memori jangka panjang lewat Amazon Bedrock AgentCore Memory, sehingga asisten tersebut dapat membawa konteks tiap pengguna dari satu percakapan ke percakapan berikutnya. Berdasarkan tulisan di blog AWS (10/12), integrasi ini sudah diterapkan ke seluruh pengguna Genie pada peluncuran ulang September 2026.

Sebelum ada fitur memori, setiap kali pengguna membuka percakapan baru, Genie memulai dari nol. Pengguna harus mengulang penjelasan soal metrik yang dipantau, cara pelaporan, hingga klien yang ditangani. Menurut survei Databox bertajuk Time to Insight, 64 persen tim membutuhkan 1 sampai 3 hari untuk mengumpulkan data di balik satu pertanyaan bisnis. Genie mempercepat proses itu menjadi hitungan menit, tetapi hanya kalau ia sudah memahami konteks bisnis pengguna. Karena itulah memori menjadi bagian dari fondasi Genie, berdampingan dengan metrik yang terjaga dan data yang terhubung.

Genie sendiri adalah analis AI yang menjawab pertanyaan tentang kinerja bisnis dalam bahasa sehari-hari. Perhitungan angka dijalankan lewat mesin kueri analitis, bukan model bahasa, sehingga pertanyaan yang sama menghasilkan angka yang sama siapa pun yang bertanya. Tim AI Databox yang kecil mensyaratkan satu hal: memori jangka panjang harus masuk ke agen yang sudah berjalan tanpa perlu menulis ulang. Mereka membandingkan penyimpanan memori yang di-host sendiri dengan layanan terkelola. Keputusan jatuh pada AgentCore Memory karena layanan itu sudah membawa tata kelola, penghapusan atas permintaan pengguna, dan kemampuan observasi tanpa infrastruktur baru yang harus dikelola.

Genie mengingat dua hal tentang tiap pengguna. Pertama, preferensi, yaitu fakta yang bertahan lama seperti metrik yang dipantau dan format jawaban yang disukai. Kedua, ringkasan percakapan, yaitu ikhtisar singkat dari obrolan sebelumnya. Keduanya memakai strategi bawaan AgentCore Memory dengan instruksi ekstraksi milik Databox. Saat pengguna bertanya, backend aplikasi Databox di Amazon Elastic Kubernetes Service memulai agen Genie di LangGraph Platform. Sebelum agen berjalan, memori pengguna dimuat dua jenis secara paralel: hingga 20 preferensi stabil hasil pencarian semantik dan ringkasan 10 percakapan terbaru. Memori itu lalu disisipkan ke setiap pemanggilan model oleh agen utama selama giliran percakapan berlangsung. Setelah giliran selesai, agen mencatatnya kembali ke AgentCore Memory untuk diekstraksi menjadi memori jangka panjang. Pengguna dapat meninjau dan menghapus memori yang tersimpan dari halaman pengaturan kapan saja.

Secara umum, memori jangka panjang pada agen AI adalah kemampuan sistem untuk menyimpan dan memanggil kembali informasi spesifik pengguna di luar satu sesi percakapan, sehingga interaksi terasa berkelanjutan. Layanan seperti AgentCore Memory menyediakan infrastruktur terkelola untuk fungsi itu, termasuk penyimpanan, ekstraksi, dan pengambilan data, sehingga tim pengembangan tidak perlu membangunnya dari nol. Seluruh komponen Genie, termasuk AgentCore Memory, Knowledge Bases, dan backend aplikasi, berjalan di lingkungan AWS Databox di Region US East (N. Virginia).
