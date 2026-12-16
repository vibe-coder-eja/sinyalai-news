---
title: "IBM rilis managed workflows untuk orkestrasi aplikasi quantum-klasik di IBM Quantum Platform"
summary: "IBM (14/12) memperkenalkan managed workflows di IBM Quantum Platform untuk menjalankan aplikasi hybrid quantum-klasik dalam skala lebih besar, mengurangi beban operasional peneliti dalam mengelola infrastruktur."
company: "IBM"
source: "https://research.ibm.com/blog/managed-workflows?utm_medium=rss&utm_source=rss"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-14T05:00:00.000Z
draft: false
sourceTitle: "Managed workflows for quantum-classical applications"
categories: ["Fitur & Skills","Produk Baru"]
---

Berdasarkan tulisan di blog risetnya, IBM (14/12) memperkenalkan fitur managed workflows yang terintegrasi langsung di IBM Quantum Platform. Fitur ini dirancang untuk membantu peneliti mengemas, menyebarkan, dan menjalankan aplikasi quantum-klasik di atas prosesor quantum, GPU, sistem penyimpanan, dan infrastruktur komputasi awan tanpa harus menyiapkan atau mengelola sumber daya tersebut secara manual.

Managed workflows dibangun di atas tumpukan teknologi IBM Quantum Functions dan ditujukan untuk beban kerja quantum-centric supercomputing, yaitu pendekatan yang menggabungkan sumber daya klasik dan quantum agar setiap tugas dapat ditangani oleh komponen yang paling sesuai. Dalam praktiknya, aplikasi quantum modern tidak lagi cukup dijalankan dari satu notebook lokal: prosesnya dapat berlangsung berhari-hari hingga berminggu-minggu, menghasilkan data antara yang besar, dan membutuhkan lingkungan komputasi khusus yang harus diorkestrasi secara berkelanjutan.

Bagi peneliti, konsekuensinya cukup langsung. Eksekusi workflow kini bersifat persisten, artinya pekerjaan hybrid yang berjalan lama dapat terus berlangsung tanpa terikat pada sesi notebook lokal. GPU, penyimpanan bersama, dan pola deployment yang dapat dipakai ulang sudah tersedia di dalam platform yang sama dengan yang biasa dipakai untuk mengembangkan algoritma quantum. Dengan begitu, peneliti dapat lebih banyak berfokus pada pengembangan, pengujian, dan evaluasi algoritma, dan lebih sedikit pada pekerjaan administratif seputar infrastruktur.

Salah satu contoh pemanfaatan yang disebut IBM adalah Fulqrum, paket perangkat lunak sumber terbuka di dalam ekosistem Qiskit yang mempercepat tahap diagonalisasi klasik pada metode seperti sample-based quantum diagonalization (SQD) untuk simulasi kimia kuantum. IBM menjelaskan bahwa Fulqrum memanfaatkan managed workflows untuk menjalankan komputasi klasik dan quantum secara terkoordinasi dalam mempelajari sistem molekuler yang lebih besar dan kompleks.

Secara umum, istilah workflow dalam konteks ini merujuk pada rangkaian langkah komputasi yang saling terhubung, mulai dari pemrosesan awal di CPU atau GPU, pengiriman sirkuit ke prosesor quantum (QPU), hingga pengumpulan dan analisis hasil. Ketika langkah-langkah tersebut harus berjalan dalam urutan tertentu, dengan data yang dibagi, dan dalam jangka waktu panjang, orkestrasi menjadi komponen penting agar proses tidak terputus atau harus diulang dari awal.
