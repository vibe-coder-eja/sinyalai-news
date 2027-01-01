---
title: "Hugging Face Hadirkan Banyan untuk Menghubungkan Agen AI dengan 125.000 Variabel Data"
summary: "Hugging Face merilis Agentic Resource Discovery 1.0 dan Banyan, layanan pencarian yang membantu agen AI menemukan data terbuka lalu mengambil angka langsung dari penerbitnya."
company: "Hugging Face"
source: "https://huggingface.co/blog/agentic-resource-discovery"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-30T00:00:00.000Z
sitePublishedAt: 2027-01-01T03:36:07.814Z
edition: {"date":"2027-01-01","name":"pagi"}
fromReleaseArchive: true
draft: false
sourceTitle: "Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World's Open Data"
categories: ["Fitur & Skills"]
---

Hugging Face memperkenalkan Agentic Resource Discovery (ARD) 1.0 dan Banyan untuk membantu agen AI menemukan sumber data terbuka dan mengambil angka langsung dari penerbitnya. Dalam rilis resmi Hugging Face (30/12), perusahaan menyebut katalog Banyan mencakup lebih dari 125.000 variabel publik dari sumber seperti SEC, Bank Dunia, Eurostat, dan Biro Sensus AS.

ARD 1.0 menetapkan cara standar bagi agen untuk mencari data, server MCP, dan keterampilan agen. Banyan menggabungkan pencarian data dengan layanan Discover Hugging Face, sehingga agen dapat mencari berbagai sumber itu melalui satu tempat. Katalog yang dihosting Hugging Face bisa dicari melalui klien MCP tanpa kunci API.

Banyan tidak menyalin tabel data. Dengan Open Knowledge Format (OKF), layanan ini memberikan keterangan tentang variabel, satuan, batasan, asal data, dan cara mengaksesnya. Setelah menemukan keterangan yang sesuai, agen dapat meminta angka terbaru langsung dari penerbit, tanpa perlu lebih dulu dibekali konektor khusus untuk setiap sumber.

Sebagai contoh, Hugging Face menunjukkan agen membandingkan belanja riset dan pengembangan Apple pada tahun fiskal 2023 dengan belanja riset dan pengembangan Spanyol pada 2023. Berdasarkan data SEC dan Bank Dunia dalam demonstrasi tersebut, angkanya masing-masing sekitar 29,9 miliar dolar AS dan 24,2 miliar dolar AS.

Secara umum, metadata seperti OKF berfungsi sebagai petunjuk bagi agen: ia menjelaskan data apa yang tersedia dan bagaimana mendapatkannya, sementara angka yang digunakan tetap berasal dari sumber aslinya.
