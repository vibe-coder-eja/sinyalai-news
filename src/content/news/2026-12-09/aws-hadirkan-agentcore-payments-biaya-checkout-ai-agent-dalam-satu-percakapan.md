---
title: "AWS Hadirkan AgentCore Payments, Biaya Checkout AI Agent dalam Satu Percakapan"
summary: "Amazon Bedrock AgentCore payments memungkinkan agen belanja AI menyelesaikan pembayaran langsung di percakapan, dengan dukungan Stripe, PayPal, dan Amazon Pay lewat satu API. Fitur ini menambahkan kontrol persetujuan pembeli, penandatanganan mandat, dan observabilitas untuk menutup celah dari penemuan produk ke checkout."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/enable-safe-agentic-payments-through-your-agent-with-agentcore-payments/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-09T17:59:42.000Z
draft: false
sourceTitle: "Enable safe agentic payments through your agent with AgentCore payments"
categories: ["Fitur & Skills"]
---

Amazon Web Services (AWS) mengumumkan ketersediaan umum Amazon Bedrock AgentCore payments (09/12), layanan yang memungkinkan agen belanja AI menyelesaikan transaksi pembayaran tanpa meninggalkan percakapan dengan pembeli. Layanan ini menjembatani kesenjangan yang selama ini terjadi pada sebagian besar agen belanja: mereka bisa menemukan produk, tetapi pembeli tetap harus berpindah ke halaman checkout terpisah untuk membayar.

Selama ini, banyak pedagang dan mitra konsultan membangun agen AI untuk membantu pelanggan mencari tiket pesawat, konser, atau sepatu lari. Agen-agen itu umumnya berhenti di tahap penemuan produk. Agar pembelian benar-benar terjadi di dalam percakapan, pedagang harus mengintegrasikan agen dengan penyedia layanan pembayaran (payment service provider/PSP) dan dompet digital yang mereka gunakan, dan setiap integrasi membawa kerumitan tersendiri. AgentCore payments menyederhanakan hal itu dengan satu API terpadu yang bekerja lintas Stripe, PayPal, dan Amazon Pay, sehingga pedagang tidak perlu lagi membangun konektor terpisah untuk masing-masing penyedia.

Salah satu tantangan terbesar dalam pembayaran agentik adalah kepercayaan. Agen AI bisa salah memahami instruksi atau dimanipulasi lewat teknik prompt injection, sehingga diperlukan mekanisme persetujuan eksplisit dari pembeli sebelum dana benar-benar bergerak. AgentCore payments menjawab kebutuhan itu dengan widget persetujuan yang di-hosting oleh AWS: ketika pembeli siap checkout, agen membuat payment intent dari katalog, lalu widget menampilkan pedagang, total tagihan, dan jumlah barang. Pembeli memasukkan detail kartu di formulir milik penyedia pembayaran atau masuk ke dompet digital seperti Amazon Pay, sehingga data sensitif tidak pernah melewati agen. Setelah pembeli menyetujui, AgentCore payments menandatangani persetujuan tersebut sebelum pembayaran dimulai.

Layanan ini juga mendukung skenario pre-approved purchase, yaitu pembeli memberi izin di muka untuk pembelian di kemudian hari, misalnya "belikan sepatu ini kalau harganya turun di bawah $150". Backend pedagang kemudian menyelesaikan pembelian tanpa pembeli hadir, dan AgentCore payments otomatis menolak transaksi yang melebihi batas yang disetujui. Fitur pre-approved ini saat peluncuran hanya tersedia untuk Stripe. Kredensial penyedia pembayaran disimpan di AgentCore Identity, komponen Amazon Bedrock AgentCore, dengan kebijakan akses least-privilege antara agen pedagang dan backend checkout.

Secara umum, payment intent adalah satu catatan untuk satu pembelian yang melacak transaksi dari persetujuan hingga pembayaran dan pencairan dana. Alat checkout yang membangun intent tersebut adalah kode milik pedagang, bukan hasil inferensi model, sehingga model hanya menerima ID dan status intent. Pendekatan ini membuat alur pembayaran deterministik dan mudah diaudit. AWS juga menyediakan lapisan kebijakan lewat Policy di Amazon Bedrock AgentCore yang dapat dipasang di depan alat pembayaran agen, misalnya untuk membatasi pembelian pada kategori atau rentang harga tertentu.

AgentCore payments dirancang untuk pedagang yang membangun agen belanja di situs atau aplikasi mereka sendiri, maupun mitra yang membangun agen untuk banyak pedagang. Pedagang tetap mempertahankan hubungan dengan penyedia pembayaran dan status merchant of record mereka. Observabilitas terintegrasi dengan layanan Amazon Bedrock AgentCore lainnya, sehingga setiap tindakan agen dalam proses pembayaran dapat ditelusuri untuk kebutuhan audit dan diagnosis kesalahan.

Secara umum, istilah agentic commerce merujuk pada transaksi komersial yang dilakukan atau difasilitasi oleh agen AI yang bertindak atas nama pengguna. Bedanya dengan checkout biasa adalah agen bisa mengeksekusi pembelian bahkan saat pengguna tidak sedang berinteraksi langsung, misalnya saat memicu pembelian otomatis berdasarkan kondisi yang sudah disetujui sebelumnya. Karena itulah kontrol persetujuan, pencatatan audit, dan isolasi kredensial menjadi komponen penting yang tidak bisa ditawar dalam pembayaran agentik.
