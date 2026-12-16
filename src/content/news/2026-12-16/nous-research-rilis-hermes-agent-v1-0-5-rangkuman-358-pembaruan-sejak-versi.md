---
title: "Nous Research Rilis Hermes Agent v1.0.5, Rangkuman 358 Pembaruan Sejak Versi Sebelumnya"
summary: "Nous Research (16/12) merilis patch Hermes Agent v1.0.5 yang menggabungkan 358 pull request untuk CLI, aplikasi desktop, Microsoft Store, Docker, dan Hermes Cloud. Pembaruan mencakup fitur SSH, label mesin di Cloud, kontrol kamera, hingga integrasi Kling 4.5 Preview."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.5"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-16T13:28:21.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.5"
categories: ["Standar Umum"]
---

Berdasarkan catatan rilis di repositori GitHub mereka, Nous Research (16/12) mengumumkan patch Hermes Agent v1.0.5. Pembaruan ini merangkum 358 pull request yang digabungkan sejak versi v1.0.4, menyentuh CLI, aplikasi desktop, Microsoft Store, Docker, dan Hermes Cloud. Catatan teknis pengukuran pada commit e84079c39520 menunjukkan 1.413 non-merge commit, 1.694 berkas berubah dengan selisih +67.467 dan −12.060 baris kode, serta 44 isu yang ditutup.

Bagi pengguna yang sering berinteraksi dengan jendela obrolan panjang, pembaruan ini membawa perbaikan pada aplikasi desktop: balasan terbaru tetap terlihat saat jendela obrolan diubah ukurannya, sementara pengguna yang menggulir ke atas tetap bisa mempertahankan posisi baca. Pada sisi plugin, kini tersedia opsi untuk mengecualikan hasil edit skill dari tinjauan otomatis di latar belakang.

Sejumlah fitur baru juga disertakan. Mesin SSH kini bisa didaftarkan sebagai perangkat agent melalui perintah `hermes machines`, dan label mesin di Hermes Cloud ditampilkan saat kursor diarahkan ke entri terkait. Pengguna dapat mengatur volume suara notifikasi penyelesaian, mematikan pembukaan sidebar otomatis saat kursor melintas, serta melihat waktu reset kuota Codex. Untuk kebutuhan multimedia, rilis menambahkan Kling 4.5 Preview, audio referensi HappyWan, bingkai akhir video, dan kontrol kamera, lengkap dengan katalog plugin yang diperbarui.

Nous Research menjelaskan bahwa catatan rilis lengkap dan terstruktur untuk v1.1.0 akan menyusul, merangkum seluruh patch sejak v1.0.0 beserta sorotan dan daftar kontributor. Untuk memperbarui, pengguna desktop dapat memakai fitur pembaruan bawaan atau mengunduh build baru dari tabel unduhan, pengguna Microsoft Store cukup memperbarui lewat Store, pengguna CLI menjalankan `heres update` atau memasang ulang installer, sementara pengguna Docker dan Hermes Cloud dapat menarik image `nousresearch/hermes-agent:stable` atau `:latest`.

Secara umum, istilah patch merujuk pada pembaruan kecil yang memperbaiki bug dan menambahkan fitur tanpa menaikkan nomor versi utama, sementara pull request adalah usulan perubahan kode yang diajukan kontributor untuk ditinjau dan digabungkan ke basis kode bersama. Pola rilis seperti ini lazim dipakai proyek perangkat lunak terbuka agar pengguna mendapat perbaikan secara bertahap sembari menunggu catatan rilis besar berikutnya.
