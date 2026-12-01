---
title: "NVIDIA Groq 3 LPX: Akselerator Khusus untuk Model Keputusan di Agent Watchdog"
summary: "NVIDIA memperkenalkan Groq 3 LPX sebagai bagian dari platform Vera Rubin, dirancang untuk menjalankan decision model pada alur keamanan agen AI dengan latensi rendah. Benchmark internal NVIDIA menunjukkan LPX melayani model keputusan hingga 20x lebih cepat dibanding perangkat keras umum di industri keamanan siber."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/reduce-decision-model-latency-for-agent-security-with-nvidia-groq-3-lpx/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-01T19:58:05.000Z
draft: false
sourceTitle: "Reduce Decision-Model Latency for Agent Security with NVIDIA Groq 3 LPX"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan tulisan di blog developer NVIDIA (01/12), Groq 3 LPX adalah komponen terbaru dari platform Vera Rubin yang berfungsi sebagai akselerator khusus untuk decision model, yaitu model yang menghasilkan satu keputusan beserta nilai probabilitasnya, bukan deretan teks seperti model bahasa pada umumnya. NVIDIA merancang LPX untuk mendukung alur agent watchdog, sistem yang memeriksa setiap pesan, permintaan, dan pemanggilan alat yang dilakukan agen AI sebelum dieksekusi di lingkungan perusahaan.

LPX ditempatkan di tingkat rak dan mengandalkan eksekusi deterministik yang dijadwalkan oleh compiler pada 256 LPU per rak. Menurut NVIDIA, pendekatan ini menjaga latensi pada persentil ke-95 (P95) tetap dalam kisaran 2% dari latensi median, sehingga keputusan dapat dihasilkan secara konsisten cepat. Dalam pengukuran dengan penyedia keamanan siber, NVIDIA melaporkan LPX memberikan latensi median 11x lebih rendah dan latensi P95 26x lebih rendah untuk keputusan menggunakan Gemma 4 31B, sekitar 17x lebih rendah untuk ModernBERT, dan sekitar 30x lebih cepat untuk model Clef 27B pada panjang konteks 8K dan 16K. Angka-angka ini ditulis NVIDIA sebagai hasil benchmark internal mereka.

Vera Rubin sendiri merupakan platform yang menggabungkan Vera CPU, GPU Rubin, ConnectX SuperNIC, BlueField-4 DPU, dan Spectrum-X Ethernet dalam satu sistem tujuh chip untuk beban kerja agen. NVIDIA juga menyediakan OpenShell, runtime agen sumber terbuka yang berfungsi sebagai lapisan keamanan awal, sementara LPX menjalankan decision model di atasnya. Contoh decision model yang dimaksud antara lain Jev dari TypeSafeAI dan Clef versi sumber terbuka, yang masing-masing menghasilkan keputusan bertipe boolean, skor, atau pilihan.

Secara umum, decision model bekerja dengan menerima konteks dan tipe keputusan, lalu mengeluarkan satu keputusan lengkap dengan probabilitasnya. Jika probabilitas keluaran berada di bawah ambang kepercayaan, konteks dan hasil keputusan dapat diteruskan ke model yang lebih besar untuk penilaian lanjutan. Pola ini membuat satu sesi agen dapat melibatkan puluhan hingga ratusan keputusan tanpa menambah waktu tunggu yang berarti, sehingga pemeriksaan keamanan bisa berjalan di setiap titik rawan serangan.
