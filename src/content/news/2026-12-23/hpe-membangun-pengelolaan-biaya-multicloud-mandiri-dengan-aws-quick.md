---
title: "HPE membangun pengelolaan biaya multicloud mandiri dengan AWS Quick"
summary: "HPE memakai lapisan semantik berbasis AI di AWS Quick agar karyawan dapat menanyakan biaya AWS dan penyedia layanan cloud lain dengan bahasa sehari-hari, tanpa harus mengajukan tiket ke tim FinOps."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/how-hewlett-packard-enterprise-hpe-built-multicloud-financial-management-with-aws-quick/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-23T23:54:25.000Z
draft: false
sourceTitle: "How Hewlett Packard Enterprise (HPE) built multicloud financial management with AWS Quick"
categories: ["Penerapan Industri"]
---

Hewlett Packard Enterprise (HPE) membuat pengelolaan biaya dari berbagai layanan cloud bisa dilakukan mandiri dengan lapisan semantik berbasis AI di AWS Quick. Dalam tulisan tamu di blog resmi AWS (23/12), tim HPE mengatakan karyawan kini dapat menanyakan biaya AWS maupun penyedia cloud lain dengan bahasa sehari-hari dan memperoleh jawaban dalam percakapan yang sama.

Sebelumnya, pertanyaan seperti biaya pemindahan data antara dua wilayah pada bulan lalu harus diajukan melalui tiket kepada tim FinOps. HPE menyebut sebagian besar pertanyaan semacam itu kini bisa dijawab langsung oleh AWS Quick, sehingga insinyur dan eksekutif tidak perlu menunggu tim tersebut mengolah jawaban. Platform yang mendukungnya kini mencakup lebih dari 1.500 akun dari beberapa penyedia cloud.

Untuk menyatukan datanya, HPE memakai alur pemrosesan yang merapikan laporan biaya dan penggunaan dari tiap penyedia, lalu memuatnya ke Amazon Redshift. Tampilan terwujud di Redshift menggabungkan data ke format yang seragam dan membatasi cakupan sesuai unit bisnis. Saat data diperbarui, tampilan itu tetap menyajikan versi sebelumnya agar dasbor tetap dapat digunakan; AWS Quick kemudian menjadi antarmuka untuk mengajukan pertanyaan.

Secara umum, FinOps adalah praktik mengelola dan memahami biaya layanan cloud. Lapisan semantik membantu sistem menghubungkan pertanyaan sehari-hari dengan istilah dan data biaya yang berbeda-beda antarpenyedia, sehingga pengguna tidak harus tahu dasbor atau struktur data mana yang perlu dibuka.
