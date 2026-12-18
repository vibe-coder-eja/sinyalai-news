---
title: "Hugging Face rilis adapter LoRA Qwen4 untuk agen coding di tiga tingkat penalaran"
summary: "Hugging Face memperkenalkan adapter LoRA untuk Qwen4-35B-A3B di agen coding Pi, yang dilatih agar bekerja pada tingkat penalaran low, high, dan xhigh. Pada SWE-bench Pro Hard, perusahaan melaporkan penggunaan token lebih rendah dibandingkan model dasar pada perbandingan tertentu."
company: "Hugging Face"
source: "https://huggingface.co/blog/qwen4-harness-adapters"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T00:00:00.000Z
draft: false
sourceTitle: "The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level"
categories: ["Fitur & Skills"]
---

Hugging Face (18/12) memperkenalkan adapter LoRA untuk Qwen4-35B-A3B yang dirancang agar agen coding Pi dapat bekerja pada tiga tingkat upaya penalaran: low, high, dan xhigh. Menurut perusahaan, pada tolok ukur SWE-bench Pro Hard, adapter di tingkat high memakai 21% lebih sedikit token keluaran per percobaan yang berhasil dibandingkan model dasar di tingkat low. Pada tingkat high, keduanya mencatat tingkat penyelesaian 69,3% dalam rata-rata tiga percobaan per tugas.

Perbandingan itu menunjukkan penggunaan token, bukan bahwa adapter selalu lebih hemat pada semua pekerjaan. Hugging Face juga menjelaskan bahwa peningkatan yang diperoleh model pada satu tingkat penalaran sebelumnya tidak selalu terbawa ke tingkat lain. Salah satu kemungkinan penyebabnya adalah templat percakapan mengubah instruksi sistem sesuai tingkat upaya, sementara adapter yang dilatih pada satu tingkat hanya menerima satu versi instruksi tersebut.

Bagi pengembang yang meminta agen memeriksa kode atau menjalankan perintah terminal, tingkat penalaran menentukan seberapa banyak upaya yang diarahkan untuk menyelesaikan tugas. Adapter ini dilatih untuk satu model dan satu agen, tetapi mencakup ketiga tingkat tersebut. Agen bekerja di dalam harness, yaitu perangkat lunak yang menyusun instruksi bagi model dan memberinya akses ke alat yang diperlukan.

Hugging Face menggunakan pembelajaran penguatan dengan AsyncGRPOTrainer dari TRL, pada tugas rekayasa perangkat lunak dan terminal dari kumpulan data UltraTerminal. Perusahaan juga membagikan resep pelatihannya. Adapter dibuat dengan LoRA, metode yang melatih sekumpulan bobot tambahan tanpa mengubah bobot dasar model; Hugging Face menyebut pendekatan ini dapat mengurangi token keluaran dan pemanggilan alat untuk setiap tugas yang berhasil.

Adapter dapat diambil untuk digunakan, atau model gabungannya dijalankan secara lokal melalui llama.cpp. Secara umum, tingkat penalaran memberi model arahan tentang seberapa besar upaya yang perlu dicurahkan; adapter seperti ini menyesuaikan perilaku model tanpa harus melatih ulang seluruh bobot dasarnya.
