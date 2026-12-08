---
title: "AWS Dorong Pendekatan \"Agentic\" untuk Pengembangan Model AI: Mulai dari Sistem, Bukan Model"
summary: "AWS (07/12) membagikan kerangka berpikir baru dalam pengembangan model dasar: bangun sistem di sekitar model yang sudah ada, lalu latih model khusus hanya bila evaluasi menunjukkan ada celah yang tak bisa ditutup di tingkat sistem."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/foundation-first-an-agentic-approach-to-foundation-model-development/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-07T16:12:16.000Z
draft: false
sourceTitle: "Foundation first: an agentic approach to foundation model development"
categories: ["Rilis Model","Fitur & Skills","Riset & Kebijakan"]
---

Amazon Web Services (AWS) (07/12) memperkenalkan cara berpikir baru dalam pengembangan model dasar atau foundation model (FM) yang mereka sebut sebagai pendekatan agentic. Intinya, organisasi disarankan membangun sistem di sekitar model yang sudah tersedia—menggabungkan model dengan data, alat, instruksi, pagar pembatas (guardrails), dan pengawasan manusia—sebelum memutuskan untuk melatih model sendiri. Pelatihan model khusus baru dipertimbangkan ketika sistem tersebut sudah menunjukkan secara spesifik kemampuan apa yang masih kurang.

Pendekatan ini ditulis AWS untuk para pemimpin perusahaan yang sedang memutuskan arah investasi di bidang AI generatif, sekaligus untuk tim teknis yang memberi rekomendasi. AWS berargumen bahwa banyak organisasi tergoda langsung melatih model dengan data milik sendiri, padahal data mentah belum tentu relevan, konsisten, atau selaras dengan tujuan bisnis. Mempersiapkan data yang layak untuk pelatihan dan evaluasi juga membutuhkan usaha besar.

Karena itu, AWS menyarankan agar setiap masalah bisnis ditangani dengan sistem yang dirancang untuk tugas tersebut, bukan dengan harapan satu model tunggal bisa menjadi solusi universal. Sistem seperti ini lebih mudah diuji, diperbaiki, diatur, dan dikembangkan. AWS mencontohkan tugas-tugas yang cocok untuk sistem agentic: pekerjaan yang mengikuti proses berulang namun tetap membutuhkan pertimbangan di setiap langkah, seperti menjawab pertanyaan rutin pelanggan atau memproses klaim.

Sebelum mulai, AWS mendorong tim untuk mendefinisikan dua lapisan metrik. Metrik teknis mengukur perilaku model secara langsung—misalnya akurasi klasifikasi, presisi, dan recall pada sistem yang memilah tiket dukungan ke tim yang tepat. Metrik bisnis mengukur hasil yang benar-benar diharapkan, seperti rata-rata waktu penyelesaian tiket atau persentase kasus yang selesai tanpa eskalasi. Metrik teknis bisa diuji secara luring sebelum sistem dipakai, sementara metrik bisnis biasanya baru terlihat setelah sistem berjalan dengan pengguna sungguhan.

Setelah metrik ditetapkan, langkah berikutnya adalah membangun sistem dasar: versi paling sederhana yang bisa menjalankan tugas tersebut, umumnya berupa model siap pakai yang dihubungkan ke data dan alat melalui Amazon Bedrock—layanan AWS untuk mengakses berbagai model AI dari penyedia berbeda lewat satu API. Dari situ, tim bisa mengukur seberapa dekat kinerja sistem dengan target, lalu memutuskan apakah cukup dengan penyesuaian di tingkat sistem atau perlu masuk ke pelatihan model.

AWS membedakan dua jalur pelatihan yang masuk akal ketika strategi tingkat pertama belum cukup. Supervised Fine-Tuning (SFT) dipakai ketika celahnya menyangkut perilaku tugas—seperti kecepatan, cara menggunakan alat, atau gaya bahasa. Continued Pre-Training (CPT) dipakai ketika yang dibutuhkan adalah pengetahuan domain yang mendalam dan tersedia data dalam jumlah besar. Pada akhirnya, ketiga pendekatan—sistem agentic, SFT, dan CPT—bisa dikombinasikan dengan mengganti model siap pakai di sistem awal menggunakan model yang sudah disesuaikan.

Secara umum, istilah agentic AI merujuk pada sistem AI yang tidak hanya menjawab pertanyaan, tetapi juga mampu mengambil langkah-langkah terstruktur untuk menyelesaikan tugas, misalnya memanggil API, mengambil data dari basis pengetahuan, atau merangkum informasi sebelum memberi jawaban. Pendekatan "foundation first" yang ditawarkan AWS pada dasarnya membalik urutan umum: bukan mulai dari data lalu melatih model, melainkan mulai dari sistem yang sudah berjalan dan membiarkan data pelatihan muncul sebagai kebutuhan yang terbukti, bukan asumsi.
