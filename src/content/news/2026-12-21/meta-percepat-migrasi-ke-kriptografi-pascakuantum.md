---
title: "Meta Percepat Migrasi ke Kriptografi Pascakuantum"
summary: "Meta menargetkan penyelesaian langkah perlindungan pascakuantum pada akhir 2027. Perusahaan juga memperluas perhatian dari enkripsi ke sistem autentikasi, sambil menyebut kemajuan analisis kriptografi berbantuan AI belum berarti enkripsi saat ini dapat dibobol."
company: "Meta"
source: "https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T17:00:08.000Z
draft: false
sourceTitle: "Accelerating Meta’s Migration to Post-Quantum Cryptography"
categories: ["Riset & Kebijakan"]
---

Meta mempercepat peralihan dari kriptografi kunci publik konvensional ke perlindungan pascakuantum yang telah ditinjau, dengan target menyelesaikan langkah mitigasi pada akhir 2027. Dalam rilis resmi Meta (21/12), perusahaan mengatakan akan segera memprioritaskan sistem dan produk penting karena kemajuan analisis kriptografi berbantuan kecerdasan buatan mengubah perkiraan tentang seberapa kuat standar enkripsi saat ini. Meta menegaskan bahwa perkembangan itu belum berarti enkripsi yang digunakan sekarang dapat dibobol.

Secara umum, kriptografi kunci publik membantu sistem membuat kunci rahasia untuk mengenkripsi data sekaligus memeriksa identitas dan tanda tangan digital. Kekhawatiran jangka panjangnya adalah komputer kuantum yang cukup kuat kelak dapat memecahkan algoritma konvensional tertentu. Ada pula risiko “simpan sekarang, dekripsi nanti”: pihak lain merekam data terenkripsi hari ini, lalu mencoba membukanya di masa depan. Menurut Meta, pernyataan gabungan ONCD, NSA, dan CISA menyebut perkembangan tersebut belum menimbulkan ancaman langsung dan luas terhadap kriptografi saat ini.

Sebagian perlindungan sudah diterapkan di WhatsApp. Koneksi antara aplikasi dan server pesan menggunakan perlindungan pascakuantum hibrida pada lapisan transportasi, sedangkan perlindungan hibrida untuk enkripsi ujung ke ujung sedang mulai diluncurkan. Pendekatan hibrida menggabungkan algoritma konvensional dan pascakuantum, sehingga perlindungan tetap dapat bertahan selama setidaknya satu komponennya aman. Bagi pengguna, perlindungan pada jalur pengiriman pesan saja belum mencakup seluruh persoalan: sertifikat dan tanda tangan perangkat lunak juga menentukan sistem mana yang dipercaya.

Karena itu, Meta mengatakan migrasi autentikasi akan dipercepat bersama migrasi enkripsi. Perusahaan mengarahkan penggunaan standar pascakuantum NIST melalui implementasi hibrida yang ditinjau: ML-KEM untuk membantu membentuk kunci enkripsi dan ML-DSA untuk tanda tangan digital. Meta juga mengembangkan inventaris yang memindai kode setiap hari untuk menemukan penggunaan RSA dan kriptografi kurva eliptik, lalu membantu tim terkait menyiapkan tugas migrasi. Secara umum, kelincahan kriptografi berarti merancang sistem agar algoritmanya dapat diganti tanpa harus membangun ulang seluruh aplikasi.
