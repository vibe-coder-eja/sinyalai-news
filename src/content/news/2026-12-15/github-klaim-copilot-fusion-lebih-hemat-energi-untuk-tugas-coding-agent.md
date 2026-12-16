---
title: "GitHub Klaim Copilot Fusion Lebih Hemat Energi untuk Tugas Coding Agent"
summary: "GitHub (15/12) merilis analisis bersama Microsoft AI for Good Lab yang menyebut Copilot Fusion memakai sekitar 41% energi lebih sedikit per percobaan dibanding pendekatan runner-up pada Terminal-Bench 4.1."
company: "GitHub"
source: "https://blog.github.com/ai-and-ml/github-copilot/how-github-copilot-fusion-can-save-energy-on-coding-agent-tasks/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T16:00:00.000Z
draft: false
sourceTitle: "How GitHub Copilot Fusion can save energy on coding agent tasks"
categories: ["Produk Baru","Penerapan Industri"]
---

Berdasarkan rilis resmi GitHub (15/12), Copilot Fusion, pendekatan baru untuk menjalankan tugas coding agent, disebut memakai sekitar 41% energi lebih sedikit per percobaan dibanding pendekatan runner-up pada benchmark Terminal-Bench 4.1. Angka tersebut berasal dari analisis yang dilakukan bersama Microsoft AI for Good Lab dan dihitung per attempt, bukan per sesi panjang.

Copilot Fusion adalah cara kerja yang menggabungkan beberapa model AI sekaligus dalam satu alur coding agent. Alih-alih menugaskan satu model besar menuntaskan seluruh pekerjaan dari awal sampai akhir, sistem memecah tugas menjadi langkah-langkah kecil dan memilih model yang paling sesuai untuk tiap langkah. Model yang lebih ringan dipakai untuk hal-hal sederhana, dan model yang lebih besar hanya dipanggil saat langkahnya benar-benar rumit. Cara ini mirip seperti membagi pekerjaan rumah tangga: tidak perlu menyewa tukang untuk memasang lampu yang tinggal diputar.

GitHub menjelaskan bahwa penghematan energi terutama muncul karena lebih sedikit token yang diproses pada model-model besar. Token adalah potongan teks yang dibaca dan ditulis model saat berpikir; semakin banyak token yang diproses, semakin besar daya komputasi yang terpakai. Dengan menugaskan model kecil untuk langkah ringan, total energi per attempt turun, sementara hasil akhirnya tetap terjaga. Pada Terminal-Bench 4.1, sebuah benchmark yang menguji kemampuan agent menyelesaikan tugas di terminal komputer, Copilot Fusion tetap menuntaskan tugas dengan baik meski konsumsi energinya lebih rendah.

Bagi pengguna Copilot, implikasi praktisnya terasa pada biaya dan durasi. Agent yang lebih hemat berarti tagihan API lebih ringan dan respons bisa datang lebih cepat, terutama untuk pekerjaan berulang seperti menulis tes, memperbaiki format kode, atau memperbarui dokumentasi. Tim yang menjalankan banyak agent secara paralel juga mendapat manfaat karena beban GPU, yaitu chip khusus yang menjadi otak penghitungan AI, tidak langsung melonjak.

Secara umum, konsep memecah tugas dan mencampur model berbeda ini mulai dikenal sebagai pendekatan multi-model atau model routing. Idenya sederhana: tidak semua pekerjaan butuh model terbesar, dan mencocokkan ukuran model dengan tingkat kesulitan tugas bisa menghemat sumber daya tanpa mengorbankan kualitas. Karena konsumsi energi AI menjadi sorotan publik, efisiensi seperti ini juga bagian dari upaya membuat penggunaan AI lebih berkelanjutan.
