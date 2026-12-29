---
title: "GitHub menyederhanakan DNS internal dengan arsitektur Excelsior berbasis PowerDNS"
summary: "GitHub mengganti beberapa komponen DNS internal dengan platform berbasis PowerDNS. Perusahaan menguji tumpukan baru menggunakan salinan kueri produksi sebelum mengarahkannya untuk melayani kueri langsung."
company: "GitHub"
source: "https://blog.github.com/engineering/architecture-optimization/re-architecting-githubs-dns-building-a-simpler-more-resilient-stack/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-28T16:00:00.000Z
sitePublishedAt: 2026-12-29T03:36:42.423Z
edition: {"date":"2026-12-29","name":"pagi"}
draft: false
sourceTitle: "Re-architecting GitHub’s DNS: Building a simpler, more resilient stack"
categories: ["Standar Umum"]
---

GitHub membangun ulang DNS internalnya dengan arsitektur bernama Excelsior, yang menggabungkan beberapa komponen menjadi platform berbasis PowerDNS. Perubahan ini ditujukan untuk mengurangi kerumitan operasional dan mempermudah pencarian penyebab gangguan. Dalam tulisan resminya, GitHub (28/12) menjelaskan bahwa sistem baru diuji menggunakan kueri produksi sebelum melayani permintaan langsung.

Sebelumnya, satu pencarian DNS dapat melewati Unbound sebagai pencari dan penyimpan jawaban, NSD sebagai server perantara, serta PowerDNS sebagai sumber data otoritatif. Jika pencarian gagal, gejalanya bisa serupa meski sumber masalah berbeda. Excelsior memakai PowerDNS Recursor untuk menggantikan Unbound dan PowerDNS Authoritative Server untuk menggantikan NSD serta lapisan otoritatif sebelumnya. Menurut GitHub, desain ini mengurangi tiga sistem yang dioperasikan terpisah menjadi satu platform, dengan kebutuhan satu mesin per penerapan.

Sebelum mengalihkan kueri langsung, GitHub memakai dnstap untuk menggandakan kueri produksi dan mengirim salinannya ke Excelsior. Sistem lama tetap memberikan jawaban kepada peminta, sehingga tim dapat membandingkan respons dan mengamati latensi serta penggunaan sumber daya tanpa menjadikan sistem baru sebagai jalur layanan utama. Untuk menyebarkan data antarmesin, GitHub memilih Lightning Stream, alat sumber terbuka yang menyinkronkan basis data PowerDNS melalui penyimpanan objek bersama.

Secara umum, DNS membantu perangkat menemukan alamat layanan dari sebuah nama. Karena itu, DNS internal berperan dalam menghubungkan bagian-bagian infrastruktur di balik layanan; penyederhanaan komponennya terutama mengubah cara tim mengoperasikan dan menelusuri gangguan pada sistem tersebut.
