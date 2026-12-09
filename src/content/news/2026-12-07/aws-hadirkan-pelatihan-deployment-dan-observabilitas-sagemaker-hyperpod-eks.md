---
title: "AWS Hadirkan Pelatihan, Deployment, dan Observabilitas SageMaker HyperPod EKS Langsung di SageMaker Studio"
summary: "AWS (07/12) mengumumkan pembaruan SageMaker HyperPod yang memungkinkan data scientist mengirim tugas pelatihan, men-deploy model, dan memantau workload dari SageMaker Studio tanpa perlu menulis manifes Kubernetes atau menjalankan perintah kubectl."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/introducing-training-model-deployment-and-observability-capabilities-for-sagemaker-hyperpod-eks-in-sagemaker-studio/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T21:20:42.000Z
draft: false
sourceTitle: "Introducing training, model deployment, and observability capabilities for SageMaker HyperPod EKS in SageMaker Studio"
categories: ["Fitur & Skills","Produk Baru"]
---

Berdasarkan rilis resmi AWS (07/12), Amazon SageMaker HyperPod kini menghadirkan kemampuan pengiriman tugas pelatihan, deployment model, dan observabilitas langsung di dalam Amazon SageMaker Studio. SageMaker Studio adalah lingkungan pengembangan terintegrasi berbasis web untuk alur kerja machine learning, sedangkan SageMaker HyperPod adalah infrastruktur yang dirancang khusus untuk mengembangkan model AI generatif dalam skala besar, termasuk pelatihan, fine-tuning, dan inferensi, dengan dukungan orkestrasi Amazon Elastic Kubernetes Service (EKS) dan Slurm. Sebelumnya, pengiriman tugas dan deployment pada klaster HyperPod berbasis EKS mengharuskan data scientist menulis manifes Kubernetes dan menjalankan perintah kubectl, sementara diagnosis kegagalan dilakukan dengan berpindah-pindah antara konsol Amazon Managed Grafana dan Amazon CloudWatch.

Kini data scientist dapat mengirim tugas pelatihan PyTorch dan Ray serta men-deploy model melalui formulir satu halaman lengkap dengan pratinjau YAML langsung di SageMaker Studio. Sumber model dapat berasal dari Amazon SageMaker JumpStart, Amazon Simple Storage Service (S3), atau Amazon FSx. Add-on SageMaker HyperPod Observability menampilkan metrik dan log di halaman detail, lengkap dengan kondisi Kubernetes, peristiwa Kubernetes, dan log CloudWatch, sehingga diagnosis workload tidak lagi harus meninggalkan lingkungan kerja. Pengguna dengan hak akses tambahan juga dapat menentukan konfigurasi komputasi sebagai preset tervalidasi untuk digunakan ulang di seluruh klaster HyperPod, serta mengelola prioritas workload melalui tampilan antrean tugas terpadu.

Pembaruan ini ditujukan pada klaster SageMaker HyperPod yang menggunakan orkestrasi Amazon EKS dan telah memasang operator serta add-on yang diperlukan, seperti HyperPod Training Operator untuk pelatihan PyTorch terdistribusi, HyperPod Inference Operator untuk deployment model, KubeRay Operator untuk workload berbasis Ray, HyperPod Task Governance untuk manajemen multi-tenancy, dan HyperPod Observability add-on untuk metrik serta log. Setelah prasyarat terpenuhi, data scientist cukup membuka SageMaker Studio, memilih HyperPod dari panel navigasi, lalu membuat tugas melalui formulir yang mencakup detail, namespace, komputasi, lingkungan, dan penyimpanan, lengkap dengan kolom Ownership untuk mengatur siapa yang dapat menghentikan atau mengubah workload.

Secara umum, Kubernetes adalah sistem orkestrasi yang banyak dipakai untuk menjalankan aplikasi dalam kontainer, dan kubectl adalah alat baris perintah untuk berinteraksi dengannya. Dengan memindahkan interaksi tersebut ke dalam antarmuka formulir di SageMaker Studio, AWS menyasar data scientist yang lebih memilih bekerja lewat tampilan visual daripada menulis manifes YAML secara manual, sehingga alur kerja dari pengiriman tugas hingga pemantauan dapat dilakukan di satu tempat.
