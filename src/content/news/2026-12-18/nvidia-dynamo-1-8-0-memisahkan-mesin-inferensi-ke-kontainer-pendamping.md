---
title: "NVIDIA Dynamo 1.8.0 memisahkan mesin inferensi ke kontainer pendamping"
summary: "Dynamo 1.8.0 memungkinkan mesin vLLM, SGLang, dan TensorRT-LLM berjalan dalam kontainer terpisah dari Dynamo. NVIDIA melaporkan peningkatan jumlah token yang disalurkan pada beban tinggi."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T17:00:00.000Z
draft: false
sourceTitle: "Run Any Inference Engine in Its Own Container with a More Modular Dynamo"
categories: ["Standar Umum"]
---

NVIDIA memperkenalkan opsi sidecar di Dynamo 1.8.0 agar mesin inferensi seperti vLLM, SGLang, dan NVIDIA TensorRT-LLM dapat berjalan tanpa modifikasi dalam kontainer terpisah. Dalam rilis resmi NVIDIA (18/12), perusahaan menyebut pendekatan ini memudahkan tim memperbarui Dynamo dan mesin inferensi secara terpisah, selama keduanya tetap kompatibel melalui antarmuka gRPC yang berversi.

Perubahan ini ditujukan bagi tim yang mengelola layanan AI dan ingin memakai mesin inferensi yang sudah mereka bangun atau uji tanpa mengikatnya pada komponen internal Dynamo. Kontainer pendamping berbasis Rust meneruskan permintaan dan mengalirkan token hasil model ke pengguna, tanpa bergantung pada Python di jalur permintaan. Menurut NVIDIA, pendekatan itu juga membantu pekerjaan dibagi ke beberapa inti CPU saat permintaan meningkat.

Dalam benchmark AgentX pada NVIDIA GB200 NVL72, NVIDIA melaporkan sidecar menyalurkan 20% lebih banyak token daripada backend Dynamo yang berjalan dalam proses yang sama, saat tingkat permintaan tinggi. Perusahaan menyebut sidecar menambahkan latensi sebesar 2 milidetik per permintaan pada pengujian tersebut. Kontainer terpisah juga memiliki log dan pemeriksaan kesehatan sendiri, sehingga operator dapat lebih mudah mengetahui apakah gangguan berasal dari Dynamo atau mesin inferensi.

Secara umum, sidecar adalah kontainer pendamping yang berjalan bersama aplikasi utama dalam satu pod Kubernetes untuk menambah fungsi tanpa mengubah aplikasi tersebut. Di sini, pemisahan itu memberi tim ruang untuk mengelola komponen perutean permintaan dan mesin yang menjalankan model secara lebih mandiri.
