# T-014: Add styled not found page
- Tipe: feature
- Status: done
- Prioritas: P3
- Bergantung pada: -
- Sumber: permintaan pemilik 2026-12-01
- Branch: t-014-styled-not-found
- Plan: -
## Deskripsi
URL yang tidak ada dan `/projects/[id]` yang tidak ditemukan masih menampilkan halaman 404 bawaan Next. Ganti dengan halaman 404 yang memakai gaya situs: font Cormorant Garamond, tata letak `.subpage`, dan tautan kembali ke situs.
## Kriteria penerimaan
- [x] `app/not-found.tsx` memakai `.subpage`, `.title`, `.subtitle` dan `.empty` yang sudah ada, dengan judul tab "Page not found".
- [x] Halaman berisi tautan kembali ke `/`. Tautan di dalam teks abu-abu dibuat tebal seperti tautan di kartu beranda, supaya terlihat sebagai tautan tanpa hover.
- [x] URL acak dan `/projects/999999` mengembalikan status 404 dengan halaman ini.
- [x] Tampilan dicek di desktop dan lebar HP 390 px.
## Di luar cakupan
Judul tab `/projects/999999` tetap "Projects", karena `generateMetadata` di halaman detail memakai judul itu bila proyek tidak ada atau DB gagal.
## Catatan teknis
Tanpa CSS baru selain satu aturan `.subpage .empty a`.
## Riwayat
- add styled not found page
- link only back home from the not found page
