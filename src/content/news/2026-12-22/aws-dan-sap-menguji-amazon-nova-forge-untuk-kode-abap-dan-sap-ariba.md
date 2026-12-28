---
title: "AWS dan SAP Menguji Amazon Nova Forge untuk Kode ABAP dan SAP Ariba"
summary: "AWS dan SAP melatih lanjutan Amazon Nova 2 Lite dengan data ABAP dan kode SAP Ariba. Dalam evaluasi eksperimen, model menunjukkan peningkatan pada sejumlah tolok ukur, tetapi hasilnya belum mengukur kesiapan untuk penggunaan produksi."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-sap-post-trained-amazon-nova-for-abap-and-proprietary-enterprise-code-with-amazon-nova-forge/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T19:42:53.000Z
sitePublishedAt: 2026-12-27T15:07:22Z
edition: {"date":"2026-12-27","name":"malam"}
fromReleaseArchive: true
draft: false
sourceTitle: "How SAP post-trained Amazon Nova for ABAP and proprietary enterprise code with Amazon Nova Forge"
categories: ["Kerjasama Industri","Penerapan Industri","Riset & Kebijakan"]
---

Dalam laporan resminya, AWS (22/12) memaparkan kerja sama dengan SAP untuk melatih lanjutan Amazon Nova 2 Lite menggunakan Amazon Nova Forge. Eksperimen ini menyasar dua jenis kode yang jarang muncul dalam data publik: ABAP, bahasa pemrograman milik SAP, serta kode SAP Ariba yang memakai kerangka kerja, antarmuka pemrograman, dan kebiasaan internal perusahaan.

Tujuannya adalah membantu pengembangan asisten AI internal SAP yang dapat memahami kode perusahaan, menjelaskan bagian yang kurang dikenal, dan membantu pengembang mengikuti pola yang sudah dipakai tim. Bagi pengembang yang baru bergabung, misalnya, asisten yang memahami istilah dan struktur khas sebuah sistem dapat membantu mereka membaca kode yang tidak banyak dibahas di dokumentasi umum.

Pelatihan dilakukan dalam dua tahap. Pertama, model mempelajari kode sumber, dokumentasi, dan catatan arsitektur untuk menyerap kosakata serta pola teknis di tiap lingkungan. Berikutnya, model dilatih dengan contoh berbentuk instruksi, seperti permintaan untuk membuat atau menjelaskan kode. AWS menyebut pendekatan ini sebagai pelatihan lanjutan pada teks domain (CPT), lalu penyetelan terarah (SFT).

Pada data evaluasi SAP Ariba yang tidak dipakai untuk pelatihan, AWS melaporkan nilai rata-rata CodeBLEU naik dari 0,362 menjadi 0,643. Tingkat kelulusan menurut penilai berbasis model bahasa besar meningkat dari 10 persen menjadi 35 persen. Untuk ABAP, tingkat keberhasilan pada HumanEval-ABAP naik dari 0,6 persen menjadi 6 persen dalam satu kali percobaan, dan dari 4,9 persen menjadi 16,5 persen ketika model mendapat umpan balik compiler, yaitu alat yang memeriksa kode dan menunjukkan kesalahan.

AWS menegaskan bahwa hasil tersebut berasal dari evaluasi eksperimental, bukan penerapan di lingkungan produksi atau pengujian kesiapan produksi. Temuan juga terbatas pada kumpulan data dan tolok ukur yang digunakan. Secara umum, CPT membantu model mengenali materi dan pola khusus suatu bidang, sedangkan SFT melatihnya merespons instruksi dengan cara yang lebih sesuai; keduanya tidak dengan sendirinya membuktikan bahwa model siap dipakai dalam pekerjaan sehari-hari.
