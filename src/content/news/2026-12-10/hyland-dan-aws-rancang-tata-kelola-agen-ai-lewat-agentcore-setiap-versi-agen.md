---
title: "Hyland dan AWS rancang tata kelola agen AI lewat AgentCore, setiap versi agen punya 'paspor'"
summary: "Hyland dan AWS membangun prototipe di Amazon Bedrock AgentCore yang memberi setiap versi agen AI sebuah 'paspor' tertandatangani dan memeriksa ulang paspor tersebut di setiap panggilan. Sistem ini memungkinkan pause, resume, dan revoke per versi agen tanpa menghentikan yang lain."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/from-approval-to-enforcement-how-hyland-and-aws-built-ai-agent-governance-with-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T17:02:23.000Z
draft: false
sourceTitle: "From approval to enforcement: How Hyland and AWS built AI agent governance with AgentCore"
categories: ["Rilis Model","Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan tulisan di blog AWS (10/12), Hyland dan Amazon Web Services (AWS) merancang dan menguji prototipe tata kelola agen AI di atas Amazon Bedrock AgentCore. Prototipe ini menjawab pertanyaan mendasar yang sering luput saat organisasi mulai men-deploy agen AI: siapa yang menyetujui agen ini, apa saja yang boleh diaksesnya, siapa yang bisa menjedanya, dan apakah persetujuan itu masih berlaku ketika agen diperbarui.

Pertanyaan-pertanyaan itu penting karena agen AI bertindak langsung—merangkum rekam kasus, memilah dokumen, dan merutekan berkas—sering tanpa pengawasan manusia di setiap langkah. Hyland, perusahaan intelijen konten, ingin jawaban-jawaban itu tertanam sejak awal pada agen yang mereka bawa ke pelanggan. AWS menyediakan titik-titik penegakan (enforcement) lewat AgentCore, sementara AgentCore Gateway menjadi tempat dua pos pemeriksaan (checkpoint) dijalankan.

Inti dari prototipe ini adalah konsep "paspor" untuk setiap versi agen: dokumen tertandatangani secara kriptografis yang mencantumkan nama versi, daftar kemampuan yang disetujui, dan siapa yang menyetujuinya. Setiap kali agen melakukan panggilan—baik saat agen mulai berjalan maupun saat akan memakai sebuah tool—sistem memeriksa paspor tersebut di luar kode agen itu sendiri. Artinya, pengecekan tidak bergantung pada perilaku agen. Bila sebuah versi dihentikan atau paspornya kedaluwarsa, kedua checkpoint otomatis menolak panggilan baru dari versi tersebut.

Lewat Hyland Control Tower, bagian dari Content Innovation Cloud, tim Hyland merumuskan kebutuhan tata kelola dalam istilah yang lugas: setiap agen butuh dokumen tersendiri, sebuah komite peninjau menyetujui setiap agen dari deskripsi yang bisa dicetak, operator harus bisa menjeda (pause) atau mencabut (revoke) agen, aturan yang dijalankan agen harus cocok dengan yang disetujui, setiap perubahan meninggalkan jejak, dan siapa pun—termasuk pemeriksa independen—harus bisa memverifikasi bahwa paspor belum diubah. Karena standar tata kelola agen AI masih dalam proses penyusunan saat Hyland mulai bekerja, tim mengubah kebutuhan itu menjadi 11 uji yang harus dipenuhi prototipe sebelum dianggap selesai.

Secara umum, Cedar adalah bahasa kebijakan (policy language) yang dipakai untuk menulis aturan-aturan yang dipakai Policy in AgentCore dalam memutuskan apakah sebuah panggilan boleh dijalankan. Pendekatan "paspor" ini pada dasarnya memisahkan identitas persetujuan dari status penggunaan: paspor yang sudah ditandatangani tidak bisa diubah tanpa merusak tanda tangannya, tetapi status "masih berlaku atau tidak" dikelola lewat dua daftar terpisah—daftar suspensi untuk agen yang bisa dilanjutkan, dan daftar pencabutan untuk yang dihentikan permanen. Baik pause maupun revoke bekerja di kedua checkpoint, sehingga operator punya kendali granular per versi tanpa harus mematikan agen lain.

Menurut Jamal Kaabi Mofrad, Lead Software Architect di Hyland, tujuan tim adalah menahan agen pada standar yang sama dengan orang yang membangunnya: setiap versi disetujui oleh pihak lain di luar pembuatnya, izinnya terdokumentasi, dan operator bisa menghentikannya dengan cepat. Hasil prototipe menunjukkan pola ini dapat berjalan di akun riil terhadap uji yang disepakati di muka, dan tim AWS serta Hyland menjabarkan langkah-langkah yang perlu ditambahkan sebelum pola ini dipakai di lingkungan produksi.
