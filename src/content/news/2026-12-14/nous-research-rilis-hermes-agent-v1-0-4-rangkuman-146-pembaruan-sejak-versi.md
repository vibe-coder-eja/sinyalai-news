---
title: "Nous Research Rilis Hermes Agent v1.0.4, Rangkuman 146 Pembaruan Sejak Versi Sebelumnya"
summary: "Nous Research (14/12) merilis Hermes Agent v1.0.4 sebagai patch yang menggabungkan sekitar 146 pull request sejak v1.0.3. Pembaruan menyentuh aplikasi desktop, CLI, Docker, dan Hermes Cloud, dengan catatan rilis lengkap menyusul di v1.1.0."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.4"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T15:00:28.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.4"
categories: ["Standar Umum"]
---

Nous Research (14/12) merilis Hermes Agent v1.0.4, sebuah patch yang menggabungkan sekitar 146 pull request yang masuk sejak versi v1.0.3. Rilis ini dikemas stabil untuk semua kanal distribusi sekaligus: aplikasi desktop di macOS, Windows, dan Linux, aplikasi di Microsoft Store, CLI (antarmuka baris perintah), Docker, dan Hermes Cloud.

Pembaruan ini diukur dari satu titik commit dan mencatatkan 480 commit non-merge yang menyentuh 1.353 berkas, dengan total perubahan sekitar 59.788 baris tambah dan 14.989 baris hapus. Nous Research menyebutkan 49 isu juga ikut ditutup dalam periode yang sama. Catatan rilis lengkap dan rapi untuk periode ini sengaja tidak disertakan di v1.0.4 dan akan diterbitkan bersama v1.1.0 nanti, yang akan mendokumentasikan seluruh perubahan sejak v1.0.0 beserta kredit kontributor.

Daftar perubahannya sengaja diringkas di halaman rilis tanpa penjelasan rinci per fitur. Beberapa di antaranya: pelengkapan otomatis di composer yang mengambil dari riwayat perintah seperti di CLI, daftar model yang kini segar setiap dibuka, indikator gelombang suara dan kata-kata langsung saat panggilan suara dan dikte, tombol dikte yang dijadikan satu sakelar on/off, tampilan About & Updates yang mencantumkan setiap mesin dengan versinya sendiri, kemampuan masuk ke penyedia yang memakai CLI langsung dari aplikasi desktop, sakelar on/off untuk eksekusi jarak jauh di komputer sendiri, pembaruan otomatis plugin yang aktif secara bawaan, penghitung waktu masa percoba gratis, serta opsi Responses-API compaction_trigger untuk perintah /compress manual pada rute yang memenuhi syarat. Nous Research juga menambahkan kunci konfigurasi security.require_https_downloads agar pengguna bisa memilih keluar dari mirror npm tanpa HTTPS, serta mekanisme kunci lintas-proses untuk penulisan konfigurasi agar tidak saling timpa.

Untuk pemasangan, aplikasi desktop akan memperbarui dirinya sendiri, sementara pengguna CLI cukup menjalankan perintah pembaruan. Pengguna Docker dan Hermes Cloud dapat menarik image nousresearch/hermes-agent:stable. Nous Research juga menyertakan catatan kecil untuk pengguna Windows di v1.0.3: setelah pembaruan selesai, buka ulang Hermes dari Start karena updater versi sebelumnya memasang v1.0.4 tetapi tidak bisa membukanya kembali; mulai v1.0.4, aplikasi akan membuka dirinya sendiri setelah pembaruan.

Secara umum, istilah patch release merujuk pada pembaruan yang memperbaiki bug dan menyempurnakan fitur tanpa menambah perubahan besar, sehingga pengguna yang sudah memakai versi sebelumnya biasanya bisa naik versi tanpa khawatir kehilangan data. Rilis semacam ini lazim di perangkat lunak yang aktif dikembangkan, karena menarik ratusan kontribusi kecil dari banyak kontributor sekaligus. Dua pengujian end-to-end pada desktop Linux memang gagal dalam proses rilis dan diterima dengan catatan, sebuah praktik yang umum ketika tim sengaja mempublikasikan tanpa menunggu perbaikan minor agar pengguna tetap mendapat pembaruan tepat waktu.
