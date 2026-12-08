---
title: "Nous Research Rilis Hermes Agent v1.0.0 \"Olympus\", Tandai Agent yang Bisa Dibiarkan Berjalan Terus"
summary: "Nous Research (08/12) merilis Hermes Agent v1.0.0 dengan kode nama Olympus. Rilis ini membawa tampilan Desktop dan Webapp baru, integrasi Hermes Cloud otomatis, serta kemampuan agent untuk mengendalikan komputer pengguna dari jarak jauh dengan persetujuan."
company: "Nous Research"
source: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T12:23:18.000Z
draft: false
sourceTitle: "Hermes Agent v1.0.0 — The Olympus Release"
categories: ["Rilis Model"]
---

Berdasarkan catatan rilis resmi Nous Research (08/12), Hermes Agent mencapai versi 1.0.0 dengan kode nama "The Olympus Release". Rilis ini dikemas sebagai tonggak transisi: dari versi 0.22.0 yang membuka jalan dan 0.23.0 yang membangun fondasi, kini Hermes diposisikan sebagai agent yang bisa dibiarkan berjalan terus. Sejak v0.23.0, tercatat sekitar 22.110 commit, 5.345 pull request yang digabungkan, dan kontribusi dari sekitar 2.300 kontributor.

Perubahan paling mencolok ada di tampilan. Desktop dan Webapp Hermes hadir dengan tata letak baru: satu bilah navigasi berisi Chats, Agents, Connections, Capabilities, Library, Routines, dan Settings; sidebar yang dikelompokkan berdasarkan mesin, agent, dan proyek; halaman ringkasan untuk tiap agent; serta tampilan terbagi di hampir semua halaman. Tata letak baru ini menjadi default, sementara tata letak klasik masih tersedia lewat satu tombol di bagian Appearance pada Settings. Bagi pengguna yang mengandalkan beberapa mesin sekaligus, mesin Hermes Cloud kini otomatis muncul di halaman Machines begitu mereka masuk ke akun Nous, tanpa perlu menempelkan URL atau token.

Fitur yang banyak ditunggu adalah kemampuan agent jarak jauh mengendalikan komputer lokal. Saat agent berjalan di mesin lain—misalnya Hermes Cloud, server SSH, atau URL remote—ia kini bisa menjalankan perintah terminal, membaca dan mengedit berkas, serta menggerakkan layar komputer tempat aplikasi Desktop terbuka. Fitur ini nonaktif secara default dan harus diaktifkan lewat menu Your computer di halaman Machines pada Settings, dengan opsi "Ask every time" yang menampilkan kartu persetujuan berisi pilihan izinkan sekali, izinkan untuk percakapan ini, atau tolak di dalam chat. Kunci API tetap disaring dari perintah yang dijalankan, dan persetujuan untuk perintah berbahaya tetap berlaku.

Di balik layar, Hermes juga dirancang untuk tetap hidup. Pemasangan baru menjalankan Hermes di latar belakang saat login, sehingga bot pesan, rutinitas, dan koneksi ke ponsel tetap aktif setelah komputer di-restart. Penambahan token bot atau pengaktifan channel kini terhubung dalam hitungan detik tanpa perlu memulai ulang aplikasi. Saat pembaruan memang memerlukan restart, agent akan menyelesaikan pekerjaan yang sedang berjalan terlebih dahulu sebelum memulai ulang, alih-alih memutus percakapan di tengah jalan. Ada pula sistem cache prompt yang mengelola dirinya sendiri: cache percakapan tetap hangat hanya selama lebih murah dibanding mengirim ulang, dengan hitung mundur yang ditampilkan di bilah status dan perintah /usage.

Subagent atau agent pembantu yang terhenti karena crash, restart, atau batas penggunaan kini bisa dilanjutkan di percakapan dan folder tersendiri, bukan dari awal. Daftar plugin juga hampir tiga kali lipat menjadi lebih dari 2.900 entri, dan semua server MCP (Model Context Protocol—standar untuk menghubungkan agent ke alat dan sumber data eksternal) kini bisa dikelola dari satu layar lewat perintah /mcp atau halaman Connections di Desktop, termasuk menyalakan dan mematikan tool secara langsung.

Secara umum, rilis 1.0.0 ini menandai perubahan orientasi produk: dari sekadar alat bantu yang dibuka saat dibutuhkan menjadi agent yang dianggap tinggal di mesin pengguna. Bagi pekerja yang mengandalkan bot dan rutinitas otomatis, ini berarti lebih sedikit intervensi manual; bagi yang peduli keamanan, kendali persetujuan dan pemfilteran kunci API menjadi catatan penting untuk dipahami sebelum mengaktifkan fitur kendali jarak jauh.
