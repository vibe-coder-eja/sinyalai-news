---
title: "Hugging Face Bahas Kendali Microduck dengan Isaac Sim dan Agen AI"
summary: "Hugging Face memaparkan cara mengembangkan dan menguji aplikasi agen untuk robot Microduck di NVIDIA Isaac Sim. Aplikasi berjalan di Jetson Orin Nano dan menggunakan kamera robot untuk memahami lingkungan simulasi."
company: "Hugging Face"
source: "https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T17:08:49.000Z
draft: false
sourceTitle: "From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano"
categories: ["Fitur & Skills"]
---

Pengembang kini dapat memakai API bawaan Microduck untuk membuat dan menguji aplikasi robot di NVIDIA Isaac Sim. Dalam tulisan di blog Hugging Face (21/12), perusahaan memaparkan tutorial yang menghubungkan perintah teks dan pengamatan kamera dengan kendali robot melalui agen AI yang berjalan di Jetson Orin Nano.

Aplikasi tersebut menggunakan Hermes sebagai agen, Nemotron 3.5 Bolt E2B 2GB untuk memahami bahasa dan memilih alat, serta Cosmos 3 Edge untuk menganalisis video kamera. Menurut rilis, kedua model berjalan secara lokal di Jetson. Pengendali robot dari Pollen juga berjalan di perangkat itu dan mengirim perintah gerak ke Microduck.

Dalam pengujian, workstation dengan GPU menjalankan Isaac Sim dan mesin fisika Newton untuk menirukan gerakan robot serta lingkungannya. Simulator mengirimkan kembali data seperti posisi sendi dan pembacaan sensor, sehingga pengembang dapat mengulang skenario dalam kondisi yang terkontrol. Aplikasi memakai antarmuka yang sama untuk robot simulasi maupun fisik; penerapan pada Microduck fisik disebut sebagai rencana lanjutan, sedangkan tutorial ini menggunakan simulasi.

Bagi pengembang robot, pendekatan ini memungkinkan aplikasi dicoba pada perangkat Jetson yang dituju tanpa harus menjalankan pengujian awal pada robot fisik. Secara umum, pengujian perangkat keras dalam lingkar kendali menghubungkan perangkat pengendali nyata dengan lingkungan simulasi, agar perangkat lunak dapat diuji sambil menerima umpan balik dari sistem yang ditirukan.
