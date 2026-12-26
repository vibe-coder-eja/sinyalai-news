---
title: "AWS menghadirkan writing-agentcore-policy untuk menyusun kebijakan Dogwood"
summary: "Kemampuan AWS ini menerjemahkan aturan berbahasa alami menjadi kebijakan Dogwood di lingkungan pengembangan agen. Dalam contoh bank, empat kebijakan lolos pemeriksaan lokal dan hasilnya disimpan di proyek untuk ditinjau."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/author-dogwood-policies-in-your-coding-agent-for-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T21:40:14.000Z
draft: false
sourceTitle: "Author Dogwood policies in your coding agent for Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

AWS memperkenalkan writing-agentcore-policy, kemampuan untuk menyusun kebijakan Dogwood dari aturan berbahasa alami saat pengembang membuat agen di Amazon Bedrock AgentCore. Dalam tulisan blog AWS (22/12), perusahaan menjelaskan bahwa kemampuan ini membaca aturan dan skema alat yang digunakan agen, lalu membuat kebijakan untuk diperiksa pengembang.

Bagi tim yang perlu menerapkan aturan kepatuhan pada tindakan agen, proses ini membantu mengubah dokumen tertulis menjadi batasan yang dapat diperiksa. Pengembang memberikan dokumen kebijakan atau satu aturan, kemudian menunjuk AgentCore Gateway atau berkas skema alat di proyek. Sistem memecah aturan gabungan menjadi aturan lebih kecil, menyusun kebijakan untuk aturan yang sesuai dengan skema, dan menjelaskan aturan yang tidak dapat diterjemahkan. Jika ada detail yang belum tercantum, sistem melaporkan pilihan atau asumsi yang dibuat agar pengembang dapat meninjaunya.

Dalam contoh bank yang dipaparkan AWS, aturan mencakup pembatasan pengajuan sengketa terhadap rekening yang sama hingga dua kali dalam satu jam, serta syarat bahwa pengembalian dana hanya dapat dilakukan jika sengketa untuk tagihan yang sama berhasil diajukan dalam 24 jam sebelumnya. Aturan sensitifnya dibedakan menurut kolom: pengajuan sengketa ditolak jika uraian sengketanya memuat nomor kartu kredit atau debit, sedangkan aturan lain menolak pengajuan jika kolom komentarnya memuat nomor Jaminan Sosial Amerika Serikat. Dari enam aturan dalam dokumen tersebut, empat kebijakan lolos pemeriksaan lokal melalui Kiro CLI. Hasilnya disimpan di proyek dan tidak dikirimkan; aturan yang tidak diterjemahkan disertai alasan.

Kemampuan ini dapat membaca skema alat dari AgentCore Gateway maupun berkas MCP, OpenAPI 3, dan Smithy JSON AST. Kebijakan yang dihasilkan merujuk pada alat dan kolom yang terdaftar dalam skema serta menyebut gateway terkait. Secara umum, Dogwood adalah bahasa tata kelola sumber terbuka untuk menetapkan batasan tindakan agen. Aturan di dalamnya dapat mengatur satu pemanggilan alat atau ketentuan yang berlaku sepanjang waktu, seperti batas frekuensi, prasyarat, dan batas akumulatif.
