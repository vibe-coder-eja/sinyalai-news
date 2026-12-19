---
title: "Google memaparkan hasil Gemini dalam penemuan bukti matematika"
summary: "Google melaporkan bahwa sistem multi-agen Cogentic berbasis Gemini membantu menghasilkan bukti dan algoritma di sejumlah bidang matematika dan ilmu komputer teoretis. Beberapa hasil memperbaiki batas teoretis, meski tidak selalu membuat metode lebih cepat dalam praktik."
company: "Google"
source: "https://research.google/blog/mathematical-proof-discovery-with-gemini/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T19:40:00.000Z
draft: false
sourceTitle: "Mathematical proof discovery with Gemini"
categories: ["Rilis Model"]
---

Dalam rilis riset Google (18/12), perusahaan memaparkan sejumlah hasil matematika yang dikembangkan dengan bantuan model Gemini melalui Cogentic, sistem multi-agen. Hasilnya mencakup teori bilangan, teori permainan, teori graf, dan ilmu komputer teoretis. Menurut Google, AI membantu peneliti menelusuri bukti untuk persoalan yang telah lama terbuka.

Di teori permainan, Gemini menghasilkan algoritma untuk menghitung keseimbangan Nash hampiran pada permainan dua pemain dengan batas galat 1/5. Sebelumnya, jaminan terbaik untuk algoritma berwaktu polinomial berada di 1/3, lalu baru-baru ini membaik menjadi sekitar 0,31. Keseimbangan Nash adalah keadaan ketika pemain tidak dapat memperoleh keuntungan dengan mengubah strateginya sendiri saja; nilai hampiran menunjukkan seberapa dekat hasil perhitungan dengan keadaan tersebut.

Untuk pemfaktoran bilangan bulat, Google mengatakan Gemini menghasilkan algoritma dengan batas waktu teoretis L_N[1/3], menyamai eksponen yang diyakini dapat dicapai oleh metode Saringan Medan Bilangan. Namun, algoritma baru itu jauh lebih lambat daripada metode pemfaktoran yang dipakai dalam praktik. Di teori bilangan, sistem tersebut juga membantu membuktikan bahwa nilai rata-rata 5-torsi pada grup kelas tepat 2. Grup kelas menggambarkan cara keunikan faktorisasi prima dapat gagal dalam sistem bilangan yang lebih luas; Google menyebutnya sebagai kasus eksak baru pertama sejak 1971.

Google turut melaporkan hasil pada teori graf. Untuk persoalan rekonstruksi graf, batas jumlah sisi yang menjamin graf dapat dibangun kembali diturunkan dari orde n log n menjadi 1000n. Gambaran sederhananya, jika koneksi dalam sebuah jaringan dihapus satu demi satu, persoalannya adalah apakah jaringan awal masih bisa diketahui dari kumpulan graf yang tersisa. Perusahaan juga menyebut bukti untuk dugaan Erdős–Hajnal pada semua lintasan; bukti untuk lintasan P6 telah diperiksa oleh Junehyuk Jung dan Joonkyung Lee.

Secara umum, sistem multi-agen mengoordinasikan beberapa agen AI yang dapat menangani bagian berbeda dari suatu tugas. Dalam matematika, bukti teoretis menetapkan apa yang dapat dijamin secara formal, tetapi tidak otomatis menunjukkan bahwa algoritmanya praktis lebih cepat atau mudah digunakan.
