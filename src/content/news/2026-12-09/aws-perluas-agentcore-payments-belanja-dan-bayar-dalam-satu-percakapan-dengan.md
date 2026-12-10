---
title: "AWS Perluas AgentCore Payments: Belanja dan Bayar dalam Satu Percakapan dengan Agen AI"
summary: "AWS mengumumkan dukungan agentic commerce di AgentCore payments, memungkinkan agen AI menutup transaksi langsung di jendela chat dengan Stripe, PayPal, dan Amazon Pay. Pembeli tetap menyetujui setiap tagihan, sementara agen tidak dapat mengubah nilai pembayaran."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/agentcore-payments-now-supports-agentic-commerce-with-stripe-paypal-and-amazon-pay/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-09T17:59:36.000Z
draft: false
sourceTitle: "AgentCore payments now supports agentic commerce, with Stripe, PayPal and Amazon Pay"
categories: ["Fitur & Skills","Produk Baru"]
---

Berdasarkan rilis resmi AWS (09/12), Amazon Web Services mengumumkan perluasan AgentCore payments, bagian dari Amazon Bedrock AgentCore, untuk mendukung agentic commerce atau transaksi belanja yang dilakukan sepenuhnya oleh agen AI. Fitur ini memungkinkan pedagang, perusahaan perangkat lunak, dan mitranya membangun agen belanja yang menyelesaikan pembelian di dalam jendela percakapan, dengan Stripe, PayPal, dan Amazon Pay tersedia sejak peluncuran. Pembeli tetap menyetujui setiap tagihan, dan sistem memastikan agen tidak dapat mengubah nilai yang telah disetujui.

AgentCore payments sebelumnya sudah tersedia secara umum sejak Agustus untuk agen yang membayar penggunaan API, server Model Context Protocol (MCP), dan konten. Dengan tambahan kemampuan ini, alur belanja dan pembayaran kini dapat berlangsung tanpa memindahkan pembeli ke halaman checkout terpisah. Pedagang dapat memilih kapan menarik dana, dan sistem menjamin total tagihan tidak melebihi persetujuan pembeli, baik saat checkout, saat barang dikirim, maupun dalam jumlah yang telah disetujui sebelumnya untuk pembelian di kemudian hari.

Bagi pembeli yang terbiasa meninggalkan percakapan untuk memasukkan detail kartu, pengalaman ini menghilangkan satu langkah yang sering menjadi penyebab pembatalan. Pedagang tetap dapat menawarkan metode pembayaran yang sudah dikenal pelanggan, mulai dari kartu dan dompet digital hingga opsi PayPal Pay Later. Pedagang juga dapat menambahkan aturan melalui AgentCore policy, misalnya memblokir checkout untuk keranjang di atas nilai tertentu.

Dari sisi teknis, pengembang mengintegrasikan AgentCore payments ke dalam alur kerja agen menggunakan AgentCore Python SDK, CLI, atau konsol. Saat pembeli siap bertransaksi, agen memanggil alat checkout yang membuat payment intent, yaitu satu catatan yang melacak pembelian dari keranjang hingga penarikan dana. Pembeli menyetujui keranjang di langkah persetujuan yang dihosting, lalu membayar di formulir aman milik penyedia pembayaran, sehingga detail kartu tidak pernah menyentuh sistem agen maupun pedagang. Kredensial pembayaran pedagang disimpan di AgentCore identity yang didukung AWS Secrets Manager.

Secara umum, agentic commerce merujuk pada transaksi di mana agen AI bertindak atas nama pengguna untuk menemukan produk, menyusun keranjang, dan menyelesaikan pembayaran. Istilah payment intent merujuk pada catatan terstruktur yang merepresentasikan niat pembayaran beserta detailnya, yang kemudian diselesaikan oleh penyedia pembayaran saat pembeli mengonfirmasi. Dengan AgentCore payments, AWS menempatkan lapisan pembayaran ini di dalam platform yang sama dengan identitas, kebijakan, dan observabilitas agen, sehingga setiap transaksi tercatat dan dapat diaudit.
