# Keputusan desain

Sumber arah: `figma.design.md` yang diberikan pengguna, diterapkan pada isi `alur_kerja.ows`.

Design Read: halaman penjelasan workflow untuk pembaca Tugas Besar Big Data, dalam bahasa visual Figma hitam putih dengan blok pastel, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Alasan tiap keputusan utama (R-31)

- Warna blok per tahap: satu warna pastel untuk satu tahap analisis, jadi warna membawa pengelompokan P1 sampai P4, bukan dekorasi.
- Tipografi: figmaSans tidak tersedia sebagai berkas lokal, jadi Inter dipakai sebagai pengganti resmi yang disebut figma.design.md, dengan tumpukan mono sistem untuk figmaMono.
- Layout: peta alur ditempatkan tepat sesudah hero pendek karena isi utama halaman adalah workflow, bukan ringkasan hasil.
- Posisi widget di peta disusun ulang menurut kolom kedalaman hubungan antarwidget, karena posisi kanvas Orange asli saling menumpuk pada ukuran widget yang dapat dibaca dan disentuh.
- Spacing: token 96px dan 48px dari figma.design.md dipakai di desktop, lalu dikecilkan di mobile supaya halaman tidak berjalan melewati ruang kosong.
- Kartu hanya dipakai untuk panel detail dan panel spesifikasi, karena dua tempat itu memang menampung data yang perlu dibaca sendiri dari teks di sekitarnya.
- Tanpa ikon: nama widget, nomor, dan label tahap sudah membawa arti, dan tidak ada set ikon yang relevan langsung dengan nama widget Orange.
- Tombol pill hanya untuk kontrol yang dapat ditekan, sedangkan blok memakai 24px dan widget peta serta input memakai 8px, supaya bentuk tetap membedakan jenis komponen.
- Blok navy dipakai sekali di penutup karena figma.design.md memakai navy sebagai satu-satunya blok invers, dan penutup adalah tempat pembaca kembali ke berkas sumber.
- Magenta dipakai sekali pada tombol unduh di blok navy, mengikuti jatah satu pill magenta per halaman di figma.design.md.

## Tabrakan aturan dan keputusan pemilik (R-37)

- Blok pastel bertabrakan dengan R-01 dan R-29 bila dibaca sebagai palet default. Blok dipertahankan karena figma.design.md secara eksplisit menetapkannya sebagai sistem dan pengguna meminta desain itu dipakai. Setiap blok dipasangkan dengan satu tahap workflow.
- Label mono uppercase bertabrakan dengan R-06 bila dibaca sebagai dekorasi terminal. Label dipertahankan sebagai teks biasa, bukan badge pil, karena label itu membawa informasi sumber dan tahap yang tidak diulang judul di bawahnya.
- Teks putih di atas magenta pada token tombol promo figma.design.md hanya mencapai 3.34:1 untuk teks normal, di bawah R-25. Tombol magenta di halaman ini memakai teks hitam dengan rasio 6.29:1.
- Strip hitam animasi pada figma.design.md tidak dipakai bergerak. Strip dibuat statis karena dial yang dinyatakan adalah MOTION 1, yaitu hanya keadaan hover dan aktif.

## Sumber angka

- 40 widget dan 40 hubungan dihitung dari elemen node dan link di alur_kerja.ows.
- 95.066 aplikasi berasal dari deskripsi scheme di berkas yang sama dan cocok dengan 95.067 baris pada steam_data_2021_2026.csv termasuk baris header.
- Nama, rumus, kondisi Select Rows, dan variabel plot dibaca dari pengaturan widget yang tersimpan di berkas .ows. Nilai hasil plot tidak tersimpan di berkas, jadi halaman ini tidak menampilkan angka hasil per tahun atau per genre.
