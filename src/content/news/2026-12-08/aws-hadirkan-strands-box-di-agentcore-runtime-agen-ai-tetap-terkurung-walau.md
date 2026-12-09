---
title: "AWS Hadirkan Strands Box di AgentCore Runtime: Agen AI Tetap Terkurung Walau Punya Akses ke Alat"
summary: "AWS mengumumkan kemampuan menjalankan Strands Box di Amazon Bedrock AgentCore runtime lewat AgentCore CLI. Agen AI berjalan di dalam sandbox dengan kebijakan Dogwood, di dalam microVM khusus, dan kredensial alat disimpan di gateway sehingga agen tidak pernah memegang token."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T19:17:05.000Z
draft: false
sourceTitle: "Deploy AI agents with layered, policy-governed isolation using Strands Box on Amazon Bedrock AgentCore runtime"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan tulisan di blog AWS Machine Learning (08/12), Amazon Web Services mengumumkan bahwa Strands Box, sandbox sumber terbuka untuk agen AI, kini dapat dijalankan di Amazon Bedrock AgentCore runtime melalui AgentCore CLI. Pengumuman ini disampaikan di acara re:Invent 2026 dan ditujukan untuk memudahkan developer menerapkan agen yang bisa bertindak—menjalankan perintah shell, menulis kode, hingga memanggil API—tanpa harus mengemas sandbox secara manual atau merangkai sumber daya AWS satu per satu.

Agen AI yang diberi kemampuan bertindak memang berguna, tetapi kemampuan yang sama itulah yang membuatnya sulit dipercaya. Agen yang keliru atau disusupi bisa membaca berkas yang bukan haknya, mengirim data ke tujuan yang tidak seharusnya, atau mengambil kredensial dan memakainya di tempat lain. Strands Box menjawab kegelisahan itu dengan menggabungkan isolasi tingkat sistem operasi dan kebijakan tertulis dalam bahasa Dogwood, bahasa tata kelola sumber terbuka yang dirancang khusus untuk agen dan alat-alatnya. Dengan kebijakan ini, developer mengatur apa yang benar-benar boleh dilakukan agen, bukan sekadar apa yang bisa dijangkaunya.

Kini, saat dijalankan di AgentCore runtime, agen bekerja di dalam Strands Box yang ditempatkan di dalam microVM Firecracker khusus untuk setiap sesi. MicroVM adalah mesin virtual ringan dengan basis kode tepercaya yang kecil, sehingga setiap sesi agen benar-benar terpisah dari sesi lain. Untuk lalu lintas keluar, AWS menambahkan satu lapisan lagi: Amazon Bedrock AgentCore gateway. Gateway ini menyimpan kredensial alat—misalnya API key atau token OAuth untuk GitHub—di luar microVM. Agen cukup mengirim permintaan tanpa membawa token, dan gateway yang menambahkan kredensial sebelum meneruskan permintaan ke tujuan. Hasilnya, agen tidak pernah memegang rahasia untuk alat yang ia panggil.

Alur kerjanya cukup runtut. Saat klien memanggil agen, AgentCore runtime memulai microVM untuk sesi tersebut, lalu Strands Box menjalankan agen di dalam containment-nya dan menyampaikan permintaan. Ketika agen mencoba menghubungi tujuan—misalnya model di Amazon Bedrock atau API GitHub—proxy keluar milik Box mencegat permintaan dan mesin kebijakan Dogwood memutuskan apakah permintaan itu boleh diteruskan. Permintaan yang lolos kemudian diarahkan ulang ke target passthrough di gateway, yang menambahkan kredensial dan meneruskannya. Developer tidak perlu mengubah kode agen untuk melewati gateway; cukup mengirim placeholder, dan Box serta gateway yang menyelesaikan sisanya.

AWS juga menawarkan opsi menempatkan agen di dalam virtual private cloud (VPC) privat tanpa rute ke internet publik. Dalam konfigurasi ini, satu-satunya jalan keluar adalah lewat gateway, sehingga jaringan sendiri tidak memberi peluang untuk membocorkan data. Profil agen disimpan dalam satu berkas .box/agent/local/profile.toml yang dipakai saat pengembangan lokal; saat deployment, AgentCore CLI menghasilkan profil runtime dari berkas yang sama dengan agen, kebijakan, dan perutean keluar yang identik. Artinya, yang berjalan di produksi adalah agen dan kebijakan yang sama dengan yang diuji di laptop, hanya jalur dan rutenya yang disesuaikan.

Secara umum, sandbox adalah lingkungan terbatas yang mengurung program agar hanya bisa melakukan hal-hal yang diizinkan oleh kebijakan. MicroVM adalah mesin virtual kecil yang memberikan batas perangkat keras, sementara VPC privat adalah jaringan tertutup yang tidak bisa diakses dari internet luar. Penggabungan ketiga lapisan ini—sandbox di dalam microVM, gateway untuk kredensial, dan VPC privat untuk jaringan—merujuk pada prinsip defense in depth, yaitu strategi keamanan di mana tidak ada satu lapisan pun yang diharapkan menanggung semua beban perlindungan.
