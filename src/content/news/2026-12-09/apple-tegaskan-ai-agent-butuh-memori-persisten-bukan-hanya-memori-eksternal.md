---
title: "Apple Tegaskan AI Agent Butuh Memori Persisten, Bukan Hanya Memori Eksternal"
summary: "Apple (09/12) merilis position paper yang berargumen bahwa sistem AI agentik saat ini belum memiliki mekanisme scalable untuk mempertahankan kesadaran atas interaksi masa lalu, sehingga performa jangka panjang menurun."
company: "Apple"
source: "https://machinelearning.apple.com/research/persistent-awareness-external-memory"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-09T00:00:00.000Z
draft: false
sourceTitle: "AI Agents Need Persistent Awareness, Not Just External Memory"
categories: ["Fitur & Skills","Riset & Kebijakan"]
---

Berdasarkan rilis resmi Apple (09/12), tim riset machine learning Apple menerbitkan position paper berjudul "AI Agents Need Persistent Awareness, Not Just External Memory". Tulisan ini menyoroti keterbatasan arsitektur AI agentik masa kini ketika harus beroperasi dalam jangka panjang, misalnya menyelesaikan tugas yang berlangsung berjam-jam, berhari-hari, atau lintas sesi percakapan. Menurut Apple, sistem agentik belum punya cara terukur untuk mempertahankan "kesadaran" atas apa yang pernah terjadi sebelumnya.

Apple mendefinisikan kesadaran terhadap masa lalu sebagai kemampuan sebuah agen untuk menyesuaikan perilakunya berdasarkan representasi terstruktur dan selektif dari lintasannya sendiri. Dengan kerangka itu, penulis—Gabriele Prato dan Mehrdad Farajtabar—menilai pendekatan yang umum dipakai sekarang, yaitu jendela konteks (context window) dan retrieval dari memori eksternal, hanya memberikan pendekatan parsial. Hasilnya, kondisi internal agen menjadi terpecah-pecah dan kinerja pada tugas jangka panjang menurun.

Sebagai solusi, paper ini membahas continual learning, yaitu kemampuan model mengintegrasikan pengalaman masa lalu ke dalam parameternya. Apple mengakui pendekatan ini secara prinsip lebih tepat, tetapi menilai belum praktis dalam waktu dekat karena masalah catastrophic forgetting—yaitu kecenderungan model melupakan pengetahuan lama saat dilatih dengan data baru—serta biaya pelatihan online berskala besar yang tinggi. Alih-alih menunggu continual learning matang, Apple mengusulkan mekanisme memori di tingkat inferensi (saat model sudah berjalan, bukan saat dilatih) yang menggabungkan memori eksternal dengan representasi internal, sehingga agen tidak hanya menarik informasi secara reaktif saat dibutuhkan, tetapi mempertahankan kesadaran yang konsisten.

Terakhir, paper ini merumuskan agenda riset untuk kesadaran persisten pada sistem agentik dan menilai bahwa evaluasi perilaku jangka panjang serta kapasitas memori masih menjadi tantangan yang belum banyak dieksplorasi.

Secara umum, position paper adalah jenis publikasi akademis yang berisi argumen dan arah pandang penulis, bukan hasil eksperimen final. Istilah context window merujuk pada jumlah teks yang bisa diproses model sekaligus dalam satu percakapan, sementara retrieval dari memori eksternal berarti model mencari potongan informasi relevan dari penyimpanan di luar dirinya saat menjawab. Gagasan Apple ini selaras dengan tren riset agentik yang kini banyak membahas bagaimana agen AI bisa bekerja lintas sesi tanpa kehilangan konteks penting.
