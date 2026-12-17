---
title: "NVIDIA paparkan paket OCI bertanda tangan untuk distribusi skill agen AI"
summary: "NVIDIA menjelaskan cara mendistribusikan skill dan plugin agen AI sebagai paket bertanda tangan dan berversi. Tim dapat memeriksa asal, isi, dan hasil evaluasi sebelum memasangnya atau menyalin rilis yang disetujui ke registri internal."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/making-agentic-artifact-distribution-more-secure-with-verifiable-oci-packaged-skills/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-16T17:00:00.000Z
draft: false
sourceTitle: "Making Agentic Artifact Distribution More Secure with Verifiable, OCI-Packaged Skills"
categories: ["Fitur & Skills"]
---

NVIDIA memaparkan cara mengemas dan mendistribusikan skill serta plugin agen AI agar tim dapat memeriksa siapa penerbitnya dan versi apa yang dipasang. Dalam tulisan blognya, NVIDIA (16/12) menjelaskan penggunaan paket OCI bertanda tangan di NGC Catalog untuk menyalurkan skill yang telah disetujui melalui registri internal. Pendekatan ini ditujukan antara lain bagi organisasi yang perlu mengelola distribusi perangkat lunak sendiri, termasuk lingkungan yang akses internetnya dibatasi.

Bagi tim pengembang, skill yang dipasang dapat memengaruhi informasi yang dibaca agen pemrograman dan tindakan yang dijalankannya, termasuk menjalankan skrip. Dalam contoh NVIDIA, tim mengambil skill cuOpt Numerical Optimization API dari NGC, memeriksa tanda tangan paket dan tanda tangan skill di dalamnya, lalu memasangnya pada agen. Skill itu memandu agen membuat dan menjalankan skrip perencanaan produksi untuk menyelesaikan masalah optimasi linear sederhana serta memeriksa kendalanya.

NVIDIA juga menyediakan plugin terverifikasi, seperti DOCA dan FLARE, melalui Plugin Catalog di GitHub. Setiap plugin memuat tanda tangan untuk bundelnya, kartu informasi plugin, dan laporan tolok ukur bertanda tangan. NVIDIA menyebut pemeriksaan mencakup pemindaian risiko keamanan dan pengujian beberapa agen pemrograman dalam lingkungan terisolasi; hasilnya dinilai berdasarkan keamanan, ketepatan, kemudahan ditemukan, efektivitas, dan efisiensi. SkillEvaluator, perangkat sumber terbuka NVIDIA, digunakan untuk mengevaluasi kualitas, keamanan, dan kinerja skill.

Paket OCI memuat versi tertentu dari skill atau plugin beserta instruksi, skrip pendukung, dan berkas referensinya. Rilis juga dapat dikaitkan dengan bukti tambahan, seperti daftar komponen perangkat lunak dan keterangan tentang dampak kerentanan yang diketahui. NVIDIA menyatakan telah membuka Agent Package Specification agar registri dan kerangka kerja agen lain dapat mengadopsi format distribusi ini.

Secara umum, OCI adalah standar terbuka yang lazim digunakan untuk mengemas dan mendistribusikan citra kontainer. Pengemasan dengan standar ini juga memberi tim cara untuk melacak versi artefak dan meninjau bukti terkait sebelum menyetujui pemasangannya; tanda tangan digital membantu memeriksa identitas penerbit dan memastikan berkas sesuai dengan rilis yang ditandatangani.
