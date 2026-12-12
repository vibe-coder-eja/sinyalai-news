---
title: "Hugging Face (10/12): Color percepat pengembangan asisten suara beta pakai model terbuka"
summary: "Color mempublikasikan pembaruan teknis pengembangan asisten suara berbasis AI-nya dengan memanfaatkan kerangka speech-to-speech dari Hugging Face. Perubahan utama meliputi deteksi giliran bicara yang lebih ringan dan cepat, serta penyajian suara skala besar lewat vLLM-Omni tanpa perlu mempertahankan fork kode sendiri."
company: "Hugging Face"
source: "https://huggingface.co/blog/color-speech"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T00:00:00.000Z
draft: false
sourceTitle: "Accelerating Color’s beta development with open models"
categories: ["Rilis Model"]
---

Color mengumumkan pembaruan teknis pada asisten suara berbasis AI miliknya dalam tulisan di blog Hugging Face (10/12). Perusahaan menjelaskan bahwa mereka membangun Color sebagai asisten yang mampu mengingat hal-hal penting bagi pengguna dan menangani urusan sebelum diminta, sehingga pengguna bisa lebih fokus pada kehidupan sehari-hari. Untuk mencapai kemampuan percakapan real-time yang peka terhadap konteks, Color mengandalkan kerangka speech-to-speech (S2S) terbuka dari Hugging Face sebagai fondasi pipeline suaranya.

Color mengadaptasi kerangka tersebut di atas pipeline orkestrasi LiveKit Agents yang sudah berjalan, dengan mengganti komponen tertentu seperti model pendeteksi giliran bicara (endpointing) dan mesin inferensi STT/TTS. Hasilnya adalah sistem modular yang memungkinkan Color memutuskan kapan harus merespons dan bagaimana nada suaranya saat berbicara. Seluruh model yang digunakan bersifat open-weights, sementara LiveKit dan vLLM merupakan proyek sumber terbuka.

Perubahan paling signifikan terjadi pada bagian deteksi giliran bicara. Pada versi alpha, sistem sering salah menafsirkan jeda singkat sebagai akhir kalimat, misalnya tidak bisa membedakan jawaban tegas dengan jawaban yang masih ragu, sehingga Color terlalu sering memotong pembicaraan. Color kemudian mengganti model endpointing LiveKit Multilingual dengan Pipecat Smart Turn v3.2, yang menganalisis cara pengguna berbicara, bukan hanya isi transkripnya. Model baru ini hanya berukuran 8,68 MB, atau 98% lebih kecil dari model sebelumnya.

Color melaporkan hasil eksperimen berpasangan dengan rekaman suara yang sama: waktu tunggu median untuk panggilan detektor turun 61%, dan tingkat pemrosesan giliran bicara yang terlalu cepat turun 25%. Waktu penyiapan jalur input suara berkurang dari 1,63 detik menjadi 178 milidetik (penurunan 89%), sementara pemakaian CPU untuk memproses satu menit audio turun dari 6,33 detik-CPU menjadi 3,45 detik (penurunan 45%).

Pada sisi penyajian suara, Color sebelumnya harus mempertahankan fork sendiri dari mesin inferensi vLLM-Omni untuk menjalankan model Qwen3-TTS yang disesuaikan dengan suara Color. Pendekatan ini membuat pembaruan upstream sulit diikuti. Lewat klien Qwen speech dari kerangka S2S Hugging Face, Color cukup mengemas profil speaker berisi embedding dan kode audio referensi dalam berkas 11 KB, alih-alih membangun image vLLM-Omni khusus berukuran multi-gigabita. Color menyebut profil ringkas ini menjaga kontinuitas nada suara antar giliran bicara dalam satu sesi pengguna.

Secara umum, model dengan bobot terbuka (open-weights) adalah model AI yang parameter-parameternya bisa diunduh dan dijalankan secara mandiri, sementara kerangka orkestrasi seperti LiveKit Agents berperan mengatur alur percakapan, pemanggilan alat, dan penanganan interupsi antar komponen. Pendekatan modular yang dipilih Color memungkinkan setiap bagian pipeline, mulai dari deteksi suara hingga sintesis ucapan, diganti atau diperbarui ketika model terbuka yang lebih baik muncul di komunitas.
