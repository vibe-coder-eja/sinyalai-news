---
title: "AWS memperkenalkan migrating-evaluators-to-agentcore untuk migrasi evaluator"
summary: "AWS merilis keterampilan otomatisasi untuk memindahkan evaluator khusus yang sudah dimiliki tim ke Amazon Bedrock AgentCore Evaluations. Prosesnya mencakup pemetaan jalur penerapan, pembuatan fungsi pendukung, pengemasan, dan perbandingan skor dengan hasil awal."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T16:48:34.000Z
draft: false
sourceTitle: "Introducing migrating-evaluators-to-agentcore skill: Automated migration of custom evaluators to Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Produk Baru","Riset & Kebijakan"]
---

AWS (22/12) memperkenalkan migrating-evaluators-to-agentcore, keterampilan otomatisasi di Agent Toolkit for AWS untuk memindahkan evaluator khusus yang sudah digunakan tim ke Amazon Bedrock AgentCore Evaluations. Evaluator adalah alat atau aturan untuk menilai perilaku dan keluaran agen AI; proses migrasi ini ditujukan bagi tim yang memiliki skrip evaluasi sendiri dan ingin menjalankannya melalui AgentCore.

Keterampilan tersebut memetakan setiap evaluator ke salah satu dari tiga jalur: evaluator bawaan, penilaian oleh model bahasa berdasarkan instruksi khusus, atau evaluator berbasis kode. Keterampilan ini juga membuat fungsi penghubung, mengemas kode menggunakan AWS Cloud Development Kit (CDK), lalu membandingkan skor tiap metrik dengan skor dari skrip awal. AWS menyebut dukungan migrasi mencakup evaluator buatan sendiri serta evaluator dari DeepEval, Phoenix, RAGAS, dan Strands Evals.

Bagi tim yang mengandalkan aturan penilaian khusus untuk kebutuhan domainnya, proses ini dapat mengurangi pekerjaan teknis saat memindahkan skrip ke layanan baru. Keterampilan ini juga dapat menambahkan instrumentasi OpenTelemetry, yaitu cara standar untuk merekam jejak aktivitas aplikasi. Untuk evaluasi lalu lintas langsung, agen perlu mengirimkan jejak OpenTelemetry atau OpenInference; untuk menguji kumpulan kasus sendiri, skrip yang dihasilkan mengubah kasus uji menjadi format jejak yang dibutuhkan evaluator AgentCore.
