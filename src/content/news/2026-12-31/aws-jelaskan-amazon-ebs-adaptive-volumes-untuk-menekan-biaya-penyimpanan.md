---
title: "AWS jelaskan Amazon EBS Adaptive Volumes untuk menekan biaya penyimpanan"
summary: "Amazon EBS Adaptive Volumes gp3a dan io2a menghitung biaya berdasarkan data yang tersimpan. AWS Transform menilai jenis volume untuk tiap beban kerja saat migrasi dan menerapkan rekomendasi itu."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/reduce-block-storage-costs-with-amazon-ebs-adaptive-volumes-and-aws-transform/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-31T17:56:15.000Z
sitePublishedAt: 2027-01-01T03:35:52.597Z
edition: {"date":"2027-01-01","name":"pagi"}
draft: false
sourceTitle: "Reduce block storage costs with Amazon EBS Adaptive Volumes and AWS Transform"
categories: ["Standar Umum"]
---

AWS menjelaskan Amazon EBS Adaptive Volumes, yakni gp3a dan io2a, yang menghitung biaya penyimpanan berdasarkan data terpakai, bukan seluruh kapasitas yang disediakan. Dalam rilis resminya, AWS (31/12) juga menjelaskan bahwa AWS Transform menilai jenis volume yang sesuai bagi tiap beban kerja saat migrasi, lalu menerapkan rekomendasi tersebut dalam proses pemindahan ke AWS.

Perubahan ini relevan bagi perusahaan yang memindahkan volume berukuran besar dari pusat data sendiri, tetapi hanya memakai sebagian kapasitasnya. Contohnya, volume 1.000 GiB dengan data 300 GiB ditagih untuk 300 GiB pada gp3a atau io2a, sementara kapasitas penuh tetap tersedia. Pada gp3 dan io2, biaya penyimpanan dihitung dari kapasitas yang disediakan. Biaya gp3a untuk kinerja dihitung terpisah; AWS menyebut kinerja dan daya tahannya setara dengan gp3, sementara io2a memiliki tarif IOPS yang sama dengan io2.

Menurut AWS, tagihan pada volume adaptif mengikuti perubahan jumlah data yang tersimpan. Secara umum, penyimpanan blok menyediakan ruang seperti cakram yang dapat digunakan sistem operasi dan aplikasi; karena itu, selisih antara kapasitas yang disediakan dan data yang benar-benar tersimpan dapat memengaruhi biaya.
