---
title: "AWS Rilis Solusi Inferensi AI Terkelola di Amazon Bedrock untuk Menyatukan Kontrol Akses Multi-Klien"
summary: "AWS (07/12) mempublikasikan sampel solusi inferensi AI generatif yang berjalan di Amazon Bedrock. Solusi ini memungkinkan tim IT menerapkan satu kebijakan akses, satu sistem masuk, dan kuota penggunaan bersama untuk berbagai klien seperti Claude Code, Claude Desktop, dan aplikasi internal."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/build-a-governed-generative-ai-inference-solution-on-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:10:22.000Z
draft: false
sourceTitle: "Build a governed generative AI inference solution on Amazon Bedrock"
categories: ["Rilis Model","Riset & Kebijakan"]
---

Tim platform dan IT yang men-deploy model Claude, OpenAI, dan model open-weight di Amazon Bedrock sering kali harus membangun ulang sistem masuk, kebijakan model, dan pelacakan penggunaan untuk setiap klien secara terpisah. Berdasarkan tulisan di blog resminya, AWS (07/12) memperkenalkan sampel solusi bernama Governed generative AI inference solution on Amazon Bedrock yang dirancang untuk menyatukan kontrol-kontrol tersebut dalam satu titik pengelolaan.

Solusi ini bekerja dengan cara menyatukan tiga kebutuhan utama lintas klien: siapa yang memanggil model, model dan Region AWS mana yang boleh diakses, serta berapa biaya yang dikeluarkan. Tanpa kontrol terpusat, setiap tim biasanya membangun sistem masuk, kebijakan model, dan pelacakan penggunaan sendiri-sendiri, sehingga tidak ada pandangan tunggal mengenai pemakaian dan biaya antar-klien. Sampel dari AWS ini menyediakan satu set kontrol bersama yang dapat dipakai oleh klien-klien yang didukung untuk memanggil model di Amazon Bedrock.

Secara alur, pengguna masuk melalui penyedia identitas (identity provider) berbasis OpenID Connect (OIDC). AWS Security Token Service (AWS STS) kemudian mengeluarkan kredensial sementara yang dibatasi oleh AWS Identity and Access Management (IAM) hanya untuk model dan Region yang disetujui. Klien yang mengambil kredensial AWS dari profil yang dipasang oleh sampel ini—melalui komponen credential-process—akan otomatis menggunakan sistem masuk, kebijakan IAM, dan pemeriksaan kuota yang sama. Claude Desktop juga mendapatkan kontrol yang sama lewat pengaturan credential helper.

Secara bawaan, kebijakan IAM hanya mengizinkan model Anthropic. Saat deployment, administrator dapat menambahkan model OpenAI, termasuk model open-weight gpt-oss, maupun model lain sesuai kebutuhan. Sampel ini terdiri dari dua komponen wajib dan beberapa modul opsional. Komponen wajib meliputi template AWS CloudFormation yang membuat IAM OIDC identity provider dan peran federasi, serta binary Go bernama credential-process yang berjalan di mesin pengguna sebagai credential process eksternal. Modul opsional mencakup metering sisi-server, guardrails, kuota per-pengguna, dan telemetri klien. Untuk penggunaan produksi, AWS merekomendasikan mengaktifkan modul guardrails agar Amazon Bedrock Guardrails membantu menegakkan safeguards konten.

Dari sisi pengguna, satu deployment yang dijalankan tim IT pusat melayani tiga kelompok. Developer menggunakan coding agent seperti Claude Code, OpenCode, Codex CLI, Pi, dan Aider dengan konfigurasi yang dihasilkan otomatis oleh sampel. Pengguna bisnis menjalankan Claude Desktop dengan konfigurasi terkelola di mesin masing-masing. Aplikasi internal memanggil Amazon Bedrock melalui AWS SDK dengan kredensial sementara pengguna yang sudah masuk. Seluruh panggilan ke Amazon Bedrock tercatat di AWS CloudTrail di bawah nama sesi peran, termasuk panggilan yang dilakukan Claude Desktop dengan API key jangka pendek.

AWS menekankan bahwa solusi ini merupakan kode sampel untuk penggunaan non-produksi. Organisasi disarankan bekerja sama dengan tim keamanan dan hukum untuk memenuhi persyaratan keamanan, regulasi, dan kepatuhan sebelum melakukan deployment, dengan mengacu pada Shared Responsibility Model.

Secara umum, OIDC adalah standar terbuka yang memungkinkan aplikasi memverifikasi identitas pengguna melalui penyedia identitas eksternal, sementara AWS STS adalah layanan yang mengeluarkan kredensial akses sementara sehingga pengguna tidak perlu menyimpan kunci akses jangka panjang. Pendekatan federasi seperti ini umum dipakai di lingkungan perusahaan untuk membatasi apa yang bisa dilakukan setiap identitas tanpa harus mengelola akun IAM satu per satu.
