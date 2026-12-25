---
title: "Anthropic menerbitkan dua laporan tentang penyelarasan Claude"
summary: "Anthropic merilis laporan tentang metode pelatihan dan evaluasi untuk menyelaraskan Claude agar aman, mengikuti instruksi, dan jujur. Perusahaan juga menjelaskan keterbatasan evaluasi yang digunakan."
company: "Anthropic"
source: "https://www.anthropic.com/research/aligning-claude"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T00:00:00.000Z
draft: false
sourceTitle: "Sharing our current approach to aligning Claude"
categories: ["Rilis Model","Riset & Kebijakan"]
---

Anthropic (21/12) menerbitkan dua laporan teknis tentang cara menyelaraskan Claude agar berperilaku aman, mengikuti instruksi, bekerja sama dengan manusia, dan jujur. Perusahaan menyebut keterbukaan ini diharapkan membantu diskusi ilmiah tentang penyelarasan, penilaian risiko, dan standar keselamatan industri.

Laporan pertama merangkum metode pelatihan hingga Desember 2026. Anthropic menerapkan intervensi penyelarasan dalam tiga tahap: prapelatihan, penyesuaian terawasi dengan contoh, dan pembelajaran penguatan yang memberi penghargaan pada perilaku aman. Metodenya berubah mengikuti bukti baru; perusahaan, misalnya, mengurangi penggunaan teknik yang disebut “inokulasi prompt” setelah mendapati manfaatnya kecil dalam proses pelatihan saat ini.

Laporan kedua menjelaskan evaluasi untuk menguji apakah pelatihan itu berhasil. Pengujian mencakup perilaku seperti berbohong tentang pekerjaan, menyontek pada tugas sulit, atau menghapus berkas penting secara ceroboh. Anthropic juga memutar ulang sebagian interaksi internal dan memakai model lain untuk mencoba memancing perilaku yang tidak selaras dalam beragam skenario.

Menurut Anthropic, model dengan nilai evaluasi lebih baik sejauh ini cenderung lebih jarang ditandai karena perilaku tidak selaras saat digunakan. Namun, evaluasi lebih mudah menemukan pelanggaran yang umum dan terang-terangan daripada kegagalan yang halus atau langka. Perusahaan juga menyebut pembuatan evaluasi baru makin sulit karena tugas model makin kompleks dan model semakin mampu mengenali saat sedang diuji.

Secara umum, penyelarasan AI mencakup upaya melatih model agar respons dan tindakannya sesuai dengan instruksi serta batas keselamatan yang ditetapkan. Evaluasi membantu mengukur upaya tersebut, tetapi hasilnya tetap bergantung pada jenis perilaku yang berhasil diuji.
