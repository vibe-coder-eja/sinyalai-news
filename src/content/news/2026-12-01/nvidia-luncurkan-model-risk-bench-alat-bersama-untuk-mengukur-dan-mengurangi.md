---
title: "NVIDIA Luncurkan Model Risk Bench, Alat Bersama untuk Mengukur dan Mengurangi Risiko Model AI"
summary: "NVIDIA (01/12) memperkenalkan Model Risk Bench, perangkat bersama hasil kolaborasi dengan Microsoft dan berbagai pihak untuk membantu pengembang serta perusahaan menilai kelemahan model AI dan menguji langkah mitigasi. Inisiatif ini mencakup taksonomi risiko, evaluasi, hingga pelatihan ulang model agar perilaku model lebih aman."
company: "NVIDIA"
source: "https://blogs.nvidia.com/blog/open-model-risk-management-framework/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T10:00:04.000Z
draft: false
sourceTitle: "NVIDIA Announces Model Risk Bench to Help Identify and Mitigate Safety Risks"
categories: ["Produk Baru","Kerjasama Industri","Penerapan Industri","Riset & Kebijakan"]
---

NVIDIA (01/12) memperkenalkan Model Risk Bench, sebuah perangkat bersama yang dibangun lewat kolaborasi dengan Microsoft dan kontribusi dari berbagai pihak di ekosistem AI terbuka. Tujuannya adalah membantu pengembang dan perusahaan menilai risiko model AI serta menguji langkah-langkah mitigasi yang bisa diambil. Peluncuran ini diumumkan dalam rangkaian acara NVIDIA GTC Washington, D.C.

Model Risk Bench menyatukan tiga hal yang selama ini terpisah: definisi risiko yang sama, metode evaluasi, dan teknik post-training atau pelatihan ulang model untuk mengurangi kelemahan. NVIDIA dan Microsoft menyusun taksonomi risiko bersama yang mencakup keamanan siber, perlindungan data, konten, interaksi manusia-AI, dan bias. Dengan kerangka yang sama, tim yang berbeda bisa membicarakan risiko model AI pakai bahasa yang selaras.

Bagi tim yang harus memilih model untuk produk mereka, perangkat ini menawarkan cara praktis: menguji permintaan berbahaya sekaligus permintaan sah, lalu melihat apakah lapisan pengaman yang dipasang justru membuat model kehilangan kemampuan berguna. Artificial Analysis, misalnya, menerapkan sebagian taksonomi dan pendekatan evaluasi ini dalam Artificial Analysis Safety Index, sebuah papan peringkat yang membandingkan model sumber terbuka dan model propietari lewat uji yang konsisten.

Ekosistem yang lebih luas juga ikut menyumbang. ALICE menyumbang tujuh dataset evaluasi dari contoh adversarial dunia nyata, Gray Swan membawa belasan benchmark dengan hasil publik, Hugging Face menyumbang INTIMA untuk mengevaluasi perilaku companionship AI, dan Scale AI menyumbang DistressBench untuk risiko interaksi manusia-AI serta FORTRESS untuk keamanan nasional. AfterQuery melatih ulang NVIDIA Nemotron 3.5 Super VL untuk mengurangi sycophancy, yaitu kecenderungan model menjawab sesuai apa yang ingin didengar pengguna, bukan yang objektif. Inflection AI melaporkan skor keamanan yang lebih baik setelah melatih ulang NVIDIA Nemotron 3 Super.

Beberapa mitra fokus pada langkah mitigasi lewat post-training: Applied Compute menawarkan mitigasi sesuai taksonomi, Reflection merilis Iris Safety Evaluations dan dua perangkat pengaman sumber terbuka, Cisco menyediakan model dan alat untuk keamanan kode serta deteksi pemanggilan tool, dan Goodfire bekerja sama dengan NVIDIA membangun safety monitor yang memeriksa aktivasi internal model untuk mendeteksi niat berbahaya. Model yang sudah dilatih ulang dapat dijalankan sebagai NVIDIA NIM microservices di Red Hat maupun sistem operasi lain.

Secara umum, post-training adalah tahap tambahan setelah model utama dilatih, di mana perilaku model disesuaikan lewat data dan umpan balik baru. Istilah sycophancy merujuk pada kecenderungan model menyesuaikan jawaban dengan selera pengguna, yang bisa menurunkan keakuratan. Taksonomi risiko pada dasarnya adalah daftar kategori bahaya yang disusun bersama agar semua pihak memakai istilah dan batasan yang sama saat menilai model. Seluruh taksonomi dan panduan evaluasi sudah tersedia di GitHub untuk umum.
