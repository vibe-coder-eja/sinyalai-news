---
title: "Apple meneliti hukum skala model bahasa berbasis suara"
summary: "Apple menguji lebih dari 50 konfigurasi model bahasa berbasis suara untuk melihat hubungan kapasitas model, jumlah data, dan komputasi. Hasilnya menunjukkan model suara dan model teks mengikuti pola skala yang berbeda."
company: "Apple"
source: "https://machinelearning.apple.com/research/scaling-laws-speech-models"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T00:00:00.000Z
draft: false
sourceTitle: "Scaling Laws for Speech-Only Language Models"
categories: ["Rilis Model"]
---

Apple meneliti bagaimana kapasitas model bahasa berbasis suara dan jumlah data memengaruhi kebutuhan komputasi serta kemampuan model. Dalam riset yang dirilis Apple (18/12), para peneliti menguji lebih dari 50 konfigurasi model yang dilatih dari awal menggunakan kumpulan data berisi tujuh juta jam rekaman. Studi ini juga membandingkan pola perkembangan model suara dengan model bahasa yang belajar dari teks.

Model bahasa berbasis suara memproses rekaman sebagai rangkaian token, yakni unit data yang diolah model. Tokenizer suara terpadu dirancang untuk menangkap isi ujaran dan petunjuk akustik, termasuk ciri cara seseorang berbicara. Contohnya, intonasi dapat membantu membedakan pertanyaan dari pernyataan meskipun susunan katanya serupa. Pendekatan ini memungkinkan model mempelajari bahasa langsung dari suara tanpa memerlukan pengawasan berupa transkrip.

Untuk mengukur pengaruh ukuran model dan data, peneliti menggunakan pendekatan IsoFLOP, yaitu membandingkan konfigurasi model dalam batas anggaran komputasi tertentu. Menurut hasil studi, nilai kesalahan pada data validasi dapat menjadi petunjuk yang andal untuk menilai kemampuan linguistik, ciri vokal, dan karakteristik akustik. Dari pengukuran itu, tim menyusun hukum skala yang menggambarkan perubahan kemampuan model seiring bertambahnya komputasi. Pada konfigurasi optimal, kapasitas model meningkat lebih cepat daripada jumlah data, sehingga model suara semakin efisien dalam penggunaan data saat skalanya membesar.

Tim juga melatih model suara dengan konfigurasi komputasi optimal hingga mencapai tujuh miliar parameter. Menurut Apple, rumus skala yang mereka susun memperkirakan nilai kesalahan model tersebut dengan selisih kurang dari 0,25 persen. Model itu juga menyamai atau melampaui model suara yang memulai pelatihan dengan bobot dari model teks. Namun, ketika dibandingkan dengan model teks yang dilatih memakai transkrip dari kumpulan rekaman yang sama, model suara memerlukan komputasi jauh lebih besar untuk mencapai ketepatan linguistik sebanding. Secara umum, parameter menunjukkan kapasitas yang dapat dipelajari model, sedangkan komputasi adalah sumber daya yang digunakan selama pelatihan; kebutuhan keduanya membantu menjelaskan biaya pengembangan model suara.
