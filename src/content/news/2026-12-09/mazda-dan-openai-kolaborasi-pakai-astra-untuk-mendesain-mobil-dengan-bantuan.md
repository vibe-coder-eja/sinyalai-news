---
title: "Mazda dan OpenAI Kolaborasi Pakai Astra untuk Mendesain Mobil dengan Bantuan Agen AI"
summary: "OpenAI (09/12) mengumumkan hasil kolaborasi dengan Mazda yang menggunakan agen AI Astra untuk merancang komponen mobil, mulai dari struktur penahan benturan hingga optimasi aerodinamika secara keseluruhan."
company: "OpenAI"
source: "https://openai.com/index/mazda-openai-automotive-design-astra"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-09T16:00:00.000Z
draft: false
sourceTitle: "How Mazda and OpenAI are rethinking automotive design with Astra"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan rilis resmi OpenAI (09/12), perusahaan teknologi tersebut bersama Mazda tengah mengeksplorasi penggunaan agen AI bernama Astra untuk membantu proses desain otomotif. Kolaborasi ini berfokus pada dua tantangan teknis: merancang komponen pelindung benturan (crash can) dan mengurangi hambatan angin (drag) pada bodi mobil.

Pada tahap awal, tim Forward Deployed Engineers OpenAI bekerja berdampingan dengan insinyur aerodinamika dan keselamatan Mazda. Mereka memasukkan pedoman desain Mazda ke dalam Codex skills, lalu meminta Astra mencari bentuk crash can terbaik. Crash can adalah komponen di balik bemper yang sengaja melipat saat tabrakan untuk menyerap energi. Astra menjalankan simulasi berulang di perangkat lunak Siemens NX dan HyperMesh, lalu menganalisis pola pelipatan untuk memperbaiki bentuk di iterasi berikutnya. Setelah puluhan percobaan, Astra menemukan desain yang, menurut simulasi, mampu menyerap hampir dua kali lipat energi dibanding bentuk kotak sederhana dengan bobot lebih ringan dan gaya puncak yang sama.

Pendekatan serupa diterapkan pada panel face upper, yaitu bagian yang menghubungkan grille dan kap mesin. Astra mengubah bentuk panel, menjalankan simulasi aliran udara dengan OpenFOAM, lalu menganalisis di mana energi udara hilang. Dalam sekitar 24 jam, Astra menguji puluhan desain dan menemukan satu bentuk dengan defisit tekanan lokal 12,8% lebih rendah dibanding panel produksi Mazda. Akihiro Nakata, Principal Engineer Mazda, menyebut kolaborasi ini membantu timnya memahami fitur mana yang penting bagi aerodinamika tanpa mengorbankan identitas desain Mazda.

Temuan tak terduga muncul saat Mazda memverifikasi hasil dengan simulasi fidelitas tinggi menggunakan STAR-CCM+. Perbaikan di area depan mobil justru meningkatkan hambatan total karena aliran udara yang lebih energik di bagian depan terbelokkan ke samping dan mengganggu pusaran udara di belakang mobil. Insinyur Mazda menyimpulkan bahwa mengoptimalkan satu komponen saja tidak cukup; diperlukan pendekatan whole-vehicle optimization.

Untuk menjawab tantangan itu, OpenAI dan Mazda menyusun empat tim berisi empat agen AI yang bekerja paralel. Setiap tim dipimpin satu agen koordinator yang mengatur tiga agen lain mengeksplorasi area mobil berbeda. Agen-agen ini saling berbagi temuan melalui papan pesan bersama, sehingga desain yang menjanjikan dari satu tim bisa digabungkan dengan modifikasi dari tim lain. Dalam pengujian pada model Mazda CX-5 2017, salah satu kombinasi desain menghasilkan estimasi hambatan 9,3% lebih rendah.

Secara umum, agen AI dalam konteks ini adalah program yang mampu menjalankan tugas secara otonom, termasuk menggunakan perangkat lunak simulasi, menganalisis hasil, dan memutuskan langkah berikutnya tanpa instruksi manusia di setiap tahap. Istilah whole-vehicle optimization merujuk pada pendekatan desain yang memperhitungkan interaksi seluruh komponen mobil sekaligus, bukan mengoptimalkan satu bagian secara terpisah. Pendekatan ini biasanya dipakai saat perbaikan di satu area ternyata menimbulkan masalah di area lain, seperti yang terjadi pada kasus aerodinamika Mazda.
