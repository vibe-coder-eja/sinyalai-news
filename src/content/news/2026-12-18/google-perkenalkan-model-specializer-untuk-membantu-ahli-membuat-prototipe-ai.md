---
title: "Google Perkenalkan Model Specializer untuk Membantu Ahli Membuat Prototipe AI"
summary: "Model Specializer adalah sistem riset eksperimental Google yang membantu ahli bidang tertentu menyesuaikan model AI dengan data mereka sendiri melalui pemeriksaan data, optimasi prompt, dan penyetelan model."
company: "Google"
source: "https://research.google/blog/beyond-the-bottleneck-rapid-ai-prototyping-with-model-specializer/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T16:53:57.000Z
draft: false
sourceTitle: "Beyond the bottleneck: Rapid AI prototyping with Model Specializer"
categories: ["Standar Umum"]
---

Google memperkenalkan Model Specializer, sistem riset eksperimental berbasis agen otonom yang membantu ahli bidang tertentu menyesuaikan model bahasa besar dengan data mereka sendiri. Dalam tulisan di blog Google (18/12), perusahaan menjelaskan bahwa sistem ini mengotomatiskan pemeriksaan data, penyempurnaan instruksi untuk model, dan penyetelan model agar pakar dapat menguji gagasan tanpa harus menunggu tim rekayasa pembelajaran mesin menyiapkan setiap tahapnya.

Bayangkan seorang peneliti memiliki kumpulan data dan pertanyaan khusus, tetapi belum tahu cara menyiapkannya agar aman dipakai untuk menguji model. Pengguna Model Specializer dapat memberikan lokasi data dan menjelaskan tujuan dengan bahasa sehari-hari; sistem lalu membantu merumuskan masalah, memeriksa data, serta merekomendasikan model awal seperti Gemini Flash, Gemma, atau MedGemma. Setelah itu, sistem memilih apakah akan menggunakan penyetelan halus terawasi atau optimasi prompt otomatis.

Dalam evaluasi simulasi pada 13 kumpulan data klinis, biomedis, dan tugas yang bermanfaat bagi masyarakat, Google melaporkan bahwa sistem mengikuti praktik pembelajaran mesin yang tepat dan berhasil menentukan masalah, menyiapkan data, serta menyarankan strategi pemodelan dalam 98% kesempatan. Pada lima tugas utama, kinerja meningkat dalam 76% percobaan; sistem mempertahankan model awal bila penyetelan tidak membantu. Dibandingkan model yang belum disetel, kenaikan rata-rata yang dilaporkan mencapai 11,7 poin persentase untuk model berbobot terbuka dan 7,5 poin untuk model yang diakses melalui API. Alur kerja selesai dalam sekitar lima giliran percakapan dan rata-rata kurang dari 1,5 jam, dengan beberapa tugas selesai sekitar 45 menit. Angka-angka ini berasal dari pengujian simulasi yang dilaporkan Google, sehingga tidak dengan sendirinya menunjukkan hasil yang sama pada penggunaan nyata.

Salah satu contoh yang diberikan adalah pemeriksaan komentar berbahaya dalam kumpulan data Civil Comments. Karena komentar berbahaya mencakup kurang dari 0,2% data, model yang selalu menganggap komentar aman dapat memperoleh akurasi 99,8% tanpa benar-benar mengenali komentar berbahaya. Model Specializer mendeteksi ketimpangan itu, menolak akurasi mentah sebagai ukuran yang memadai, lalu memilih skor macro-F1 yang memperhitungkan kategori langka dan umum secara seimbang. Untuk data rekam medis yang mencakup banyak catatan dari pasien yang sama, sistem juga mengelompokkan catatan agar data pasien tidak tersebar sekaligus ke bagian pelatihan dan pengujian.

Secara umum, penyetelan halus melatih model dengan contoh yang lebih sesuai untuk tugas tertentu, sedangkan optimasi prompt memperbaiki instruksi yang diberikan kepada model. Pembagian data yang keliru dapat membuat hasil pengujian tampak lebih baik daripada kemampuan sebenarnya, sementara ukuran seperti macro-F1 membantu ketika jumlah contoh tiap kategori sangat berbeda.
