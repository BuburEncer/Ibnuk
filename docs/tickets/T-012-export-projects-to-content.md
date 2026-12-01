# T-012: Move current projects into content folder
- Tipe: chore
- Status: done
- Prioritas: P2
- Bergantung pada: T-011
- Sumber: PRD, bagian "Perubahan: halaman admin diganti script import"
- Branch: t-012-export-projects-to-content
- Plan: -
## Deskripsi
Semua proyek, gambar dan galeri sekarang hanya ada di DB lokal, dan sebagian deskripsinya lebih lengkap dari `scripts/seed.mjs`. Pindahkan isinya ke `content/projects` dengan format dari T-011, supaya folder itu jadi sumber data dan DB production bisa diisi dengan `npm run import -- --apply`.
## Kriteria penerimaan
- [x] Setiap proyek di DB lokal punya folder di `content/projects` dengan data, gambar utama, video dan galeri (urutan dan keterangan sama).
- [x] Media disimpan sebagai file biner biasa (`.png`, `.mp4`, dan seterusnya), bukan string base64.
- [x] `npm run import` ke DB lokal yang sama melaporkan tidak ada perubahan.
- [x] Import ke DB kosong lalu membuka `/projects` dan setiap `/projects/[id]` menampilkan isi yang sama dengan DB lokal sekarang, termasuk jumlah gambar galeri.
## Di luar cakupan
Mengubah isi atau teks proyek. Mengisi DB production (dilakukan pemilik saat deploy).
## Catatan teknis
Cukup script sekali pakai di scratchpad atau satu perintah yang dicatat di Riwayat. Tidak perlu masuk ke repo. Cek total ukuran media sebelum commit. Kalau besar, putuskan apakah tetap di git biasa atau perlu Git LFS.
## Riwayat
- move existing projects into content folder

Export dijalankan dengan script sekali pakai di scratchpad (tidak masuk repo). Script yang sama mengisi `slug` di 6 baris DB lokal, jadi `npm run import` ke DB lokal melaporkan 6 unchanged. Cek DB kosong: database sementara `ibnuk_t012` di-migrate dan di-import, isinya identik dengan DB lokal (urutan, semua field, hash media dan galeri), dan teks `/projects` serta ke-6 halaman detail sama persis. Database sementara sudah dihapus. Total media 4,8 MB, cukup di git biasa tanpa LFS. Proyek #18 (`4231`) ikut dipindah apa adanya atas keputusan pemilik.
