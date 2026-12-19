---
title: "Hugging Face memaparkan Granite Switch 4.1.2 untuk perutean dan fungsi agen"
summary: "Tulisan Hugging Face tentang Granite Switch 4.1.2 membahas peningkatan adapter keputusan dan fungsi bantuan yang dapat dipanggil agen berbasis model lain. Dalam uji AskIBM, sistem dengan tiga adapter menyelesaikan satu giliran lebih cepat daripada panggilan perutean model yang digunakan sebelumnya."
company: "Hugging Face"
source: "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-17T17:52:43.000Z
draft: false
sourceTitle: "Granite Switch 4.1.2: Augmenting Frontier Models with Granite Switch"
categories: ["Rilis Model"]
---

Hugging Face memaparkan pembaruan Granite Switch 4.1.2 yang meningkatkan kemampuan model dalam memilih tindakan dan menambahkan fungsi bantuan untuk agen kecerdasan buatan. Dalam tulisan blognya, Hugging Face (17/12) menjelaskan bahwa fungsi tersebut dapat digunakan oleh agen berbasis model lain, termasuk untuk meminta klarifikasi dan memeriksa jawaban.

Adapter keputusan dilatih ulang untuk Granite 4.1 berukuran 8 miliar dan 30 miliar parameter dengan tujuan pelatihan baru. Menurut Hugging Face, skor adapter LoRA 30B pada Jev Decision Index meningkat dari 53,8 menjadi 67,6, sedangkan LoRA 8B naik dari 48,2 menjadi 64,4. Versi aLoRA juga mencatat peningkatan serupa. Pelatihan ini mendorong adapter menempatkan pilihan yang tepat di urutan pertama dan memberikan nilai keyakinan yang lebih sesuai.

AskIBM, agen AI internal yang membantu karyawan IBM mencari informasi dan layanan, menguji Granite Switch 4.1 berukuran 8 miliar parameter untuk menentukan apakah permintaan dijawab dari hasil pencarian, diteruskan ke agen spesialis, atau langsung menjalankan tindakan cepat. Dalam uji laboratorium, satu giliran dengan tiga adapter memiliki waktu median 3,65 detik, sedangkan panggilan perutean Claude Sonnet 5 saja memerlukan 8,5 detik. Pada 1.000 giliran nyata yang belum pernah dilihat saat pelatihan, adapter perutean membuat keputusan yang sama dengan Claude pada 85 persen giliran. Angka tersebut merupakan hasil pengujian yang dilaporkan dalam tulisan Hugging Face.

Pembaruan ini juga menyediakan adapter untuk meminta klarifikasi, memeriksa apakah pertanyaan dapat dijawab berdasarkan sumber, mendeteksi halusinasi, dan membuat sitasi. Agen model lain dapat memanggil fungsi itu melalui server MCP. Dalam pengujian pada 507 percakapan, agen yang dibantu Granite Switch meminta klarifikasi pada 67 dari 78 pertanyaan ambigu, dibandingkan 31 percakapan tanpa bantuan. Secara umum, adapter adalah komponen yang menambahkan kemampuan khusus pada model tanpa melatih ulang model dasarnya.
