---
title: "Hugging Face dan IBM Research rilis RAD-TFM, cara adaptasi model fondasi tabular lewat data sintetis"
summary: "Hugging Face (15/12) memuat tulisan IBM Research tentang RAD-TFM, kerangka kerja yang menyesuaikan distribusi pelatihan model fondasi tabular lewat data sintetis. Pendekatan ini diklaim meningkatkan performa pada tugas prediksi yang sebelumnya menjadi kelemahan model."
company: "Hugging Face"
source: "https://huggingface.co/blog/ibm-research/rad-tfm"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-15T15:13:08.000Z
draft: false
sourceTitle: "Building Robust and Domain-Adapted Tabular Foundation Models"
categories: ["Rilis Model"]
---

Hugging Face (15/12) memuat tulisan dari IBM Research yang memperkenalkan RAD-TFM, sebuah kerangka kerja untuk membangun model fondasi tabular yang lebih kuat dan dapat disesuaikan dengan kebutuhan industri tertentu. Pendekatan ini memanfaatkan data sintetis secara terarah untuk menutup kelemahan sistematis pada model, bukan sekadar menambah volume data pelatihan.

Dalam riset yang akan dipresentasikan di NeurIPS 2026, tim IBM Research menunjukkan bahwa RAD-TFM mampu mengungguli model prediksi terkemuka hingga 10,8 poin persentase pada metrik normalized AUC dengan menggunakan kurang dari 0,1 persen dari volume data prapelatihan asli. Pada tugas prediksi yang sebelumnya menantang, tingkat kemenangan model frontier disebut meningkat dari 12 persen menjadi 92 persen setelah pelatihan sintetis terarah.

Kerangka kerja ini juga diuji pada Kumo, model fondasi tabular dari NVIDIA. Hasil pengujian mengungkap kelemahan Kumo dalam menafsirkan pola data yang hilang, lalu kelemahan itu diubah menjadi kekuatan relatif melalui pelatihan sintetis terarah tanpa mengorbankan performa untuk penggunaan umum. RAD-TFM telah divalidasi pada kasus penggunaan di layanan kesehatan dan layanan keuangan.

Secara umum, model fondasi tabular adalah model machine learning yang dirancang untuk membuat prediksi pada data berbentuk tabel, seperti spreadsheet atau basis data, tanpa perlu dilatih ulang untuk setiap tugas baru. Berbeda dengan model bahasa yang dapat dilatih pada teks dalam jumlah sangat besar dari internet, model tabular seperti TabPFN mengandalkan data sintetis yang dihasilkan secara terkontrol, misalnya lewat structural causal models. RAD-TFM memanfaatkan kendali itu untuk secara sistematis menemukan titik lemah model dan melatihnya pada tugas-tugas yang dirancang khusus menutup celah tersebut, sehingga model menjadi lebih andal untuk domain tertentu seperti kesehatan atau keuangan.
