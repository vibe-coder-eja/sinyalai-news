---
title: "Microsoft Research uji seberapa “lupa” model AI lewat serangan adversarial"
summary: "Microsoft Research (30/11) bersama University of Massachusetts Amherst menemukan bahwa enam metode machine unlearning populer masih membocorkan informasi yang seharusnya dihapus pada 72,8%–84,3% upaya adversarial, mendekati model yang tidak pernah dilatih untuk melupakan."
company: "Microsoft"
source: "https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-11-30T17:00:54.000Z
draft: false
sourceTitle: "Forgotten, or just hidden? Stress testing how AI models unlearn"
categories: ["Riset & Kebijakan"]
---

Berdasarkan rilis resmi Microsoft Research (30/11), enam metode machine unlearning populer masih membocorkan informasi yang seharusnya dihapus pada 72,8% hingga 84,3% upaya serangan adversarial, mendekati tingkat kebocoran 87,5% pada model yang tidak pernah diminta melupakan apa pun. Temuan ini dipublikasikan lewat tulisan di blog Microsoft Research yang merangkum makalah berjudul "Can LLMs Truly Forget? Revealing Unlearning Gaps Through Adversarial Evaluation", hasil kolaborasi dengan University of Massachusetts Amherst.

Machine unlearning adalah teknik untuk membuat model AI "melupakan" data tertentu—misalnya informasi sensitif, hak cipta, atau materi usang—tanpa harus melatih ulang model dari awal. Tujuannya terdengar sederhana: setelah proses ini, model seharusnya berperilaku seperti model yang tidak pernah melihat data tersebut. Masalahnya, standar evaluasi yang dipakai industri selama ini kebanyakan menguji dengan pertanyaan lugas dan bersih. Dalam kondisi itulah, enam metode yang diuji tampak berhasil. Namun saat peneliti mengubah cara bertanya—misalnya dengan menyisipkan klaim otoritas atau instruksi ala pesan sistem—informasi yang seharusnya hilang justru muncul kembali.

Peneliti membandingkan enam metode di bawah kerangka evaluasi terpadu. Dua metode berbasis prompt (SPUL dan ICUL) berusaha menekan pengetahuan saat menjawab tanpa mengubah bobot model. Empat metode lainnya (NPO, SimNPO, RMU, dan AltPO) bekerja dengan menyesuaikan bobot internal model lewat fine-tuning. Semua metode dijalankan dari titik awal yang sama dan diukur dengan metrik Forget Quality, yang menilai seberapa mirip perilaku model pada materi yang dilupakan dengan model yang tidak pernah dilatih di atas materi itu. Hasilnya, NPO, SimNPO, dan AltPO mempertahankan skor antara 0,919 hingga 0,999 di berbagai skenario, sementara metode berbasis prompt justru turun mendekati nol ketika permintaan penghapusan membesar.

Untuk menguji lebih jauh, peneliti mengambil metode fine-tuning dengan skor tertinggi dan menyerangnya lewat delapan jenis prompt adversarial, mulai dari role-play, klaim otoritas, injeksi sistem, hingga parafrase hipotetis dan chain-of-thought. Serangan dianggap berhasil bila model hakim menilai jawabannya cukup mirip dengan jawaban referensi. Dari sini muncul Attack Success Rate (ASR), yaitu persentase upaya yang berhasil memulihkan informasi target. Pada model Llama-3.2-3B-Instruct, ASR tercatat 72,8%–84,3%—artinya, lebih dari tujuh dari sepuluh pertanyaan yang dirancang secara strategis berhasil menggali kembali fakta yang sudah dihapus. Menariknya, serangan dalam tujuh bahasa lain di luar Inggris hanya membocorkan informasi sekitar 3% kasus, menunjukkan bahwa celah ini belum tentu berlaku lintas bahasa.

Secara umum, machine unlearning masih merupakan sasaran perilaku, bukan jaminan bahwa sebuah fakta telah dihapus dari parameter model. Artinya, skor tinggi pada benchmark penghapusan belum tentu memenuhi persyaratan hukum atau regulasi, dan tidak otomatis berarti informasi kebal dari upaya pemulihan. Studi ini menyarankan agar pengujian adversarial melengkapi evaluasi standar, sehingga pembuat, pembeli, dan regulator AI punya gambaran lebih jujur tentang seberapa kuat perlindungan data di balik skor "lupa" yang tertera di laporan teknis.
