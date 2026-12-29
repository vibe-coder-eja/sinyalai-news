---
title: "AWS dan WEX membangun MCP Gateway berbasis identitas dengan Amazon Bedrock AgentCore"
summary: "WEX dan AWS membuat satu gerbang akses untuk hampir 6.500 pegawai dan agen AI. Gateway ini menghubungkan permintaan ke sistem seperti Jira, GitHub, dan Splunk dengan identitas Okta yang dapat ditelusuri."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-wex-built-a-shared-identity-aware-mcp-gateway-for-people-and-agents-with-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-28T18:05:17.000Z
sitePublishedAt: 2026-12-29T03:36:31.044Z
edition: {"date":"2026-12-29","name":"pagi"}
draft: false
sourceTitle: "How WEX built a shared, identity-aware MCP Gateway for people and agents with Amazon Bedrock AgentCore"
categories: ["Fitur & Skills","Penerapan Industri"]
---

Berdasarkan rilis resmi AWS (28/12), WEX dan AWS Professional Services membangun MCP Gateway bersama di Amazon Bedrock AgentCore untuk mengatur akses hampir 6.500 pegawai dan sejumlah agen AI yang terus bertambah ke sistem perusahaan, termasuk Jira, GitHub, dan Splunk. Setiap permintaan dirancang membawa identitas dari Okta, penyedia identitas perusahaan WEX, sehingga tindakan dapat dikaitkan dengan identitas tertentu.

Gateway ini menjadi satu titik akses bagi pengembang, pengguna aplikasi dan asisten, serta agen yang bekerja sendiri atau atas nama seseorang. Sebelumnya, tim WEX membuat koneksi ke berbagai sistem secara terpisah, dengan cara autentikasi yang tidak seragam dan penggunaan token akses pribadi. Kini, panggilan agen atas nama pegawai menggunakan izin milik pegawai tersebut; agen juga dapat memakai identitasnya sendiri.

WEX menggunakan otorisasi berbasis token Okta, pertukaran token OAuth 2.0 untuk meneruskan identitas pengguna, serta kebijakan yang memeriksa setiap pemanggilan alat di luar kode agen. Gateway juga menyediakan pencatatan dan metrik pemantauan. Bagi tim yang memakai banyak sistem kerja, fungsinya menyerupai satu pintu pemeriksaan yang membantu mengatur siapa boleh melakukan apa dan menelusuri tindakan yang terjadi.

Secara umum, Model Context Protocol (MCP) adalah protokol yang memungkinkan aplikasi AI terhubung dengan alat dan layanan lain. Gateway MCP mengelola hubungan itu di satu tempat, sehingga akses dapat diatur secara terpusat tanpa harus menanamkan seluruh kontrol keamanan pada masing-masing agen.
