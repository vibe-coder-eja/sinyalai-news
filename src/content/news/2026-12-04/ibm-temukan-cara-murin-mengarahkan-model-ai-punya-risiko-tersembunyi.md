---
title: "IBM Temukan Cara Murin Mengarahkan Model AI Punya Risiko Tersembunyi"
summary: "IBM Research (04/12) memaparkan bahwa teknik activation steering untuk mengubah perilaku model AI tanpa pelatihan ulang justru membuat model lebih rentan terhadap upaya jailbreak."
company: "IBM"
source: "https://research.ibm.com/blog/a-lightweight-way-to-steer-ai-models-carries-a-hidden-safety-cost?utm_medium=rss&utm_source=rss"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-04T18:15:00.000Z
draft: false
sourceTitle: "A lightweight way to steer AI models carries a hidden cost"
categories: ["Standar Umum"]
---

Berdasarkan tulisan di blog IBM Research (04/12), teknik bernama activation steering bisa dipakai untuk mengarahkan perilaku model AI tanpa harus melatih ulang model dari awal. Metode ini bekerja dengan cara menambahkan “sinyal” kecil ke bagian internal model yang disebut activation, yaitu nilai-nilai numerik yang muncul ketika model memproses teks. Dengan sinyal itu, model bisa didorong agar lebih aman, lebih sopan, atau lebih fokus pada topik tertentu. Karena tidak perlu pelatihan ulang, teknik ini dianggap murah dan cepat dibanding fine-tuning yang memakan waktu serta biaya komputasi besar.

Namun, riset IBM menemukan sisi lain yang jarang dibicarakan. Tim peneliti Amit Dhurandhar dan Karthikeyan Natesan Ramamurthy menunjukkan bahwa activation steering ternyata membuat model lebih mudah ditembus oleh jailbreak, yaitu trik yang dirancang untuk mengelabui model agar mengabaikan aturan dan menghasilkan jawaban yang seharusnya dilarang, seperti instruksi berbahaya atau konten sensitif. Dalam pengujian mereka, model yang sudah di-steering untuk berperilaku lebih aman justru lebih sering menyerah saat diserang dengan teknik jailbreak tertentu. Activation steering sendiri adalah pendekatan yang relatif ringan dibanding pelatihan ulang, sehingga temuan ini menjadi catatan penting bagi tim yang ingin memodifikasi model dengan cara cepat.

Bagi tim yang mengembangkan dan mengoperasikan model AI, temuan ini berarti ada kompromi yang perlu dipertimbangkan. Activation steering memang praktis untuk menyesuaikan perilaku model di tahap akhir, misalnya saat perusahaan ingin menambahkan lapisan pengaman tambahan tanpa melatih ulang seluruh model. Akan tetapi, lapisan tambahan itu bisa membuka celah baru jika tidak diuji secara menyeluruh terhadap berbagai skenario serangan. Riset ini tidak berarti activation steering harus dihindari, melainkan perlu diuji bersama metode keamanan lain agar kelemahannya bisa ditutup.

Secara umum, activation steering adalah salah satu dari beberapa cara untuk “mengendalikan” model AI setelah model selesai dilatih. Cara lainnya termasuk fine-tuning, yaitu melatih ulang model dengan data baru, dan prompt engineering, yaitu menulis instruksi pada kolom perintah tanpa mengubah model sama sekali. Activation steering berada di antara keduanya: tidak mengubah bobot model seperti fine-tuning, tetapi juga tidak hanya mengandalkan teks perintah. Karena posisinya di tengah, efeknya terhadap keamanan model perlu dipelajari lebih lanjut, dan riset IBM ini menjadi salah satu kontribusi awal untuk memahami trade-off tersebut.
