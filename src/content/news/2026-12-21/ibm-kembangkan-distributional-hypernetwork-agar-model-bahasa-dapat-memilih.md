---
title: "IBM Kembangkan Distributional Hypernetwork agar Model Bahasa Dapat Memilih Jawaban lewat Pemungutan Suara"
summary: "IBM dan University of Minnesota mengembangkan distributional hypernetwork yang membuat beberapa versi sementara model bahasa untuk menjawab satu pertanyaan. Jawaban yang paling sering muncul dipilih tanpa melatih ulang model setiap kali."
company: "IBM"
source: "https://research.ibm.com/blog/how-a-new-hypernetwork-enables-llms-to-get-answers-by-voting?utm_medium=rss&utm_source=rss"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-21T13:00:00.000Z
draft: false
sourceTitle: "How a new hypernetwork enables LLMs to get answers by voting"
categories: ["Standar Umum"]
---

Berdasarkan rilis resmi IBM (21/12), peneliti IBM dan University of Minnesota mengembangkan distributional hypernetwork, teknologi yang membuat beberapa versi sementara model bahasa besar untuk menjawab satu pertanyaan. Setiap versi menghasilkan jawaban, lalu jawaban yang paling banyak muncul dipilih. Menurut penelitian mereka, pendekatan ini hasilnya sebanding dengan meminta satu model menjawab berkali-kali, dan pada sejumlah pengujian memberikan hasil lebih baik. Naskah penelitian tersebut telah diterima di konferensi ICLR 2027.

Bagi pengguna, cara kerjanya bisa dibayangkan seperti meminta beberapa rekan menelaah pertanyaan yang sama dengan sudut pandang berbeda, lalu memilih jawaban yang paling banyak disepakati. Bedanya, yang dibuat di sini adalah salinan sementara model dengan pengaturan bobot berbeda. Hypernetwork, yakni jaringan saraf yang dapat mengubah bobot jaringan saraf lain, membuat versi-versi itu berdasarkan pertanyaan yang masuk. Setelah jawaban dihasilkan, model kembali ke keadaan normal.

Menurut tim peneliti, hal baru dalam pendekatan ini adalah hypernetwork dapat menghasilkan beragam perubahan bobot untuk tiap pertanyaan, bukan hanya satu perubahan tetap. Sistem tersebut menggunakan LoRA, metode penyesuaian ringan yang menambahkan perubahan kecil pada bobot model tanpa mengganti seluruh bobotnya. Hypernetwork dilatih lebih dahulu, sehingga tidak perlu melatih ulang model setiap kali bobot perlu disesuaikan. Tim juga melaporkan bahwa sistem dapat mengambil petunjuk dari pertanyaan itu sendiri, tanpa memerlukan uraian tugas terpisah.

Mengubah bobot model yang sudah dilatih biasanya memerlukan optimasi berulang dengan data yang cukup. Proses itu dapat menghapus sebagian pengetahuan lama model, masalah yang dikenal sebagai catastrophic forgetting atau lupa katastrofik. Dengan membuat perubahan sementara, metode IBM ini ditujukan untuk menghindari perubahan permanen pada model. Para peneliti menyebut pemungutan suara sebagai salah satu penerapan; distribusi beragam bobot juga berpotensi berguna untuk tugas yang membutuhkan beberapa pendekatan penalaran, termasuk pemecahan masalah oleh beberapa agen AI.
