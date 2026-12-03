---
title: "Intuit dan OpenAI Rilis NightFalcon, Alat Keamanan Berbasis AI untuk Memetakan Celah di Alur Kerja Bisnis"
summary: "Intuit dan OpenAI membangun NightFalcon, sistem tinjauan keamanan bertenaga AI yang menelusuri celah pada alur kerja bisnis lintas layanan. Dalam penggunaan internalnya, Intuit menyebut 87% temuan NightFalcon merupakan kerentanan nyata yang berhasil diperbaiki."
company: "OpenAI"
source: "https://openai.com/business/customer-stories/intuit"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T14:00:00.000Z
draft: false
sourceTitle: "Intuit and OpenAI build NightFalcon to secure complex workflows"
categories: ["Fitur & Skills"]
---

Berdasarkan rilis resmi OpenAI (03/12), Intuit dan OpenAI membangun NightFalcon, sistem tinjauan keamanan berbasis AI yang dirancang untuk menelusuri celah pada alur kerja bisnis yang tersebar di banyak layanan dan repositori kode. Sistem ini menggabungkan pemahaman Intuit tentang aplikasi bisnisnya dengan kemampuan keamanan siber dari model OpenAI yang tersedia lewat layanan Daybreak Blue dan Daybreak Red.

NightFalcon muncul dari masalah yang makin umum di banyak perusahaan: semakin cepat kode ditulis dan diubah, semakin sulit bagi tim keamanan mengikuti setiap perubahan. Sebuah fitur bisa lolos uji fungsi, tetapi tetap meninggalkan celah keamanan. Contohnya, pada alur reimbursement yang melibatkan tiga layanan—satu mencatat permintaan, satu lagi menyetujui, dan satu lagi mengirim pembayaran—jika tidak ada pengecekan siapa yang boleh mengubah permintaan, seorang pengguna bisa mengubah nominal yang sudah disetujui dari 50 menjadi 500 dolar. Jika perubahan itu tidak memicu persetujuan ulang, layanan pembayaran bisa saja mencairkan angka yang lebih tinggi.

Untuk menemukan masalah seperti ini, NightFalcon memetakan hubungan antar layanan, data, dan alur kerja dalam semacam graf kode. Tim keamanan bisa menambahkan kebijakan dan aturan otorisasi agar tinjauan lebih terarah. Agen AI kemudian menyelidiki potensi celah dengan menelusuri alur kerja dari ujung ke ujung, mencari kelemahan pada logika bisnis—mulai dari celah otorisasi, izin yang berlebihan, hingga autentikasi yang hilang. Temuan yang berisiko tinggi kemudian diuji lewat tinjauan adversarial, di mana agen terpisah saling menguji bukti temuan sebelum akhirnya diserahkan ke engineer untuk divalidasi dan diperbaiki.

Dalam penggunaan internalnya, Intuit melaporkan bahwa 87% temuan NightFalcon merupakan kerentanan terkonfirmasi yang berhasil diperbaiki, sementara sisanya dinilai tidak berbahaya. Jenis temuan yang paling sering muncul adalah celah otorisasi (sekitar 3 dari 10), izin berlebihan (hampir 2 dari 10), dan autentikasi yang hilang (sekitar 1 dari 7). Intuit juga telah merilis NightFalcon secara open source agar tim keamanan lain bisa membangun di atasnya.

Secara umum, istilah authorization gap merujuk pada celah di mana aturan "siapa boleh melakukan apa" tidak diterapkan dengan benar, sedangkan excessive permissions berarti sebuah layanan atau pengguna memiliki akses lebih dari yang seharusnya. Pendekatan NightFalcon menarik karena tidak hanya berhenti pada menemukan baris kode yang mencurigakan, melainkan menghubungkan celah tersebut dengan dampak bisnisnya—misalnya siapa yang bisa mengubah data dan layanan mana yang seharusnya menegakkan aturan—sehingga engineer punya konteks yang cukup untuk memutuskan prioritas perbaikan.
