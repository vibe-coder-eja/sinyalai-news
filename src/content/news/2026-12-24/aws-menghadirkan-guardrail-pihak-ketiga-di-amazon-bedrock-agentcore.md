---
title: "AWS menghadirkan guardrail pihak ketiga di Amazon Bedrock AgentCore"
summary: "Amazon Bedrock AgentCore kini mendukung pemeriksaan keamanan dari lima penyedia pihak ketiga. Kebijakan AgentCore menilai hasil pemeriksaan dan menentukan apakah permintaan boleh diteruskan."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/bring-third-party-guardrails-to-your-ai-agents-in-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-24T01:38:04.000Z
draft: false
sourceTitle: "Bring third-party guardrails to your AI agents in Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan rilis resmi AWS (24/12), Amazon Bedrock AgentCore kini menyediakan guardrail pihak ketiga secara umum untuk memeriksa perintah pengguna, jawaban model, dan interaksi agen dengan alat. Kebijakan AgentCore mengevaluasi hasil pemeriksaan lalu memutuskan apakah permintaan boleh diteruskan, harus ditolak, atau keluarannya perlu disamarkan maupun disunting. Pemeriksaan berlangsung di luar kode agen.

Dukungan saat peluncuran mencakup Check Point AI Guardrails, Netskope AI Guardrails, Rubrik Agent Cloud, SentinelOne Prompt Security, dan Zscaler AI Guard. AWS juga menyebut telah mengumumkan rencana dukungan untuk CrowdStrike. Organisasi dapat memakai pemeriksaan atau profil keamanan yang sudah dikelola tim keamanan mereka, alih-alih membuat integrasi penyedia secara terpisah untuk setiap agen.

Alurnya melewati gerbang AgentCore: permintaan yang cocok dengan aturan kebijakan dikirim ke penyedia untuk diperiksa, lalu hasilnya dinilai bersama ketentuan lain sebelum tindakan diteruskan. Deteksi penyedia bisa bersifat probabilistik, tetapi keputusan kebijakan untuk mengizinkan atau menolak dibuat secara deterministik. Jika penyedia tidak dapat dihubungi, mengalami waktu tunggu habis, menolak kredensial, atau mengembalikan kesalahan, permintaan ditolak. Kredensial API dikelola melalui AgentCore Identity, sedangkan metrik dan keputusan kebijakan dapat dipantau melalui Amazon CloudWatch dan AgentCore Observability.

AWS memberi contoh agen layanan pelanggan yang memakai profil keamanan perusahaan untuk memeriksa perintah sebelum agen memprosesnya. Secara umum, guardrail adalah pemeriksaan yang membantu mendeteksi konten atau tindakan yang berisiko atau tidak sesuai aturan; gerbang menjadi titik perantara untuk menerapkan pemeriksaan itu sebelum permintaan mencapai agen atau alat tujuan.
