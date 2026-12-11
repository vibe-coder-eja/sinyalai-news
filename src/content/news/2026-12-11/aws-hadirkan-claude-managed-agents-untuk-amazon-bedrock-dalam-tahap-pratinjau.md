---
title: "AWS Hadirkan Claude Managed Agents untuk Amazon Bedrock dalam Tahap Pratinjau"
summary: "AWS mengumumkan pratinjau Claude Managed Agents for Amazon Bedrock, layanan yang menjalankan loop agen otonom dari Anthropic sebagai layanan terkelola di AWS. Pelanggan Bedrock kini bisa membangun agen jangka panjang dengan alat yang berjalan di lingkungan mereka sendiri."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-claude-managed-agents-for-amazon-bedrock-preview/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-11T16:12:47.000Z
draft: false
sourceTitle: "Introducing Claude Managed Agents for Amazon Bedrock (preview)"
categories: ["Rilis Model","Produk Baru"]
---

Berdasarkan tulisan di blog AWS (11/12), Amazon Bedrock kini memiliki fitur pratinjau bernama Claude Managed Agents, layanan yang memungkinkan pelanggan membangun dan menjalankan agen otonom jangka panjang dengan AWS yang mengoperasikan layanan serta memproses datanya. Fitur ini membawa loop agen milik Anthropic ke dalam infrastruktur AWS, sehingga tim tidak perlu lagi menulis sendiri kode untuk memanggil model, mengeksekusi alat, atau mengelola sesi percakapan.

Secara umum, agen adalah sistem yang bekerja menyelesaikan tugas secara bertahap: model menerima tugas, memutuskan langkah berikutnya, meminta alat (misalnya menjalankan perintah di terminal, membaca berkas, atau memanggil API), lalu mengulang siklus itu sampai tugas selesai. AWS menjelaskan bahwa setiap pemanggilan model sebenarnya tidak menyimpan memori, sehingga seluruh percakapan—mulai dari tugas awal, permintaan alat, hingga hasilnya—harus dikirim ulang di setiap langkah. Rangkaian berulang inilah yang disebut agent loop.

Dengan Claude Managed Agents for Amazon Bedrock, loop tersebut dijalankan sebagai layanan terkelola. AWS yang mengoperasikan loop dan menyimpan riwayat serta memori sesi sampai pengguna menghapusnya. Alat tetap berjalan di lingkungan yang dikendalikan pelanggan, baik di runtime Amazon Bedrock AgentCore maupun di komputasi milik sendiri. Koneksi ke sistem privat dapat dilakukan lewat AgentCore Gateway, sementara akses diatur lewat AWS Identity and Access Management (IAM) dan AWS PrivateLink. Penggunaan model juga ditagih lewat akun AWS pelanggan.

Layanan ini memperkenalkan beberapa komponen utama. Agent adalah definisi agen yang memuat model Claude, instruksi sistem, dan daftar alat yang boleh dipakai. Environment adalah tempat alat dijalankan, yaitu runtime AgentCore atau komputasi pelanggan. Session adalah satu percakapan dengan satu agen yang mempertahankan riwayat antar pesan sehingga pengguna bisa bertanya lanjutan. Events adalah pesan antara aplikasi dan sesi, termasuk setiap pemanggilan alat dan balasan agen, yang bisa di-stream langsung atau diambil afterward.

Dua komponen lain bekerja di balik layar tiap sesi. Tool runner adalah proses di dalam environment yang menjalankan alat seperti perintah shell atau penyuntingan berkas; pada runtime AgentCore, layanan memulai kontainer dan tool runner menghubungi layanan dari dalam tanpa membuka port masuk. Agent role adalah peran IAM di akun pelanggan yang dipakai sesi untuk memanggil model Claude di Amazon Bedrock dan memulai tool runner, dan harus membawa tag ManagedAgentsExecutionRole bernilai enabled.

AWS juga menyebutkan bahwa agen dapat memakai alat dan keterampilan, memanggil agen lain, serta menyimpan memori lintas sesi. Bagian selanjutnya dalam tulisan tersebut membahas keamanan, kontrol data, dan kemampuan observasi.

Secara umum, AgentCore adalah runtime dari Amazon Bedrock untuk mengeksekusi alat agen di lingkungan yang terisolasi, sedangkan PrivateLink adalah cara AWS menghubungkan layanan antar akun atau ke pusat data pelanggan lewat jaringan privat tanpa melewati internet publik. Dengan memindahkan loop agen ke layanan terkelola, AWS dan Anthropic pada dasarnya menawarkan jalan bagi tim yang ingin fokus pada logika bisnis dan pemilihan alat, bukan pada infrastruktur pendukung yang selama ini harus dibangun ulang oleh setiap tim.
