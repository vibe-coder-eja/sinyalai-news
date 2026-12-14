---
title: "AWS re:Invent 2026: Bedrock, AgentCore, dan Strands untuk Kontrol Biaya serta Tata Kelola Agen AI"
summary: "AWS (14/12) merangkum peluncuran re:Invent 2026 yang berfokus pada agen AI: Amazon Bedrock Gateway, smart routing, model Ergo, AgentCore, dan AWS Agent Registry untuk menekan biaya inferensi dan mengatur armada agen lintas akun."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/reinvent-2026-recap-control-ai-costs-and-govern-agent-fleets-with-amazon-bedrock-agentcore-and-strands/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T18:44:07.000Z
draft: false
sourceTitle: "re:Invent 2026 recap: control AI costs and govern agent fleets with Amazon Bedrock, AgentCore and Strands"
categories: ["Produk Baru"]
---

Dalam rangkuman re:Invent 2026, AWS (14/12) memusatkan perhatian pada agen AI sebagai pengguna baru layanan AWS. CEO AWS Matt Garman menyebut agen sebagai "super users" dan menyoroti tiga hambatan utama yang membuat banyak proyek AI mandek di tahap uji coba: biaya, kepercayaan, dan keamanan. Peluncuran terbaru di Amazon Bedrock, Amazon Bedrock AgentCore, dan Strands Agents dirancang untuk menjawab hambatan-hambatan tersebut.

Biaya menjadi titik awal. AWS menjelaskan bahwa banyak tim mengirim semua permintaan ke model paling canggih karena pencocokan manual antara permintaan dan model tidak mungkin dilakukan pada skala besar. Akibatnya, belanja AI tumbuh cepat tanpa visibilitas yang jelas. AWS mengutip laporan McKinsey yang menyebut 93% organisasi melampaui anggaran AI mereka, serta laporan KPMG yang menemukan hanya satu dari empat perusahaan besar yang benar-benar tahu berapa biaya AI mereka. Tanpa visibilitas dan mekanisme pembatasan, peluncuran baru sering tertunda.

Untuk menjawab itu, Amazon Bedrock Gateway kini tersedia dalam gated preview. Gateway ini menjadi satu titik kontrol untuk setiap permintaan AI di organisasi: tim platform dapat menghubungkan sistem masuk seperti Okta atau Microsoft Entra ID, atau memakai AWS Identity and Access Management (IAM), sehingga setiap permintaan tercatat atas nama pengguna atau aplikasi pengirim. Administrator dapat menentukan model mana yang boleh diakses pengguna atau grup tertentu, menetapkan anggaran dolar, dan menghentikan permintaan secara otomatis sebelum mencapai model ketika anggaran tercapai. Satu gateway dapat melayani beberapa akun AWS tanpa infrastruktur tambahan.

Setelah kontrol anggaran tersedia, fitur smart routing di Amazon Bedrock, juga dalam gated preview, menurunkan biaya per permintaan dengan mengirim setiap tugas ke model yang menawarkan keseimbangan harga dan kinerja terbaik. Tugas kompleks diarahkan ke model frontier, sementara tugas sederhana dialihkan ke model yang lebih hemat. AWS mengklaim hasil awal menunjukkan kualitas sebanding dengan biaya inferensi 40 hingga 50% lebih rendah dibanding selalu memakai model paling canggih. Pada benchmark internal Monday.com, kualitas model tercanggih tercapai dengan rata-rata biaya 57% lebih rendah. Dalam tahap preview, smart routing mendukung model dari Anthropic dan OpenAI.

AWS juga memperkenalkan Amazon Ergo, model open-weight yang kini tersedia secara umum di Amazon Bedrock dan dirancang khusus untuk pekerjaan agen: merencanakan langkah, memakai alat, serta memeriksa hasil. Ergo ditujukan untuk agen yang membangun fitur perangkat lunak, memproses faktur, atau memilah permintaan dukungan pelanggan.

Di sisi tata kelola, AgentCore observability dalam tahap preview menampilkan estimasi biaya dolar untuk setiap sesi dan agen, sehingga pembangun dapat menemukan sesi outlier dan menelusuri jejak hingga ke panggilan model atau alat tertentu. Biaya juga dapat dipublikasikan sebagai metrik Amazon CloudWatch dengan alarm berbasis ambang dolar. Sementara itu, Fleet cost di AWS Agent Registry, juga dalam preview, memberi administrator tampilan biaya dan penggunaan untuk seluruh armada agen, per agen, dan per sumber daya, termasuk runtime, gateway, dan model, di seluruh akun. Informasi pemilik dan status persetujuan produksi tampil berdampingan dengan data biaya.

Secara umum, istilah "agen AI" merujuk pada perangkat lunak yang dapat memilih model, alat, dan langkah kerja secara mandiri pada saat dijalankan untuk menyelesaikan suatu tugas, berbeda dengan aplikasi tradisional yang alurnya sudah ditentukan sejak awal. Karena sifat otonom ini, biaya satu sesi agen bisa sangat berbeda dari sesi lain, sehingga kebutuhan akan visibilitas biaya dan tata kelola lintas akun menjadi semakin penting bagi organisasi yang mengadopsi AI secara luas.
