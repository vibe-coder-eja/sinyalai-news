---
title: "Meta perkenalkan agen AI untuk optimasi kapasitas iklan, kontribusinya capai dua pertiga target efisiensi"
summary: "Meta (07/12) memperkenalkan Ads Serving Efficiency Agent (ASEA), agen orkestrasi yang mengoordinasikan sub-agen untuk optimasi kapasitas pada fleet inference iklan. Dalam empat bulan pertama, ASEA menyumbang sekitar dua pertiga target efisiensi kapasitas layanan iklan Meta."
company: "Meta"
source: "https://engineering.fb.com/2026/12/07/ml-applications/from-domain-expertise-to-ai-agents-scaling-ads-inference-fleet-optimization-at-meta/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T17:00:57.000Z
draft: false
sourceTitle: "From Domain Expertise to AI Agents: Scaling Ads Inference Fleet Optimization at Meta"
categories: ["Fitur & Skills","Produk Baru"]
---

Meta (07/12) memperkenalkan Ads Serving Efficiency Agent (ASEA), sebuah agen orkestrasi tingkat atas yang mengoordinasikan sub-agen khusus untuk optimasi kapasitas pada fleet inference iklan perusahaan. Dalam empat bulan pertama sejak diterapkan, ASEA menyumbang sekitar dua pertiga dari target efisiensi kapasitas layanan iklan Meta dan membantu satu tim meluncurkan model dengan kebutuhan komputasi dua kali lipat per permintaan pada footprint yang relatif sama dengan pendahulunya.

Bagi tim infrastruktur yang setiap hari harus menyeimbangkan kapasitas dengan lonjakan traffic, pekerjaan optimasi inference biasanya berulang: menjalankan load test, mengidentifikasi sumber daya yang menjadi bottleneck, menyesuaikan konfigurasi serving, lalu memvalidasi hasilnya sebelum diterapkan. Tantangannya, pekerjaan ini harus dilakukan terus-menerus dan aman di seluruh fleet yang besar dan heterogen, karena konfigurasi yang tepat berbeda untuk tiap model dan perangkat keras, dan berubah seiring evolusi traffic dan workload. Pengaturan default yang konservatif menjaga keandalan, tetapi diam-diam menyisakan kapasitas yang tidak terpakai.

ASEA menjawab tantangan itu dengan mengoordinasikan sub-agen yang berbagi data layer dan domain skills berisi aturan keputusan, pengecualian, serta safety guardrails dari para engineer. Bersama-sama, agen-agen ini mengidentifikasi peluang dan mengusulkan optimasi pada autoscaling, load balancing, retirement deployment yang tidak aktif, traffic routing, container sizing, estimasi kapasitas, dan topologi deployment. Skrip dan alat otomatis yang sudah ada tetap menjalankan query telemetri, load test, dan health check; agen-agen ASEA yang merangkai hasilnya dan menafsirkan maknanya untuk tiap deployment sebelum mengajukan rekomendasi. Engineer tetap meninjau setiap proposal dan memantau setiap rollout.

Menurut tim Meta, pelajaran terbesar dari penerapan ASEA adalah bahwa agen menemukan efisiensi lebih cepat daripada kemampuan tim untuk membuktikan keamanannya. Dengan kata lain, validasi, bukan penemuan peluang, kini menjadi bottleneck, dan menjadi fokus pengembangan berikutnya.

Secara umum, istilah inference fleet merujuk pada kumpulan server dan perangkat keras yang menjalankan model AI untuk melayani permintaan pengguna secara langsung, misalnya saat sistem menampilkan iklan yang dipersonalisasi. Dalam konteks ini, optimasi kapasitas berarti menyesuaikan sumber daya yang dialokasikan agar cukup untuk menyerap lonjakan traffic tanpa menyisakan kapasitas yang tidak perlu, sehingga penggunaan listrik dan sumber daya komputasi bisa ditekan. Karena model, perangkat keras, dan pola traffic terus berubah, pengaturan optimal cepat menjadi usang, sehingga pekerjaan optimasi tidak bisa diselesaikan sekali jadi melainkan harus berlangsung berkelanjutan.
