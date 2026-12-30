---
title: "GitHub menyoroti bcrypt dan pelajaran keamanan dari Niels Provos"
summary: "Dalam wawancara GitHub, Niels Provos bercerita tentang bcrypt, keamanan sistem lama, dan pengalamannya menghadapi serangan di Google. Ia juga mengingatkan bahwa kode yang sudah lama berjalan tetap bisa menyimpan kerentanan."
company: "GitHub"
source: "https://blog.github.com/security/niels-provos-on-bcrypt-honeypots-ai-agents-and-imagining-how-things-go-wrong/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-29T16:00:00.000Z
sitePublishedAt: 2026-12-30T15:06:33.997Z
edition: {"date":"2026-12-30","name":"malam"}
draft: false
sourceTitle: "Niels Provos on bcrypt, honeypots, AI agents, and imagining how things go wrong"
categories: ["Fitur & Skills"]
---

Dalam wawancara yang diterbitkan GitHub (29/12), Niels Provos—perancang bersama bcrypt dan mantan pemimpin keamanan di Stripe—membahas perjalanan kariernya serta pengalaman menghadapi kerentanan perangkat lunak. Pemicu ceritanya adalah temuan model Mythos milik Anthropic pada 2026: model itu menemukan kerentanan serius di OpenBSD, dan Provos mendapati bahwa ia pernah menulis kode terkait pada 1998. Menurut Provos, celah tersebut tak terdeteksi selama 27 tahun dan dapat membuat mesin tumbang hanya dengan satu paket jaringan.

Salah satu karya Provos yang masih digunakan luas adalah bcrypt, algoritma untuk mengolah kata sandi sebelum disimpan. Ia merancangnya bersama David Mazières agar proses pengolahannya bisa dibuat lebih lambat seiring komputer menjadi lebih cepat. Dengan begitu, tebakan kata sandi secara berulang membutuhkan usaha lebih besar. Provos juga bercerita bahwa pembatasan ekspor perangkat lunak kriptografi di Amerika Serikat kala itu mendorong mereka menulis kode dari Kanada.

Pengalamannya di Google memperlihatkan cara lain menghadapi serangan. Provos melihat penyerang yang mengambil alih server web memakai mesin pencari untuk menemukan sasaran berikutnya, sehingga pencarian berkembang berulang kali. Ia menyebut pola itu “cacing pencarian”. Menurut ceritanya, ia membuat program otomatis yang masuk ke kanal percakapan para penyerang dan segera memblokir kueri pencarian yang mereka gunakan. Para penyerang kemudian beralih ke Bing, yang sempat mengalami gangguan.

Secara umum, hash kata sandi adalah hasil olahan satu arah yang disimpan sistem, bukan kata sandi asli yang dapat dibaca langsung. bcrypt dirancang agar proses menghasilkan hash bisa diatur tingkat bebannya; bagi pengguna, pengamanan ini bekerja di balik layar saat kata sandi disimpan. Kisah kode OpenBSD yang lama tak terdeteksi juga menunjukkan bahwa usia perangkat lunak saja tidak cukup untuk memastikan sebuah sistem aman.
