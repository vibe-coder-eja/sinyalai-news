---
title: "Anthropic Bangun Pustaka Matematika Formal untuk Topologi Kuantum"
summary: "Bersama matematikawan David Jordan, Anthropic menyusun pustaka Lean untuk topologi kuantum yang memuat ratusan teorema, dugaan, dan definisi. Proyek ini juga membuat alat untuk membangun serta mengaudit matematika formal."
company: "Anthropic"
source: "https://www.anthropic.com/research/tools-for-a-golden-library"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-23T00:00:00.000Z
draft: false
sourceTitle: "Tools for building a golden library for all of mathematics"
categories: ["Standar Umum"]
---

Anthropic (23/12) menerbitkan tulisan matematikawan David Jordan tentang upaya membangun pustaka matematika formal untuk topologi kuantum, bidang yang mempelajari hubungan antara topologi dan teori kuantum. Bekerja sama dengan para insinyur Anthropic, Jordan menyusun kumpulan definisi, teorema, dan bukti dalam Lean, bahasa pemrograman yang dapat dipakai komputer untuk memeriksa langkah-langkah pembuktian. Proyek ini juga menghasilkan perangkat untuk membangun, menguji, dan mengaudit matematika formal.

Tantangannya tidak hanya membuat komputer memeriksa bukti, tetapi memastikan istilah dan definisi yang menjadi dasar teorema sudah tepat. Jordan mencontohkan hipotesis kobordisme, hasil penting dalam bidangnya: untuk menyatakannya saja diperlukan 15.661 baris kode Lean dan 83 modul. Sebagai pembanding, teorema terakhir Fermat dan hipotesis Riemann dapat ditulis dengan definisi yang sudah tersedia di pustaka komunitas Mathlib. Menurut Jordan, tanpa definisi yang benar, pembuktian formal bisa saja sah secara teknis tetapi tidak menyatakan hal yang dimaksud.

Pustaka yang dibangun bersama Anthropic itu mencakup 421 hasil utama: 385 teorema penting dan pernyataan 36 dugaan yang menjadi perhatian luas. Hasil-hasil tersebut ditopang 1.819 teorema terbukti dan 58 dugaan terkait, serta 24.957 definisi. Jordan menyebut keseluruhan proyek mencakup 356.248 berkas Lean dan sekitar 77 juta baris kode. Claude Opus 5.5, Claude Opus 5.6, dan Claude Fable 5.2 digunakan untuk menulis kode Lean dan bekerja bersama dalam beberapa tahap.

Jordan berharap pustaka bersama ini dapat digunakan dan dikembangkan oleh komunitas matematika, sekaligus menyediakan catatan audit untuk membantu membangun kepercayaan pada hasilnya. Secara umum, formalisasi berarti mengubah uraian matematika dalam bahasa sehari-hari menjadi bentuk yang mengikuti aturan logika ketat dan bisa diperiksa mesin. Ibarat memeriksa resep langkah demi langkah, Lean dapat menemukan langkah yang kurang atau tidak sesuai aturan, tetapi ketepatan definisi dan makna matematika tetap perlu dirancang serta ditinjau oleh manusia.
