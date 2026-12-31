---
title: "AWS sediakan rekomendasi inferensi SageMaker untuk HyperPod berorkestrasi Amazon EKS"
summary: "Amazon SageMaker Optimized Generative AI inference recommendations kini tersedia untuk klaster HyperPod yang diorkestrasi dengan Amazon EKS. Layanan ini menguji konfigurasi model berdasarkan pola permintaan dan sasaran pengguna."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-optimized-generative-ai-inference-recommendations-are-now-available-on-your-amazon-sagemaker-hyperpod-clusters/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-30T23:30:18.000Z
sitePublishedAt: 2026-12-31T15:07:01.579Z
edition: {"date":"2026-12-31","name":"malam"}
draft: false
sourceTitle: "Amazon SageMaker Optimized Generative AI inference recommendations are now available on your Amazon SageMaker HyperPod clusters"
categories: ["Riset & Kebijakan"]
---

Berdasarkan rilis resmi AWS (30/12), Amazon SageMaker Optimized Generative AI inference recommendations kini tersedia untuk klaster Amazon SageMaker HyperPod yang diorkestrasi dengan Amazon Elastic Kubernetes Service (EKS). Layanan ini menguji beberapa konfigurasi penyajian model menggunakan pola permintaan yang dideskripsikan pengguna, lalu menyusun rekomendasi berperingkat dan berkas konfigurasi Kubernetes yang siap diterapkan. Pengujian berjalan pada simpul komputasi yang ditambahkan sementara ke klaster.

Pengguna memilih sasaran pengujian: meningkatkan laju pemrosesan, mengurangi waktu tunggu sampai token pertama muncul (TTFT), atau menekan biaya. Sistem kemudian memilih kandidat konfigurasi dan mengukur waktu respons, jeda antartoken, serta jumlah permintaan dan token yang diproses. AWS menyebut pengukuran yang terganggu oleh beban kerja lain akan dibuang.

Konfigurasi yang diuji dapat berbeda dalam jenis perangkat lunak penyajian, jumlah GPU yang dipakai satu salinan model, jumlah salinan model per simpul, dan banyaknya permintaan yang diproses bersamaan. AWS melaporkan bahwa dalam pengujian Llama-3.2-3B-Instruct, simpul ml.g7.12xlarge membutuhkan 12 menit untuk menerima permintaan uji pertama; pengujian tiga konfigurasi berikutnya memakan 58 menit. Angka tersebut merupakan hasil pengujian yang disampaikan AWS.

Pengaturan awal memerlukan satu tumpukan AWS CloudFormation untuk setiap klaster agar SageMaker AI mendapat izin yang diperlukan. Untuk sasaran laju pemrosesan, sistem dapat mengoptimalkan model dengan EAGLE 3 speculative decoding; untuk sasaran latensi, sistem dapat menyetel kernel. Proses optimasi berlangsung sebagai tugas pelatihan SageMaker AI di akun pengguna, bukan di klaster HyperPod, dan menggunakan kuota tugas pelatihan. Sasaran biaya tidak menjalankan kedua optimasi tersebut. Hasil rekomendasi disimpan di Amazon S3 sebagai berkas Deployment dan Service Kubernetes; klaster yang memakai pengaya HyperPod inference operator juga mendapat InferenceEndpointConfig.

Secara umum, inferensi adalah tahap ketika model yang telah dilatih memproses masukan untuk menghasilkan keluaran, seperti jawaban teks. Ukuran seperti waktu menuju token pertama dan laju pemrosesan membantu tim membandingkan respons model dari sisi kecepatan, sementara sasaran biaya memberi dasar perbandingan lain.
