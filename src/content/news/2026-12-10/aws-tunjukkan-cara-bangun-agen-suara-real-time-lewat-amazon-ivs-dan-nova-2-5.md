---
title: "AWS tunjukkan cara bangun agen suara real-time lewat Amazon IVS dan Nova 2.5 Sonic"
summary: "AWS (10/12) mempublikasikan panduan teknis membangun agen suara percakapan di atas WebRTC menggunakan Amazon IVS Real-Time Streaming dan Amazon Nova 2.5 Sonic lewat Amazon Bedrock. Contoh kode menggabungkan aplikasi web dan layanan Go headless di Linux yang menjembatani audio pengguna dengan model suara secara latensi rendah."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/build-conversational-voice-agents-on-webrtc-with-amazon-ivs/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-10T21:29:28.000Z
draft: false
sourceTitle: "Build conversational voice agents on WebRTC with Amazon IVS"
categories: ["Standar Umum"]
---

Berdasarkan panduan teknis di blog Machine Learning AWS (10/12), perusahaan menunjukkan cara merakit agen suara percakapan yang berjalan di atas WebRTC dengan menggabungkan Amazon IVS Real-Time Streaming dan Amazon Nova 2.5 Sonic. Contoh kode yang dibagikan terdiri dari dua bagian: aplikasi web untuk pengguna dan layanan Go headless di Linux yang bertindak sebagai jembatan antara infrastruktur WebRTC dan model suara. Layanan Go tersebut bergabung ke sebuah stage Amazon IVS, menerima audio dari browser pengguna, lalu meneruskannya ke Nova 2.5 Sonic melalui Amazon Bedrock, dan mengembalikan jawaban lisan agen ke pengguna melalui jalur audio yang sama.

AWS menekankan bahwa kesan pertama pengguna terhadap agen suara ditentukan dalam beberapa detik pertama. Jika jawaban datang terlambat atau terputus-putus, percakapan kehilangan nuansa naturalnya, seberapa pun canggih model di baliknya. Karena itulah WebRTC dipilih sebagai protokol transport: audio dikirim melalui UDP, sehingga paket yang hilang tidak menahan paket di belakangnya seperti pada TCP. WebRTC juga sudah membawa fitur bawaan seperti jitter buffer untuk meratakan kedatangan paket dan adaptasi bit rate ketika kualitas jaringan berubah. Hasilnya, percakapan tetap mendekati real time meski pengguna berada di jaringan yang kurang stabil.

Amazon IVS Real-Time Streaming berperan sebagai lapisan WebRTC terkelola. Pengembang cukup membuat sebuah stage, membagikan token peserta singkat ke tiap pihak, dan AWS yang mengurus infrastruktur media: penskalaan, patching, hingga pemilihan rute audio lewat AWS global network agar latency tetap rendah di berbagai wilayah. Klien pengguna dapat bergabung lewat Amazon IVS Broadcast SDK untuk web, Android, maupun iOS, sementara sisi server agen memakai Linux Broadcast SDK yang baru dirilis, tersedia sebagai pustaka native dengan API C dan wrapper Go bernama ivsclient. Karena semua peserta bergabung ke stage yang sama dengan mekanisme token yang seragam, alur untuk menambahkan manusia, misalnya supervisor atau agen manusia, di kemudian hari menjadi lebih sederhana.

Secara umum, istilah stage di Amazon IVS merujuk pada ruangan virtual tempat peserta saling bertukar audio dan video secara real time, mirip konsep room di layanan komunikasi real-time lain. Token peserta adalah kredensial singkat yang selain dipakai untuk otentikasi, juga menentukan kemampuan peserta di stage, misalnya hak memublikasikan audio atau hanya mendengarkan. WebRTC sendiri adalah standar komunikasi real-time di peramban yang banyak dipakai untuk panggilan video dan audio langsung, sementara Amazon Bedrock adalah layanan AWS untuk mengakses model fondasi, termasuk keluarga Nova, lewat API terpadu. Dengan kombinasi ini, fokus pengembangan bisa bergeser dari urusan infrastruktur media ke desain percakapan dan logika agen itu sendiri.
