---
title: "NVIDIA Mokka: Simulasi GPU di CPU untuk Uji Tumpukan Perangkat Lunak AI Factory"
summary: "NVIDIA (03/12) merilis panduan teknis Mokka, proyek sumber terbuka yang menyimulasikan GPU, SuperNIC, dan switch fabric di atas node CPU biasa, sehingga tim platform bisa menguji tumpukan Kubernetes tanpa menunggu perangkat keras tiba."
company: "NVIDIA"
source: "https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/"
author: "Redaktur Sinyal AI News (RSAIN)"
publishedAt: 2026-12-03T17:56:44.000Z
draft: false
sourceTitle: "How to Validate an AI Factory Software Stack Ahead of Hardware Delivery"
categories: ["Produk Baru"]
---

Berdasarkan panduan teknis NVIDIA (03/12), NVIDIA Mokka adalah proyek sumber terbuka yang menyimulasikan infrastruktur GPU NVIDIA di atas node CPU biasa dalam lingkungan Kubernetes. Tujuannya agar tim platform dapat menguji tumpukan perangkat lunak GPU—mulai dari penemuan perangkat, penjadwalan, hingga pemantauan—sebelum perangkat keras fisik dikirim dan dipasang di pusat data.

Selama ini, pertanyaan seperti "apakah GPU Operator terpasang dengan benar untuk versi driver dan profil GPU ini?", "apakah NVLink domain terbaca sesuai topologi?", atau "apakah Xid 79 menandai GPU yang tepat di node yang tepat?" hanya bisa dijawab setelah perangkat keras benar-benar hadir. Mokka memindahkan jawaban itu ke tahap yang lebih awal, sehingga risiko keterlambatan dan biaya uji coba di perangkat keras sungguhan bisa ditekan.

Secara umum, Mokka bekerja dengan cara meniru permukaan antarmuka yang biasa dibaca perangkat lunak GPU: NVML (pustaka untuk memantau dan mengelola GPU), sysfs dan device node di Linux, hingga jejak modul kernel seperti nvidia, nvidia_uvm, dan mlx5_core. Hasilnya, alat-alat yang biasa dipakai—nvidia-smi untuk melihat status GPU, NVIDIA device plugin, DRA driver, DCGM, node feature discovery, Slurm lewat Slinky, NVSentinel, hingga GPU Operator—dapat berjalan tanpa perubahan apa pun di node CPU, seolah-olah mereka sedang berbicara dengan GPU sungguhan. NVIDIA menekankan bahwa Mokka bukan emulator GPU: ia tidak menjalankan kernel CUDA atau memindahkan data, melainkan hanya meniru antarmuka antara GPU dan perangkat lunak di atasnya.

Delapan profil GPU sudah disertakan dalam Helm chart, termasuk GB300, H100, dan B200, sehingga satu node CPU bisa "melaporkan" misalnya empat GPU GB300 NVL72 Blackwell lengkap dengan topologi NVLink dan posisi rak. Alat bernama nvml-mock-ctl bahkan bisa mengubah status GPU di node yang sedang berjalan tanpa perlu redeployment, berguna untuk menguji skenario pemulihan.

Agar simulasi terasa lebih realistis, Mokka dapat dijalankan di atas platform NVIDIA DSX Air. DSX Air menyimulasikan ekosistem AI factory secara logis, termasuk topologi jaringan NVIDIA Spectrum-X, perangkat lunak ekosistem, dan citra server yang dikendalikan lewat Python SDK atau REST API. Ketika Mokka dijalankan di dalam DSX Air, GPU hasil simulasi dipetakan ke NVLink domain dan cliques, sehingga penjadwal dapat melihat jarak penempatan yang realistis antar-node. Tim jaringan yang sudah memakai DSX Air untuk validasi fabric cukup menambahkan Mokka di node server untuk membentuk kluster GPU dari simulasi yang sama.

Beberapa kegunaan yang disoroti panduan ini antara lain: mengulang skenario kegagalan dengan menyuntikkan Xid error, mencari batas skala dengan memperbesar jumlah GPU simulasi, menguji perubahan "Day 2" lewat pipeline CI, serta membandingkan desain rak sebelum perangkat fisik dibeli. Simulasi berbasis file dan API ini juga bisa di-checkpoint sebelum uji destruktif, dibagikan lewat tautan, dan dipakai untuk melatih anggota tim baru tanpa menyentuh produksi.

Istilah AI factory merujuk pada fasilitas yang dirancang khusus untuk menjalankan beban kerja AI dalam skala besar, dengan GPU, jaringan berkecepatan tinggi, dan perangkat lunak orkestrasi yang bekerja sebagai satu sistem terintegrasi. Karena setiap lapisan—driver, plugin, scheduler, monitor—harus saling cocok, menguji semuanya di atas simulasi sebelum perangkat keras datang membantu tim menemukan masalah lebih cepat dan lebih murah. NVIDIA menyediakan demo kluster yang sudah dikonfigurasi serta panduan setup Mokka di DSX Air bagi yang ingin mencoba.
