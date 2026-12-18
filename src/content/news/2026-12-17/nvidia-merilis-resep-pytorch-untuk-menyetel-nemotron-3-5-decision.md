---
title: "NVIDIA merilis resep PyTorch untuk menyetel Nemotron 3.5 Decision"
summary: "NVIDIA membagikan panduan untuk menyesuaikan Nemotron 3.5 Decision dengan kategori dan label khusus. Dalam uji klasifikasi berita keuangan, akurasi model meningkat dari 54,9% menjadi lebih dari 91% setelah satu putaran pelatihan."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/fine-tune-nvidia-nemotron-3-5-decision-with-pytorch/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-17T18:00:00.000Z
draft: false
sourceTitle: "Fine-Tune NVIDIA Nemotron 3.5 Decision with PyTorch"
categories: ["Rilis Model","Fitur & Skills"]
---

NVIDIA merilis panduan PyTorch untuk menyetel Nemotron 3.5 Decision agar dapat mengelompokkan informasi sesuai kategori suatu bidang. Dalam blog resminya, NVIDIA (17/12) menjelaskan bahwa model terbuka berukuran 8 miliar parameter ini menerima konteks, pertanyaan, dan uraian pilihan hasil, lalu memberikan probabilitas untuk setiap pilihan dalam satu kali lintasan pemrosesan. Panduan tersebut memakai klasifikasi peristiwa keuangan sebagai contoh.

Sebuah berita tentang perusahaan, misalnya, dapat berkaitan dengan kejutan pendapatan, perubahan proyeksi bisnis, atau insiden keamanan siber. Agar model memilih label yang sesuai dengan kebutuhan riset, resep ini melatihnya menggunakan contoh berita yang sudah diberi label. Uji coba menggunakan sebagian data sintetis FinHeadlineMix dan taksonomi berisi 35 jenis peristiwa; label acuannya dibuat oleh model NVIDIA Nemotron 3 Super. Data eksperimen mencakup 189.990 berita untuk pelatihan, 10.000 untuk validasi, dan 10.151 untuk pengujian.

Menurut hasil yang dilaporkan NVIDIA, dua metode penyetelan—LoRA dan penyetelan penuh—menaikkan akurasi pengujian dari 54,9% menjadi lebih dari 91% setelah satu putaran pelatihan. NVIDIA juga melaporkan galat kalibrasi turun dari 39,91% menjadi di bawah 0,55%, sementara nilai negatif logaritma kemungkinan turun dari 2,92 menjadi sekitar 0,21. Setiap pelatihan selesai dalam waktu kurang dari dua jam pada satu unit komputasi NVIDIA GB200 NVL72 dengan empat GPU Blackwell.

Secara umum, LoRA menambahkan penyesuaian berukuran kecil sambil membiarkan bobot utama model tetap, sedangkan penyetelan penuh memperbarui bobot model secara lebih menyeluruh. Kalibrasi membantu menunjukkan apakah tingkat keyakinan model sejalan dengan ketepatan prediksinya; negatif logaritma kemungkinan mengukur kualitas probabilitas yang diberikan pada jawaban benar. Karena label acuan eksperimen dibuat oleh model lain, hasilnya menunjukkan kesesuaian dengan label tersebut, bukan dengan penilaian manusia yang dinyatakan dalam rilis.
