---
title: "AWS Quick menghadirkan konektor Harvey untuk alur kerja tim hukum"
summary: "Konektor Harvey Legal AI di AWS Quick memungkinkan tim hukum internal menggabungkan analisis dokumen dan riset hukum dengan data bisnis, lalu menyimpan proses berulang sebagai Skill."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/build-agentic-workflows-for-in-house-legal-teams-with-aws-quick-and-harvey/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T19:38:45.000Z
draft: false
sourceTitle: "Build agentic workflows for in-house legal teams with AWS Quick and Harvey"
categories: ["Fitur & Skills","Kerjasama Industri","Riset & Kebijakan"]
---

Dalam rilisnya, AWS (22/12) memperkenalkan konektor Harvey Legal AI di AWS Quick agar tim hukum internal dapat menggabungkan analisis hukum, dokumen perusahaan, dan data bisnis dalam satu alur kerja. Contoh yang dibahas mencakup penyusunan memo pajak lintas negara dan peninjauan klausul di sejumlah perjanjian. Proses yang sudah disusun juga dapat disimpan sebagai Skill, yaitu instruksi kerja yang bisa digunakan kembali.

AWS Quick bertindak sebagai ruang kerja dan pengatur tugas: ia memecah permintaan menjadi langkah-langkah, lalu memanggil alat Harvey yang sesuai. Harvey menyediakan analisis hukum, termasuk jawaban berdasarkan dokumen dalam Harvey Vault atau sumber pengetahuan hukum khusus. Untuk menghubungkan keduanya, sistem memakai Model Context Protocol (MCP), standar terbuka yang menjadi antarmuka bagi aplikasi AI untuk menemukan dan menggunakan alat eksternal. Jawaban dari Vault dan sumber pengetahuan menyertakan kutipan rujukan agar pengacara dapat memeriksa dokumennya.

Dalam contoh riset pajak lintas negara, alur kerja dapat diarahkan untuk memilih sumber riset yang tepat dan mempertahankan kutipan saat menyusun memo. Untuk peninjauan klausul, tim dapat meminta analisis atas sekumpulan perjanjian. Skill menyimpan langkah, titik pemeriksaan, dan format keluaran yang diinginkan, sehingga anggota tim lain dapat memulai dari proses yang sama. Quick juga dapat menggabungkan temuan Harvey dengan data bisnis, seperti pelacak kontrak, dasbor, atau laporan pengeluaran.

Konektor mengikuti akses pengguna yang masuk: ia hanya dapat melihat Vault dan sumber pengetahuan yang memang bisa dibuka oleh akun tersebut. Setiap orang masuk dengan akun Harvey masing-masing, dan Harvey perlu mengaktifkan akses MCP untuk ruang kerja mereka. Konektor tersedia di katalog industri AWS Quick yang masih dalam tahap pratinjau, sementara server MCP Harvey berada dalam akses awal; untuk pekerjaan di luar alat yang tersedia, pengacara tetap menggunakan aplikasi web Harvey.

Secara umum, alur kerja agen AI menggabungkan beberapa langkah dan alat untuk membantu menyelesaikan tugas, tetapi hasilnya tetap perlu ditinjau manusia. Dalam konteks hukum, kutipan sumber membantu pengacara mengecek dasar jawaban sebelum membagikannya, sementara Skill membantu menjaga proses pemeriksaan tetap konsisten.
