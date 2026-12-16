---
title: "AWS tambah empat efek baru di Amazon Bedrock Guardrails untuk kebijakan agen AI"
summary: "Amazon Web Services (15/12) memperkenalkan empat efek baru pada Amazon Bedrock Guardrails di AgentCore Policy: redactInput, redactOutput, suppressOutput, dan interruptOutput. Fitur ini memungkinkan tim menulis aturan dalam bahasa alami untuk menyensor, menahan, atau memutus respons yang mengandung informasi sensitif atau konten yang melanggar kebijakan."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-support-for-new-effects-with-amazon-bedrock-guardrails-in-amazon-bedrock-agentcore-policy-authoring/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T19:38:01.000Z
draft: false
sourceTitle: "Introducing support for new effects with Amazon Bedrock Guardrails in Amazon Bedrock AgentCore Policy authoring"
categories: ["Produk Baru","Riset & Kebijakan"]
---

Berdasarkan rilis resmi AWS (15/12), Amazon Web Services memperkenalkan empat efek baru pada Amazon Bedrock Guardrails di dalam AgentCore Policy: redactInput, redactOutput, suppressOutput, dan interruptOutput. Empat efek ini melengkapi dua efek yang sudah tersedia sebelumnya, permit dan forbid, yang hanya menentukan apakah suatu permintaan boleh diproses atau tidak.

Selama ini, agen AI—program yang bisa menjalankan tugas secara otomatis dengan memanggil model dan alat lain—rentan mengembalikan teks yang menyimpang dari aturan yang ditetapkan pembuat sistem. Dengan empat efek baru, tim bisa menulis aturan dalam bahasa alami, lalu layanan Policy Authoring menerjemahkannya menjadi kebijakan dalam bahasa tata kelola Dogwood yang dijalankan oleh Dogwood monitor saat agen beroperasi. redactInput menyamarkan informasi sensitif dalam permintaan sebelum diteruskan ke model, sedangkan redactOutput menyamarkannya pada respons tetapi tetap mengembalikan sisa kontennya. suppressOutput menahan seluruh respons bila ditemukan konten yang tidak dizinkan, dan interruptOutput menghentikan aliran respons begitu konten terlarang terdeteksi—konten yang sudah terlanjur tampil tetap terlihat oleh pengguna.

Efek suppressOutput dan interruptOutput tersedia untuk tiga jenis pemeriksaan: informasi sensitif, penyaringan konten, dan deteksi serangan prompt (upaya memanipulasi model lewat instruksi berbahaya). redactInput dan redactOutput, menurut AWS, dirancang khusus untuk menyamarkan informasi sensitif seperti nomor kartu kredit atau debit. Kebijakan Dogwood yang dihasilkan dapat ditinjau sebelum diterapkan, sehingga tim punya kesempatan memeriksa apakah aturan sudah sesuai sebelum dijalankan.

AWS menggambarkan penerapannya lewat contoh agen layanan pelanggan di sebuah bank ritel. Agen tersebut memverifikasi identitas penelpon, mengambil catatan kasus, dan menerbitkan pengembalian dana, dengan model Anthropic Claude yang dipakai untuk menyusun balasan. Dalam skenario itu, aturan dapat ditulis untuk memastikan nomor kartu kredit atau debit otomatis disamarkan dari pesan yang dikirim ke Claude melalui Messages API sebelum diproses model.

Secara umum, kebijakan dalam Dogwood adalah representasi formal dari aturan yang mengatur apa yang boleh dan tidak boleh dilakukan agen, termasuk tindakan yang boleh dipanggil, data yang boleh diakses, dan batasan waktu. Bahasa ini dirancang agar aturan dapat diperiksa dan dijalankan secara konsisten di berbagai komponen sistem. AgentCore Policy sendiri merupakan bagian dari Amazon Bedrock AgentCore, layanan AWS untuk membangun dan menjalankan agen AI, sementara AgentCore Gateway berfungsi sebagai pintu penghubung antara agen dan alat-alat yang dipanggilnya.
