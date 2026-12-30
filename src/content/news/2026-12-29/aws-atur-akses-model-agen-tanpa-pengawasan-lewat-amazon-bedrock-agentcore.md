---
title: "AWS atur akses model agen tanpa pengawasan lewat Amazon Bedrock AgentCore"
summary: "AWS menjelaskan cara agen pemrograman tanpa pengawasan mengakses model lewat Amazon Bedrock AgentCore Gateway. Identitas dapat didaftarkan untuk tiap agen atau kelompok agen, dengan token berumur pendek dan akses model yang dikendalikan gerbang."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/no-human-no-browser-no-problem-governed-model-access-with-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-29T16:50:05.000Z
sitePublishedAt: 2026-12-30T03:36:28.906Z
edition: {"date":"2026-12-30","name":"pagi"}
draft: false
sourceTitle: "No human, no browser, no problem: governed model access with Amazon Bedrock AgentCore"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi AWS (29/12), agen pemrograman yang berjalan tanpa pengawasan manusia dapat mengakses model melalui Amazon Bedrock AgentCore Gateway. Agen memakai alur OAuth 2.0 client credentials untuk mendapatkan token akses berumur pendek, tanpa perlu masuk melalui peramban. Cara ini ditujukan bagi agen dalam alur kerja seperti integrasi berkelanjutan yang berjalan otomatis.

Identitas mesin dapat didaftarkan untuk tiap agen atau kelompok agen di penyedia identitas organisasi. Saat agen mulai bekerja, AgentCore Identity menggunakan kredensial klien untuk meminta token; rahasia kredensial tidak perlu dimasukkan ke kode agen. Agen mengirim permintaan model beserta token ke gerbang, yang memeriksa token dan meneruskan permintaan ke Amazon Bedrock memakai peran AWS Identity and Access Management milik gerbang. Agen sendiri tidak mendapat izin Amazon Bedrock.

Gerbang menjadi titik terpusat bagi tim operasional untuk mengamati dan mengendalikan penggunaan model, termasuk akses dan biaya. Sementara itu, identitas agen, cakupan akses, dan pencabutannya dikelola melalui penyedia identitas. AWS menyediakan contoh yang memakai Amazon Cognito; organisasi dapat mengarahkan pemeriksaan token ke penyedia identitas lain yang mendukung OpenID Connect.

Secara umum, token berumur pendek membatasi masa penggunaan kredensial, sedangkan identitas mesin memungkinkan perangkat lunak mengakses layanan tanpa menyamar sebagai pengguna manusia.
