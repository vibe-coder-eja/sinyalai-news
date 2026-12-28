---
title: "AWS menghadirkan cross-app-local-ai untuk teks dan suara di macOS"
summary: "AWS memperkenalkan aplikasi sumber terbuka cross-app-local-ai untuk menyunting teks, mentranskripsikan suara, dan membacakan teks di macOS. Ketiga kemampuan dapat berjalan di perangkat, sementara pemrosesan melalui Amazon Bedrock bersifat pilihan."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/open-source-local-ai-for-text-speech-and-llms-with-memory-on-macos/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T18:55:13.000Z
sitePublishedAt: 2026-12-27T15:07:22Z
edition: {"date":"2026-12-27","name":"malam"}
fromReleaseArchive: true
draft: false
sourceTitle: "Open source local AI for text, speech, and LLMs with memory on macOS"
categories: ["Fitur & Skills"]
---

AWS (21/12) memperkenalkan cross-app-local-ai, aplikasi sumber terbuka untuk macOS yang menyediakan penyuntingan teks, transkripsi suara, dan pembacaan teks lewat pintasan papan ketik. Ketiga kemampuan itu dapat berjalan di perangkat pengguna, tanpa mengirim data ke layanan awan secara bawaan; pemrosesan melalui Amazon Bedrock dapat dipilih secara terpisah. Aplikasi ini dirancang agar pengguna bisa meminta bantuan AI tanpa harus menyalin teks ke jendela percakapan lain lalu menempelkan hasilnya kembali.

Misalnya, saat menyusun surel atau komentar kode, pengguna memilih teks lalu menekan Option+Space untuk membuka jendela mengambang berisi hasil penyuntingan. Teks dapat diterima dan dimasukkan kembali ke aplikasi asal, ditolak, atau disempurnakan lagi dengan instruksi lanjutan. Aplikasi mengenali konteks kerja: surel diarahkan ke nada profesional, percakapan ke gaya ringkas, dan penyunting kode ke komentar yang lebih teknis.

Dua pintasan lain menangani suara. Dengan menahan Cmd+Shift+Z, pengguna dapat berbicara dan memperoleh transkripsi melalui WhisperKit; hasilnya bisa diteruskan ke proses penyuntingan atau langsung dimasukkan. Cmd+Shift+X membacakan teks terpilih menggunakan Kokoro-82M, dengan penyorotan kata yang mengikuti audio. Untuk mengingat gaya penulisan, aplikasi membuat ringkasan preferensi terpisah bagi setiap aplikasi dari riwayat interaksi terbaru, setiap empat jam, dengan panjang maksimum 1.500 karakter. Pengguna dapat melihat ringkasan itu, menonaktifkan pembelajaran untuk aplikasi tertentu, atau menghapusnya. Aturan yang dibuat sendiri dapat ditambahkan atau disunting dan selalu didahulukan daripada preferensi yang dipelajari.

Aplikasi membutuhkan Mac dengan Apple Silicon M1 atau lebih baru, sedikitnya 8 GB memori, dan sekitar 4 GB ruang penyimpanan untuk model bawaan. Koneksi internet diperlukan untuk mengunduh model pertama kali; setelah itu, ketiga kemampuan dapat digunakan tanpa internet. Secara umum, model bahasa besar adalah perangkat lunak yang memproses dan menghasilkan teks berdasarkan masukan serta konteks yang diberikan. Menjalankannya di perangkat berarti komputasi berlangsung di komputer pengguna, sedangkan penggunaan layanan awan memindahkan pemrosesan ke infrastruktur penyedia layanan.
