---
title: "OpenAI dan Ligo Biosciences rilis CryoAnalysisBench untuk uji kemampuan AI di analisis cryo-EM"
summary: "OpenAI (10/12) memperkenalkan CryoAnalysisBench, benchmark berisi 100 tugas cryo-EM yang dibangun bersama Ligo Biosciences. Model GPT-6.2 Astra dilaporkan dapat merekonstruksi struktur molekuler dari data mikroskop elektron dan menandingi hasil analis manusia pada beberapa kasus."
company: "OpenAI"
source: "https://openai.com/index/reconstructing-molecular-structures-with-ai"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T08:00:00.000Z
draft: false
sourceTitle: "Reconstructing molecular structures with AI"
categories: ["Rilis Model"]
---

OpenAI (10/12) mengumumkan CryoAnalysisBench, sebuah benchmark berisi 100 tugas untuk menguji kemampuan agen AI dalam menganalisis data cryo-electron microscopy (cryo-EM). Benchmark ini dikembangkan bersama Ligo Biosciences dan mencakup tiga kategori utama: rekonstruksi peta densitas, pembangunan model atom, serta peningkatan resolusi lokal pada beragam kompleks molekuler.

Dalam rilis tersebut, OpenAI memaparkan hasil awal menggunakan GPT-6.2 Astra. Model ini diminta merekonstruksi peta densitas dari rekaman mentah mikroskop dan membangun model atom dari peta densitas beserta sekuens protein yang diberikan. Menurut OpenAI, pada beberapa dataset Astra menghasilkan peta dengan resolusi yang mendekati atau setara dengan struktur yang dibuat analis manusia, tanpa mengandalkan perangkat lunak khusus cryo-EM seperti RELION atau Coot. Sebagai gantinya, agen tersebut menulis kode komputasinya sendiri dan menggunakan hasil antara untuk memandu analisis.

Pada salah satu pengujian, Astra memproses rekaman mentah 20S proteasome dan menghasilkan peta dengan resolusi 2,2 Å yang disebut setara dengan hasil pakar. Untuk dataset tertentu, proses yang biasanya memakan waktu berminggu-minggu dapat diselesaikan dalam hitungan jam. Dari 100 tugas dalam benchmark, 50 menguji rekonstruksi peta, 30 menguji pembangunan model dari peta, 10 menguji alur lengkap dari rekaman mentah hingga model atom, dan 10 menguji peningkatan resolusi lokal. Agen dijalankan dalam container terisolasi tanpa akses internet dan dinilai berdasarkan kemiripan output-nya dengan struktur yang dihasilkan ahli.

Cryo-EM adalah teknik pencitraan yang memungkinkan peneliti menentukan struktur molekul besar dengan memvisualisasikan partikel dalam lapisan es tipis. Mikroskop menghasilkan gambar dua dimensi yang sangat bising dalam orientasi berbeda, dan mengubahnya menjadi peta tiga dimensi memerlukan komputasi intensif serta penilaian ahli di setiap tahap. Karena prosesnya panjang, kecepatan iterasi antara eksperimen dan pemahaman biologis sering terhambat.

Secara umum, hasil ini menunjukkan potensi agen AI untuk mengambil alih sebagian besar pekerjaan analisis yang memakan waktu dalam cryo-EM, mulai dari menulis perangkat lunak pemrosesan hingga menafsirkan hasil antara. OpenAI menyebut kemampuan ini sebagai indikasi bahwa model GPT dapat melakukan penalaran langsung atas data cryo-EM mentah, sehingga riset struktural yang menjadi dasar penemuan obat dapat bergerak lebih cepat.
