---
title: "AWS membagikan agen Text-to-SQL korektif mandiri di Amazon Bedrock"
summary: "Contoh implementasi AWS memakai agen yang memperbaiki kueri SQL setelah gagal dan cache semantik untuk pertanyaan berulang. Satu templat menyiapkan konektor ke beberapa basis data dan dapat diterapkan dalam waktu kurang dari 30 menit."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/build-a-self-correcting-text-to-sql-agent-with-semantic-caching-on-amazon-bedrock/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-22T22:45:37.000Z
draft: false
sourceTitle: "Build a self-correcting Text-to-SQL agent with semantic caching on Amazon Bedrock"
categories: ["Produk Baru"]
---

AWS (22/12) membagikan contoh implementasi agen Text-to-SQL di Amazon Bedrock yang dapat memperbaiki kueri setelah gagal dan menyimpan jawaban untuk pertanyaan serupa. Dibangun dengan Strands Agents SDK dan dijalankan di AgentCore runtime, sistem ini disiapkan melalui satu templat AWS CloudFormation; penerapan biasanya memakan waktu kurang dari 30 menit.

Bagi analis yang kerap menanyakan hal serupa dengan susunan kata berbeda, cache dapat menghindari pembuatan kueri dari awal. Agen juga dapat mengubah pertanyaan dalam bahasa sehari-hari menjadi SQL, memeriksa dan menjalankan kueri, lalu menyajikan hasilnya dengan bahasa biasa. Jika kueri gagal, agen mengelompokkan jenis kesalahan dan mencoba menulis ulang kueri hingga tiga kali, bukan mengirim ulang kueri yang sama.

Cache semantiknya memakai Amazon MemoryDB for Valkey. Pertanyaan yang nyaris sama dapat dijawab langsung dari cache tanpa memanggil model, sedangkan pertanyaan parafrasa diperiksa lebih dulu oleh model lain untuk memastikan jawabannya memang sama. Menurut evaluasi AWS pada basis data analisis risiko, delapan pertanyaan uji dijawab dengan benar; pertanyaan berulang dijawab dalam sekitar 170 milidetik, dibandingkan sekitar 14 detik tanpa cache. Pada kumpulan uji berlabel, cache mengenali 77 persen pertanyaan parafrasa dan tidak memberikan jawaban keliru.

Templat tersebut menyediakan konektor untuk Amazon Redshift, Amazon RDS untuk PostgreSQL dan MySQL, serta Snowflake. AWS mencatat bahwa MemoryDB berjalan sebagai klaster yang selalu aktif dan memiliki biaya bulanan tetap, sehingga manfaat penghematan cache bergantung pada banyaknya pertanyaan berulang. Secara umum, Text-to-SQL merujuk pada sistem yang menerjemahkan pertanyaan berbahasa alami menjadi kueri untuk mengambil data dari basis data.
