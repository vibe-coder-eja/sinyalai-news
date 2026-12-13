---
title: "GitHub Rilis Ekstensi \"gh secure\" untuk Mengaktifkan Pengaturan Keamanan Repo dalam Dua Menit"
summary: "GitHub (08/12) memperkenalkan gh secure, ekstensi command line gratis yang menyalakan pengaturan keamanan inti untuk repositori publik dalam satu langkah. Alat ini ditujukan bagi pemilik repo yang ingin menerapkan praktik keamanan dasar tanpa harus menavigasi banyak menu pengaturan."
company: "GitHub"
source: "https://blog.github.com/security/secure-your-repository-in-two-minutes-gh-secure/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-08T20:06:26.000Z
draft: false
sourceTitle: "Secure your repository in two minutes with gh secure"
categories: ["Riset & Kebijakan"]
---

GitHub (08/12) merilis gh secure, sebuah ekstensi command line gratis yang diklaim dapat mengaktifkan pengaturan keamanan inti sebuah repositori publik dalam satu kali jalan. Alat ini dirancang untuk pemilik proyek—terutama proyek sumber terbuka—yang ingin menerapkan praktik keamanan dasar tanpa harus membuka banyak halaman pengaturan satu per satu.

Lewat satu perintah, gh secure akan menyalakan serangkaian fitur keamanan yang sudah tersedia di GitHub, seperti private vulnerability reporting, dependency graph, dan Dependabot alerts. Sebelumnya, pemilik repo harus mengaktifkan setiap fitur itu secara manual lewat menu Settings di situs GitHub. Dengan ekstensi ini, prosesnya dipadatkan menjadi satu baris perintah di terminal.

Bagi pengelola proyek yang punya banyak repositori, pendekatan command line berarti pekerjaan yang berulang bisa diotomatisasi lewat skrip. Seorang maintainer, misalnya, bisa menjalankan perintah yang sama di puluhan repo sekaligus, alih-alih mengklik tombol yang sama berulang kali di peramban. Cara ini juga menurunkan kemungkinan ada repo yang kelewat diamankan karena langkahnya kelihatan rumit.

Secara umum, private vulnerability reporting adalah saluran pribadi yang memungkinkan peneliti keamanan melaporkan celah langsung ke pemilik repo tanpa harus membuka isu publik. Dependency graph adalah peta yang mencatat pustaka apa saja yang dipakai sebuah proyek, sementara Dependabot alerts memberi tahu pemilik repo ketika salah satu pustaka itu punya kerentanan yang diketahui. Ketiganya adalah lapisan pertahanan dasar yang umum direkomendasikan untuk proyek sumber terbuka, dan gh secure menyalakannya sekaligus.

gh secure tersedia sebagai ekstensi dari GitHub CLI, perangkat command line resmi GitHub yang dipakai untuk berinteraksi dengan platform langsung dari terminal. Ekstensi ini dapat dipasang lewat perintah `gh extension install github/gh-secure` dan dijalankan dengan `gh secure` pada direktori repo yang ingin diamankan.
