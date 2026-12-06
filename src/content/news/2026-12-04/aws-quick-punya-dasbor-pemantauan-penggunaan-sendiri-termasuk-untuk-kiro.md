---
title: "AWS Quick Punya Dasbor Pemantauan Penggunaan Sendiri, Termasuk untuk Kiro"
summary: "AWS merilis fitur pemantauan penggunaan AWS Quick dan Kiro lewat empat dataset bawaan yang mencatat aktivitas chat, jam kerja agen, umpan balik, dan pemakaian indeks. Administrator dapat menggabungkan data tersebut dengan data organisasi untuk alokasi biaya internal."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/monitor-aws-quick-and-kiro-usage-and-adoption-across-your-organization/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T15:47:36.000Z
draft: false
sourceTitle: "Monitor AWS Quick and Kiro usage and adoption across your organization"
categories: ["Standar Umum"]
---

Berdasarkan tulisan di blog resmi AWS (04/12), perusahaan memperkenalkan kemampuan baru di AWS Quick yang memungkinkan organisasi memantau penggunaan layanan tersebut, termasuk asisten Kiro, lewat empat dataset bawaan. Dataset ini mencatat siapa yang menggunakan Quick dan Kiro, seberapa sering, dan ke mana jam kerja agen dialokasikan, sehingga administrator punya dasar untuk menjawab pertanyaan seputar adopsi dan pembagian biaya internal.

Selama ini, pertanyaan sederhana seperti "siapa yang paling sering memakai Quick" atau "berapa jam kerja agen dihabiskan tim tertentu" biasanya harus dijawab lewat log mentah yang tersebar di beberapa layanan. AWS Quick kini menyediakan dataset penggunaan yang menyimpan catatan tersebut di dalam akun pelanggan sendiri. Sebuah skrip pemasangan terbuka memandu administrator menyiapkan empat jenis log penggunaan—aktivitas chat, jam kerja agen, umpan balik pengguna, dan pemakaian indeks—ke dalam bucket Amazon Simple Storage Service (S3) milik pelanggan. Setelah data masuk, skrip yang sama membuat tabel AWS Glue, workgroup Amazon Athena, dan empat dataset SPICE yang siap ditanyakan dalam bahasa alami lewat Quick.

Bagi tim yang ingin langsung mencoba, alurnya cukup jelas. Administrator menjalankan skrip di setiap region yang ingin dipantau melalui AWS CloudShell, lalu memverifikasi tiga hal: berkas log sudah tiba di bucket, dataset berhasil memuat baris setelah penyegaran pertama, dan hanya orang yang diizinkan yang bisa membuka dasbor. Setelah itu, pertanyaan seperti "berapa pesan chat yang dikirim pengguna unik dalam periode pelaporan" bisa diajukan lewat kolom chat di Quick, dan hasilnya bisa dicocokkan dengan kueri SQL sederhana di Athena.

Untuk pemakaian Kiro, skrip tambahan akan membuat dataset kiro-usage-* dan dasbor gabungan AWS Quick dan Kiro. Karena laporan Kiro menghasilkan satu baris untuk setiap kombinasi pengguna, hari, dan klien, administrator perlu menghitung pengguna unik, bukan jumlah baris, agar angka bulanan tidak membengkak. Skrip kedua menambahkan konteks organisasi dengan menarik data dari AWS IAM Identity Center, sehingga catatan penggunaan bisa digabungkan dengan struktur tim atau divisi yang sebenarnya.

Secara umum, pendekatan ini mencerminkan tren yang makin lazim di layanan AI berbasis cloud: menyediakan data penggunaan yang bisa dianalisis sendiri oleh pelanggan, alih-alih hanya menampilkan ringkasan di dasbor tertutup. Dengan data mentah yang tetap berada di bucket milik pelanggan, organisasi punya kendali penuh atas akses dan retensi, termasuk opsi untuk menolak akses default bagi pengguna yang belum diberi kebijakan IAM tertentu. Pembagian biaya internal antar-tim, yang biasanya jadi sumber tanya jawab paling sering antara pemimpin dan administrator, kini punya landasan data yang sama.

Istilah SPICE merujuk pada mesin analitik dalam memori milik Quick yang mempercepat kueri terhadap dataset besar, sementara Amazon Athena adalah layanan kueri SQL yang membaca langsung berkas di S3. Keduanya bekerja berdampingan: SPICE untuk dasbor dan tanya jawab cepat, Athena untuk rekonsiliasi dan analisis ad hoc.
