---
title: "NVIDIA Rilis Nemotron 3.5 Decision, Model Khusus untuk Pengambilan Keputusan Agen AI"
summary: "NVIDIA memperkenalkan Nemotron 3.5 Decision, model terbuka 8B parameter yang dirancang membuat keputusan cepat dan akurat pada setiap langkah kerja agen AI, mulai dari pemeriksaan keamanan hingga pemilihan rute."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T16:00:00.000Z
draft: false
sourceTitle: "NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents"
categories: ["Rilis Model","Fitur & Skills"]
---

NVIDIA memperkenalkan model terbuka terbaru bernama Nemotron 3.5 Decision yang dirancang khusus untuk mengambil keputusan cepat di setiap langkah kerja agen AI. Berdasarkan tulisan di blog NVIDIA Developer (15/12), model ini menjawab kebutuhan yang selama ini membuat agen AI melambat: setiap tindakan kecil—memilih alat yang tepat, memeriksa keamanan, memilah dokumen yang relevan—memerlukan pertimbangan yang jika diproses model bahasa besar akan menambah waktu dan biaya.

Bagi pengguna yang berinteraksi dengan agen AI, keputusan-keputusan kecil ini sering kali tidak terasa, tetapi menentukan apakah sebuah sistem terasa sigap atau lambat. Nemotron 3.5 Decision bekerja dengan cara berbeda dari model percakapan biasa. Pengguna memberikan tiga hal sekaligus: bukti atau konteks yang akan dinilai (misalnya tiket dukungan, dokumen, atau rencana tindakan agen), daftar pilihan jawaban, dan pertanyaannya. Model lalu mengembalikan probabilitas untuk setiap opsi tanpa menulis teks apa pun, sehingga aplikasi bisa langsung bertindak atau meneruskan kasus yang kurang yakin ke model lebih besar atau ke manusia.

Model ini menawarkan dua mode yang bisa diganti sesuai kebutuhan. Mode cepat membaca konteks sekali lalu menjawab banyak pertanyaan tentang konteks yang sama dalam satu lintasan, cocok untuk pemeriksaan berulang pada input yang identik. Mode akurat membaca konteks bersama setiap pertanyaan, sehingga penafsiran bukti bisa berbeda tergantung apa yang ditanyakan—berguna saat input panjang dan pertanyaan bervariasi.

Dalam hal performa, NVIDIA menyebut Nemotron 3.5 Decision mendarat di garis batas kecepatan-akurasi pada dua papan peringkat independen. Pada Decision Index di Hugging Face, model ini disebut memiliki latensi median sekitar 18 milidetik per keputusan pada satu GPU NVIDIA RTX PRO 6000, yang terendah di antara model dengan 5 hingga 10 miliar parameter. Pada benchmark local.ai dari EXO Labs yang dijalankan di NVIDIA DGX Spark, model ini juga disebut berada di titik optimal antara kecepatan dan akurasi.

Beberapa perusahaan besar sudah menguji model ini di kasus nyata. CrowdStride menyempurnakan model untuk memilah deteksi keamanan siber dan melaporkan peningkatan akurasi sekitar 15% dengan sekitar seperlima biaya komputasi. Harvey, platform AI untuk layanan hukum, menguji model ini pada pemeriksaan keamanan hukum dan menyebut hasilnya memiliki jumlah positif palsu paling sedikit di antara model yang dibandingkan. Thoughtworks, dalam benchmark asisten perbankan, melaporkan model ini menangkap lebih banyak upaya injeksi perintah dan data sensitif pelanggan, sekaligus memangkas waktu pemeriksaan dari 14,2 detik menjadi 0,48 detik per pesan.

Penggunaan lain yang disoroti NVIDIA meliputi pemilihan rute—memutuskan model, alat, atau sumber data mana yang menangani sebuah permintaan—serta pemilahan pesan dan dokumen. SAP menguji model ini pada alur kerja invoice-to-pay dan menyebutnya menjawab 98,7% dari 4.062 keputusan dengan benar. NVIDIA juga mengarahkan pengguna ke NeMo Switchyard, perangkat lunak yang dapat memakai model keputusan seperti Nemotron 3.5 Decision sebagai pengklasifikasi untuk memilih model yang tepat bagi setiap tugas.

Secara umum, model keputusan adalah kategori yang relatif baru: menurut NVIDIA, kategori ini muncul pada pertengahan September dan dalam hitungan minggu sudah menarik lebih dari 20% permintaan di OpenRouter, menjadikannya kategori terbesar kedua setelah model teks. Istilah "model keputusan" merujuk pada model yang dirancang khusus memilih dari daftar opsi terbatas dan mengembalikan skor keyakinan, bukan menghasilkan teks panjang—sehingga cocok dipasang di titik-titik perutean dan penjagaan dalam sistem AI. Nemotron 3.5 Decision tersedia mulai hari ini sebagai model terbuka yang dapat disesuaikan.
