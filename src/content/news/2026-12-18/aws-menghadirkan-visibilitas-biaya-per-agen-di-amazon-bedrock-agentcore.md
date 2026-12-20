---
title: "AWS menghadirkan visibilitas biaya per agen di Amazon Bedrock AgentCore"
summary: "AWS memperkenalkan fitur pratinjau di AgentCore Observability untuk memperkirakan biaya agen AI per agen, sesi, dan langkah eksekusi. Tim juga dapat memantau biaya lewat alarm CloudWatch dan membandingkannya dengan keberhasilan tugas."
company: "AWS"
source: "https://aws.amazon.com/blogs/machine-learning/understanding-ai-agent-costs-agent-level-cost-visibility-with-amazon-bedrock-agentcore/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-18T18:17:12.000Z
draft: false
sourceTitle: "Understanding AI agent costs: Agent-level cost visibility with Amazon Bedrock AgentCore"
categories: ["Fitur & Skills"]
---

AWS memperkenalkan fitur visibilitas biaya agen di Amazon Bedrock AgentCore Observability dalam pratinjau pada re:Invent 2026. Fitur ini memperkirakan biaya pada tingkat agen, sesi, jejak eksekusi, hingga langkah-langkah di dalamnya, agar organisasi dapat mengetahui bagian mana dari pekerjaan agen AI yang menyerap biaya. Dalam tulisan resminya, AWS (18/12) menjelaskan bahwa biaya agen sulit diprediksi karena agen memilih model, alat, dan jumlah langkah saat bekerja.

Bagi tim yang mengelola banyak agen, rincian ini dapat membantu menemukan sesi yang biayanya tinggi atau langkah yang berulang. Dasbor AgentCore Observability merangkum total biaya token, total biaya, dan rata-rata biaya per sesi, serta mengurutkan agen berdasarkan biaya. Biaya yang diperkirakan mencakup inferensi model, komputasi runtime, Gateway, Memory, browser, Code Interpreter, dan evaluasi daring.

AWS juga menjelaskan cara mengatur alarm biaya di Amazon CloudWatch dan menghubungkan biaya sesi dengan keberhasilan tugas menggunakan evaluator khusus. Dengan begitu, tim dapat menilai biaya untuk menyelesaikan pekerjaan, bukan hanya biaya menjalankan agen. Fitur ini membutuhkan pengaktifan CloudWatch Transaction Search dan pelacakan untuk runtime serta sumber daya AgentCore yang digunakan agen.

Angka yang ditampilkan merupakan estimasi berdasarkan harga publik AWS, tidak memperhitungkan harga khusus atau diskon, dan ditujukan untuk pemantauan operasional serta optimasi, bukan pencocokan tagihan. Secara umum, jejak eksekusi merekam rangkaian aktivitas dalam satu tugas, sementara rentang eksekusi menunjukkan satu operasi di dalam rangkaian tersebut.
