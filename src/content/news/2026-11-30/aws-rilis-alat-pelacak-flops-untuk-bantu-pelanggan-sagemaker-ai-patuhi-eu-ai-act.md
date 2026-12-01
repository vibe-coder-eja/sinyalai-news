---
title: "AWS rilis alat pelacak FLOPs untuk bantu pelanggan SageMaker AI patuhi EU AI Act"
summary: "AWS (30/11) memperkenalkan Fine-Tuning FLOPs Meter, toolkit sumber terbuka yang menghitung compute fine-tuning LLM di Amazon SageMaker AI dan membandingkannya dengan ambang batas EU AI Act, sehingga pelanggan bisa tahu apakah mereka berpotensi berstatus sebagai penyedia model GPAI."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-11-30T18:55:54.000Z
draft: false
sourceTitle: "Navigating EU AI Act requirements for LLM fine-tuning on Amazon SageMaker AI"
categories: ["Standar Umum"]
---

Berdasarkan tulisan di blog AWS (30/11), Amazon Web Services memperkenalkan Fine-Tuning FLOPs Meter, toolkit sumber terbuka yang dirancang untuk membantu pelanggan Amazon SageMaker AI mengetahui apakah pekerjaan fine-tuning large language model (LLM) mereka melewati ambang batas yang ditetapkan dalam pedoman European Commission untuk EU AI Act. Dengan satu flag konfigurasi, pengguna bisa mengukur compute pelatihan, mencocokkannya dengan skenario regulasi yang berlaku, dan menghasilkan catatan berformat JSON yang siap untuk audit.

Fine-tuning adalah proses menyesuaikan model bahasa besar yang sudah jadi agar lebih cocok untuk kebutuhan tertentu, misalnya layanan pelanggan berbahasa daerah atau analisis dokumen internal. Aktivitas ini makin umum dilakukan perusahaan, tetapi di bawah EU AI Act, organisasi yang memodifikasi model secara signifikan bisa berubah statusnya dari pengguna menjadi penyedia model AI tujuan umum (GPAI). Perubahan status ini membawa kewajiban hukum tersendiri, mulai dari dokumentasi hingga pelaporan kepatuhan.

Untuk menentukan kapan sebuah modifikasi dianggap signifikan, pedoman European Commission yang diterbitkan pada Juli 2025 menggunakan metrik floating-point operations (FLOPs), yaitu satuan ukuran daya komputasi yang dipakai saat melatih atau menyesuaikan model. Aturan yang dikenal sebagai one-third rule ini menyatakan bahwa jika compute yang dipakai untuk fine-tuning melebihi sepertiga dari compute yang dipakai untuk melatih model aslinya, organisasi kemungkinan dianggap sebagai penyedia model baru. Pedoman ini tidak mengikat secara hukum, tetapi Commission menyatakan akan menjadikannya dasar penegakan.

Fine-Tuning FLOPs Meter bekerja dengan membaca variabel lingkungan PRETRAIN_FLOPS. Jika pengguna mengetahui nilai compute pretraining model dasarnya, alat ini otomatis memakai ambang relatif sebesar 30 persen dari nilai tersebut. Jika tidak diketahui, alat ini menggunakan ambang default 3,3×10²² FLOPs. Untuk model berisiko sistemik dengan compute pretraining di atas 10²⁵ FLOPs, ambang batasnya naik menjadi 3,3×10²⁴ FLOPs. Hasil pengukuran disimpan dalam file JSON yang bisa dilampirkan pada dokumentasi kepatuhan.

AWS juga mengingatkan bahwa rumus FLOPs berbeda antara full fine-tuning dan metode hemat parameter seperti LoRA, sehingga perhitungan manual rentan keliru. Pelanggaran terhadap EU AI Act bisa dikenai denda hingga 35 juta euro atau 7 persen dari omzet global tahunan untuk praktik terlarang, sementara penyedia model GPAI bisa dikenai denda hingga 15 juta euro atau 3 persen omzet mulai 2 Agustus 2026.

Secara umum, FLOPs adalah cara kasar untuk mengukur seberapa berat pekerjaan komputasi yang dilakukan sebuah model saat belajar. Satuan ini sering dipakai regulator dan peneliti untuk membandingkan skala antar-model tanpa harus membuka detail arsitekturnya. Toolkit dari AWS ini pada dasarnya menyisipkan penghitung otomatis ke dalam pipeline SageMaker AI yang sudah ada, sehingga tim ML tidak perlu menulis ulang alur kerja mereka hanya untuk menjawab satu pertanyaan regulasi: apakah pekerjaan fine-tuning ini membuat kami ikut bertanggung jawab sebagai penyedia model?
