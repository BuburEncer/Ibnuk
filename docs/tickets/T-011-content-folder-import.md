# T-011: Add content folder import script
- Tipe: feature
- Status: done
- Prioritas: P2
- Bergantung pada: -
- Sumber: PRD, bagian "Perubahan: halaman admin diganti script import"
- Branch: t-011-content-folder-import
- Plan: docs/superpowers/plans/2026-12-01-t-011-content-folder-import.md
## Deskripsi
Pemilik ingin mengisi proyek dari file di repo, bukan lewat `/admin`. Buat `npm run import` yang membaca `content/projects/<folder>/` (satu file data plus file media) dan menyamakan isi tabel `projects` dan `project_images` dengan folder itu. Tanpa flag, script hanya mencetak rencana. Dengan `--apply`, script menulis.
## Kriteria penerimaan
- [x] Format folder terdokumentasi di `docs/design.md`: nama file data, field (judul, deskripsi, teknologi, link, link2, kategori), gambar utama, video, dan daftar galeri berurutan dengan keterangan.
- [x] `npm run import` mencetak proyek yang akan ditambah, diubah dan dihapus, tanpa menulis ke DB.
- [x] `npm run import -- --apply` menulis perubahan itu dalam satu transaksi. Bila ada yang gagal, DB tidak berubah sama sekali.
- [x] Menjalankan `--apply` dua kali berturut-turut tidak mengubah apa pun pada run kedua.
- [x] Validasinya sama dengan `/admin` sekarang: judul wajib, kategori `ai`/`software`, link hanya GitHub/Kaggle dengan http/https, tipe gambar PNG/JPEG/WebP/GIF dan video MP4/WebM dicek dari isi file, batas ukuran, keterangan galeri wajib dan maks 500 karakter.
- [x] Data tidak valid membuat import gagal sebelum menulis, dengan pesan yang menyebut folder dan field yang salah.
- [x] Urutan galeri di `/projects/[id]` mengikuti urutan di file data.
- [x] Tabel `projects` punya kolom `slug` unik lewat migrasi, dan update lewat import mempertahankan `id` proyek.
## Di luar cakupan
Memindahkan isi DB lokal ke `content/projects` (T-012). Menghapus `/admin` dan `scripts/seed.mjs` (T-013).
## Catatan teknis
Pakai ulang validasi yang sudah ada (`lib/validate.ts`, `platformKey` di `lib/platform.ts`), jangan menyalin aturan. Karena itu script lebih mudah ditulis dalam TypeScript dan dijalankan dengan `tsx`; tambahkan `tsx` sebagai devDependency langsung bila dipakai. Kunci pencocokan proyek adalah nama folder, disimpan di kolom baru `slug` (unik, lewat migrasi Drizzle). Baris lama tanpa `slug` diisi di T-012. Galeri paling sederhana diganti utuh per proyek tiap kali isinya berubah. Bila `id` proyek berubah, URL `/projects/[id]` ikut berubah, jadi update harus mempertahankan `id` yang ada. Batas import: gambar 2 MB, video 20 MB. `MAX_VIDEO_BYTES` (4 MB) masih dipakai `/admin` sampai T-013, jadi import memakai batas sendiri dan T-013 merapikannya.
## Riwayat
- add unique slug column to projects
- share project source rule in lib/platform
- read and validate project folders from content
- plan import changes between content and database
- add npm run import to sync content folders into the database
- harden content import after review
