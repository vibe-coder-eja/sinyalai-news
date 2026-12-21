---
title: "Meta merilis Muse Glimmer 1.5, model 30 miliar parameter untuk pemrograman"
summary: "Muse Glimmer 1.5 menerima teks, gambar, dan video, serta menghasilkan teks. Meta menyebut model ini mendukung konteks lebih dari satu juta token dan dirancang untuk menjalankan tugas pemrograman serta alur kerja berbasis agen secara lokal."
company: "Meta"
source: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T00:00:00.000Z
draft: false
sourceTitle: "meta-models/Muse-Glimmer-1.5-30B"
categories: ["Standar Umum"]
---

Berdasarkan halaman model Meta (18/12), Meta merilis Muse Glimmer 1.5, model sekitar 30 miliar parameter yang dirancang untuk pemrograman, tugas bertahap berbasis agen, dan penggunaan lokal. Model ini menerima masukan teks, gambar, dan video, lalu menghasilkan teks, dengan kapasitas konteks lebih dari satu juta token.

Meta menyatakan model ini lebih baik daripada versi 1.0 dalam menyelesaikan tugas pemrograman kompleks dan rangkaian pekerjaan yang memerlukan beberapa langkah serta penggunaan alat. Bagi pengembang, model seperti ini diarahkan untuk membantu pekerjaan yang melibatkan membaca kode, memakai alat, lalu melanjutkan ke tahap berikutnya. Klaim kemampuan tersebut berasal dari Meta, bukan evaluasi independen yang tercantum pada halaman model.

Untuk penggunaan lokal, repositori ini menyediakan bobot penuh BF16, sementara keluarga modelnya juga mencakup versi terkuantisasi NVFP4 dan INT4 yang disesuaikan untuk jenis perangkat keras berbeda. Meta melaporkan penurunan akurasi rata-rata dibanding model penuh sebesar 1,3 persen untuk NVFP4 dan 2 persen untuk INT4. Perusahaan juga merilis muse-inference, perangkat lunak yang menjalankan model sebagai server lokal dan mendukung penggunaan alat serta beberapa sesi sekaligus.

Secara umum, kuantisasi menyimpan bobot model dengan representasi angka yang lebih ringkas agar model lebih praktis dijalankan pada perangkat keras tertentu; hasilnya dapat berbeda menurut format dan perangkat. Halaman model mencantumkan lisensi Apache 2.0.
