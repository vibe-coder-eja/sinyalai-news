---
title: "AWS: Zuora menguji agen triase dengan Amazon Bedrock AgentCore dan SageMaker AI"
summary: "Zuora memakai jejak produksi untuk mengoptimalkan agen triase insiden pada model Qwen3.6-27B. Dalam evaluasi lalu lintas bayangan, tingkat deteksi insiden P2 naik dari 45,3% menjadi 93,3%, menurut AWS."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T23:26:22.000Z
draft: false
sourceTitle: "Zuora closes the agent optimization loop: Turning production traces for agentic RL with Amazon Bedrock AgentCore and Amazon SageMaker AI"
categories: ["Rilis Model","Fitur & Skills"]
---

Dalam rilis resmi AWS (22/12), Zuora menjelaskan pengujian agen triase insidennya pada model berbobot terbuka Qwen3.6-27B, setelah sebelumnya menggunakan Claude Sonnet 4.5. Dengan jejak interaksi dari sistem produksi, Amazon Bedrock AgentCore membantu memperbaiki instruksi agen, lalu Amazon SageMaker AI digunakan untuk melatih model melalui pembelajaran penguatan multi-putaran. Tujuannya meningkatkan kemampuan agen mendeteksi insiden P2 tanpa data yang diberi label manusia.

Bagi petugas yang berjaga, agen ini membantu memeriksa anomali metrik layanan dan menyusun dugaan tingkat insiden. Zuora menjalankan agen baru dalam mode bayangan: ia menerima permintaan yang sama dengan agen produksi, tetapi hasilnya tidak dikirim ke petugas. Menurut hasil pengujian Zuora yang disampaikan AWS, tingkat deteksi P2 naik dari 45,3% menjadi 93,3% pada evaluasi lalu lintas produksi bayangan. Pada evaluasi luring, angkanya meningkat dari 55,6% menjadi 95,7%.

Alurnya dimulai dengan membuat lingkungan tiruan dari jejak produksi agar sesi lama dapat diputar ulang, termasuk kueri terhadap salinan data telemetri yang dibekukan. AgentCore lalu menganalisis pola kegagalan dan menyarankan perubahan pada instruksi agen tanpa pelatihan model. Setelah itu, Qwen3.6-27B dilatih menggunakan pembelajaran penguatan multi-putaran di SageMaker AI. AWS menyatakan data Zuora tetap berada dalam batas data AWS, tidak dibagikan kepada penyedia model, dan tidak digunakan untuk melatih model dasar.

Secara umum, tingkat deteksi atau *recall* mengukur seberapa banyak kasus yang perlu ditemukan berhasil ditandai oleh sistem. Dalam pengujian ini, insiden yang dirujuk adalah insiden P2 dari agen produksi, sementara agen bayangan dihitung berhasil menemukannya jika memberi label P2, P3, atau P4.
