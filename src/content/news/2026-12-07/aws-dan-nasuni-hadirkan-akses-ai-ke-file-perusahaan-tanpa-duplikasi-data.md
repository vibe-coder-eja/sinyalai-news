---
title: "AWS dan Nasuni Hadirkan Akses AI ke File Perusahaan Tanpa Duplikasi Data"
summary: "Nasuni merilis AI Activate, add-on yang memberi agen AI akses ke file perusahaan dengan tetap menghormati izin akses tiap pengguna. Solusi ini berjalan di Amazon Bedrock AgentCore dan memakai protokol terbuka MCP, sehingga perusahaan tidak perlu menggandakan data atau membangun lapisan tata kelola baru."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/governed-ai-access-to-file-data-with-nasuni-and-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:16:39.000Z
draft: false
sourceTitle: "Governed AI access to file data with Nasuni and Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Penerapan Industri","Riset & Kebijakan"]
---

Berdasarkan rilis resmi AWS (07/12), Nasuni, mitra AWS yang melayani lebih dari 1.300 pelanggan perusahaan, memperkenalkan AI Activate, fitur tambahan pada platform file Nasuni yang memungkinkan agen kecerdasan buatan (AI) membaca data perusahaan langsung dari tempat penyimpanannya tanpa harus menyalin data tersebut.

Selama ini, banyak aplikasi AI generatif kesulitan menjangkau file yang tersimpan di platform seperti Nasuni, padahal di situlah sebagian besar data penting perusahaan berada: spesifikasi teknis, kontrak, catatan keuangan, hingga hasil riset. Data semacam ini umumnya tidak masuk ke basis data atau aplikasi SaaS, melainkan menumpuk di sistem file dalam jumlah sangat besar, hingga hitungan petabyte (satu petabyte kira-kira seribu kali lipat dari satu terabyte). Karena itulah, tim yang ingin memakai AI sering menghadapi dua pilihan yang sama-sama merepotkan: melarang AI menyentuh data itu, atau membangun integrasi khusus yang menyalin file ke dalam pipeline AI. Masalahnya, salinan seperti itu bisa melewati izin akses tingkat file yang sudah mengatur siapa boleh melihat apa.

AI Activate dirancang untuk menjawab dilema tersebut. Fitur ini menambahkan server MCP (Model Context Protocol) yang berjalan di Amazon Bedrock AgentCore, layanan hosting terkelola dari AWS untuk agen AI. Server itu menjadi jembatan antara aplikasi AI dan file di Nasuni: setiap permintaan dari agen AI dicek dulu terhadap izin akses yang sudah melekat pada file, dan hanya hasil yang sesuai izin yang dikembalikan. File aslinya tetap di tempat, di Amazon S3, tanpa dibuatkan salinan terpisah untuk AI.

Secara umum, MCP adalah standar terbuka yang belakangan banyak dipakai untuk menghubungkan aplikasi AI dengan sumber data dan alat lain. Karena MCP bersifat vendor-agnostik atau tidak terikat pada satu penyedia, aplikasi AI yang sudah mendukung MCP, termasuk Claude Desktop dan ChatGPT, bisa langsung terhubung tanpa integrasi khusus. Nasuni juga membungkus server MCP-nya sebagai kontainer (paket perangkat lunak siap jalan) dan menjalankannya di AgentCore, sehingga tidak perlu lagi membangun dan merawat infrastruktur hosting sendiri.

Menurut halaman produk Nasuni yang dikutip dalam rilis, membangun lapisan akses data AI serupa dari awal bisa menelan biaya sekitar 400.000 hingga 600.000 dolar AS, belum termasuk biaya pemeliharaan. Dengan AI Activate, perusahaan disebut bisa mulai beroperasi dalam hitungan minggu, bukan kuartal pengerjaan teknis. Nasuni membangun proof of concept awal pada Januari 2026 bersama tim AWS PACE, lalu menyelesaikan desain produksi pada awal April, dan mencapai ketersediaan umum pada 30 September 2026, sekitar delapan bulan sejak proyek dimulai.

"Kami bergerak dari kickoff ke GA dalam sekitar delapan bulan, dan AgentCore runtime adalah bagian besar dari alasan itu. Hosting, validasi token, dan isolasi sesi sudah ditangani, sehingga insinyur kami bisa fokus pada kualitas pencarian dan izin, bukan infrastruktur," ujar John Carter, Senior Software Engineering Manager bidang Cloud Services di Nasuni, dalam rilis tersebut.

Di balik layar, AI Activate memanfaatkan sejumlah layanan AWS: Amazon Bedrock untuk pengoptimalan hasil pencarian, Amazon S3 dan S3 Object Lambda sebagai penyimpanan dasar, Amazon CloudFront, Route 53, dan AWS Certificate Manager untuk pengiriman global dan sertifikat keamanan, DynamoDB dan AWS KMS untuk konfigurasi tenant atau pelanggan terenkripsi, API Gateway dan Lambda untuk autentikasi, CloudWatch dan Systems Manager untuk pemantauan, serta Amazon EKS untuk menjalankan pipeline indeks pencarian yang dibangun di atas OpenSearch.

Bagi tim yang sehari-hari harus memilah ratusan dokumen untuk menemukan informasi tertentu, pendekatan ini pada dasarnya memindahkan beban pencarian ke agen AI tanpa mengorbankan kendali atas siapa yang boleh membaca apa. Di industri yang diatur ketat seperti manufaktur, energi, dan ilmu hayati, kemampuan mempertahankan izin file yang sama saat data diakses oleh AI menjadi syarat yang tidak bisa ditawar, dan AI Activate dirancang khusus untuk memenuhi syarat itu.
