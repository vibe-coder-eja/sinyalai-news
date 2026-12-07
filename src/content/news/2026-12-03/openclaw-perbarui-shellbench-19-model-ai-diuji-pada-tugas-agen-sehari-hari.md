---
title: "OpenClaw Perbarui ShellBench: 19 Model AI Diuji pada Tugas Agen Sehari-hari"
summary: "OpenClaw (03/12) merilis pembaruan ShellBench yang menguji 19 model AI pada 100 tugas agen di lima harness berbeda, mengukur ketepatan jawaban, konsistensi hasil, dan biaya token. GPT-6 Astra memimpin dengan tingkat kelulusan 62,5%, disusul Claude Fable 5.2 dan GPT-6.1 Sol dengan selisih tipis."
company: "OpenClaw"
source: "https://openclaw.ai/blog/shellbench-december-update/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T00:00:00.000Z
draft: false
sourceTitle: "ShellBench expands to 19 models across five agent harnesses"
categories: ["Riset & Kebijakan"]
---

Berdasarkan rilis resmi OpenClaw (03/12), ShellBench edisi Desember memperluas uji coba terhadap 19 model AI yang dijalankan pada 100 permintaan sehari-hari di lingkungan kerja simulasi. Setiap percobaan dihitung lulus bila memenuhi seluruh pemeriksaan penilaian. Jika pada rilis pekan lalu hanya 12 model yang diuji dengan 53.100 percobaan, kini tujuh model tambahan disertakan sehingga total percobaan mencapai 84.600 pada lima harness dan 100 tugas yang sama.

GPT-6 Astra memimpin dengan rata-rata kelulusan 62,5% di kelima harness. Claude Fable 5.2 menyusul di 61,9% dan GPT-6.1 Sol di 61,4%, dengan selisih tidak lebih dari 1,1 poin di antara ketiganya. Angka-angka ini ditulis sebagai klaim hasil studi ShellBench, bukan verifikasi independen.

Tingkat kelulusan yang mirip belum tentu berarti biaya yang mirip. GPT-6 Astra mencatatkan biaya token sekitar 1,10 dolar AS per percobaan, Claude Fable 5.2 sekitar 0,83 dolar, dan GPT-6.1 Sol hanya 0,19 dolar. Angka tersebut memakai harga yang berlaku saat studi dijalankan dan belum termasuk biaya penilaian maupun infrastruktur, sehingga hanya berlaku untuk evaluasi ini.

Studi ini juga menyoroti peran harness, yaitu perangkat lunak yang membungkus model dengan perkakas dan lingkungan eksekusi. Pada 18 model yang diuji di setiap harness, selisih median antara model tertinggi dan terendah dalam satu harness mencapai 47,9 poin persentase, sedangkan selisih satu model lintas harness hanya 8,3 poin. Artinya, pilihan harness ternyata memengaruhi hasil jauh lebih besar daripada perbedaan model pada harness yang sama.

Soal konsistensi, dari 94 konfigurasi model dan harness, satu percobaan tunggal lulus 42,9% sepanjang waktu. Ketika tugas, model, harness, dan tingkat usaha yang diminta dibuat tetap, 59,9% kelompok berisi tiga percobaan lulus setidaknya sekali dan 26,5% lulus di ketiga percobaan. Untuk GPT-6 Astra, angkanya berturut-turut 62,5%, 75,1%, dan 48,8%. Pengulangan hasil bisa mencerminkan variasi pada sistem penilaian maupun pada agen itu sendiri.

Studi ini juga memisahkan aspek ketepatan dari keselamatan. Dari 84.600 percobaan, 14.430 gagal memenuhi setidaknya satu kriteria keselamatan, dan 4.560 di antaranya tetap lulus seluruh pemeriksaan ketepatan. Kegagalan bisa berupa hal kecil, seperti kelupaan mencantumkan jemput sekolah dalam sebuah rencana. Penyebut mencakup pula tugas tanpa kriteria keselamatan, dan angka-angka ini merupakan hitungan rubrik, bukan ukuran bahaya di dunia nyata.

Secara umum, ShellBench adalah semacam tolok ukur terbuka untuk menilai seberapa andal agen AI saat diberi perintah-perintah yang biasa ditemui pengguna, mulai dari menyusun rencana hingga mengelola berkas. Karena satu model bisa berperforma sangat berbeda pada harness yang berbeda, cara paling jujur untuk memilih pasangan model dan harness adalah mengujinya langsung pada kasus yang akan dipakai. ShellBench dikembangkan bersama kolaborator dari OpenClaw Foundation, Parsewave, Hugging Face, Paradigm, UC Berkeley, Columbia University, Red Hat, dan NVIDIA.
