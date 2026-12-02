---
title: "Nous Research Rilis Hermes Agent v0.23.6, Rangkum 586 Pembaruan Sejak Versi Sebelumnya"
summary: "Nous Research (02/12) merilis Hermes Agent v0.23.6 sebagai patch yang menggabungkan sekitar 586 pull request dari versi sebelumnya. Pembaruan ini mengubah integrasi Feishu, QQ Bot, DingTalk, dan Weixin menjadi plugin, serta menghapus dua penyedia memori bawaan."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-02T05:35:59.000Z
draft: false
sourceTitle: "Hermes Agent v0.23.6"
categories: ["Standar Umum"]
---

Berdasarkan catatan rilis di GitHub, Nous Research (02/12) merilis Hermes Agent v0.23.6, sebuah patch yang menggabungkan sekitar 586 pull request yang sebelumnya masuk sejak versi v0.23.5. Rilis ini dikemas stabil untuk dipasang lewat CLI dan installer di GitHub, aplikasi Microsoft Store, Docker, serta Hermes Cloud. Catatan rilis lengkap untuk periode ini baru akan diterbitkan bersama versi v0.24.0.

Perubahan yang paling terasa untuk sebagian pengguna adalah status empat integrasi pesan populer. Feishu atau Lark, QQ Bot, DingTalk, dan Weixin kini berjalan sebagai plugin, bukan lagi sebagai bagian inti aplikasi. Pengguna yang sudah memakai integrasi tersebut akan otomatis mendapat plugin terpasang; Feishu dipasang secara bawaan dan tetap dalam kondisi diam sampai dikonfigurasi. Selain itu, dua penyedia memori bawaan, ByteRover dan RetainDB, dihapus dari rilis ini.

Secara angka, sejak v0.23.5 tercatat 2.533 commit non-merge yang menyentuh 4.998 berkas, dengan total penambahan 165.466 baris dan pengurangan 103.936 baris, serta 974 isu yang ditutup. Angka-angka ini berasal dari pengukuran internal Nous Research pada commit a6d60eda2aa6, jadi pembaca perlu melihatnya sebagai klaim perusahaan, bukan hasil audit independen.

Ada pula deretan pembaruan yang sengaja tidak dirinci di catatan rilis ini dan akan dijelaskan utuh di v0.24.0. Di antaranya: kotak masuk cron untuk hasil tugas terjadwal di aplikasi Desktop dan Web, opsi `/loop --forever` dan `--later`, sakelar `/mute` per-chat, bilah status dan `/usage` yang menampilkan apakah prompt cache aktif atau dingin beserta sisa waktunya, peringatan sebelum sesi Nous Portal kedaluwarsa, penangkapan pesan Matrix saat gateway sempat down, pengumpulan beberapa login per profil untuk penyedia agent-CLI, pengganda biaya pada pemilih model berjendela, penyematan build WhatsApp Web di config.yaml, konsolidasi slash command dengan `/verbose` sebagai satu perintah detail, mode grafik bertipe untuk skill llm-wiki, serta pembaruan katalog plugin.

Cara pemasangan dan pembaruan berbeda-beda tergantung media. Aplikasi Microsoft Store akan memperbarui lewat Store. Aplikasi Desktop yang dipasang dari installer .exe atau .dmg tidak berubah di rilis ini dan akan ikut pembaruan pada rilis bundel berikutnya. Pengguna CLI cukup menjalankan `hermes update` atau memasang ulang lewat one-liner installer. Pengguna Docker dan Hermes Cloud menarik image `nousresearch/hermes-agent:stable` atau `:latest`.

Secara umum, istilah plugin merujuk pada modul tambahan yang dipasang terpisah dari inti aplikasi, sehingga fitur bisa diperbarui atau dihapus tanpa menyentuh kode utama. Pola ini lazim dipakai agar pembaruan tidak selalu mengharuskan rilis versi besar. Pengguna yang mengandalkan integrasi pesan Feishu, QQ Bot, DingTalk, atau Weixin perlu memastikan plugin terpasang dan dikonfigurasi, sementara mereka yang memakai ByteRover atau RetainDB perlu mencari penyedia memori lain karena keduanya sudah tidak tersedia di rilis ini.
