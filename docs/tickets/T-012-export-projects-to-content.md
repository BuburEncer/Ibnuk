# T-012: Move current projects into content folder
- Tipe: chore
- Status: todo
- Prioritas: P2
- Bergantung pada: T-011
- Sumber: PRD, bagian "Perubahan: halaman admin diganti script import"
- Branch: t-012-export-projects-to-content
- Plan: -
## Deskripsi
Semua proyek, gambar dan galeri sekarang hanya ada di DB lokal, dan sebagian deskripsinya lebih lengkap dari `scripts/seed.mjs`. Pindahkan isinya ke `content/projects` dengan format dari T-011, supaya folder itu jadi sumber data dan DB production bisa diisi dengan `npm run import -- --apply`.
## Kriteria penerimaan
- [ ] Setiap proyek di DB lokal punya folder di `content/projects` dengan data, gambar utama, video dan galeri (urutan dan keterangan sama).
- [ ] Media disimpan sebagai file biner biasa (`.png`, `.mp4`, dan seterusnya), bukan string base64.
- [ ] `npm run import` ke DB lokal yang sama melaporkan tidak ada perubahan.
- [ ] Import ke DB kosong lalu membuka `/projects` dan setiap `/projects/[id]` menampilkan isi yang sama dengan DB lokal sekarang, termasuk jumlah gambar galeri.
## Di luar cakupan
Mengubah isi atau teks proyek. Mengisi DB production (dilakukan pemilik saat deploy).
## Catatan teknis
Cukup script sekali pakai di scratchpad atau satu perintah yang dicatat di Riwayat. Tidak perlu masuk ke repo. Cek total ukuran media sebelum commit. Kalau besar, putuskan apakah tetap di git biasa atau perlu Git LFS.
## Riwayat
