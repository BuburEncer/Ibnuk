# PRD — Portofolio "Ibnu Qayyim"

## Tujuan

Web portofolio pribadi untuk Ibnu Qayyim. Menampilkan kartu nama singkat (hero) dan daftar proyek terkurasi. Proyek ditulis pemilik sebagai file di repo, lalu dimasukkan ke DB dengan script import.

Sumber inspirasi: `https://fauzanrahman.com/` (kartu bisnis minimal). Referensi visual: gambar `1*Ztc2Bv7nGECyHOnKT6sHew.png`.

## Non-goals

- Bukan platform multi-user. Hanya pemilik yang mengisi proyek, lewat script di komputernya sendiri.
- Tidak ada halaman admin atau login di situs.
- Tidak ada blog, analytics, komentar, atau CMS penuh.
- Tidak ada fetch otomatis dari GitHub API. Daftar proyek dikurasi manual.
- Bukan toko / landing marketing kompleks.

## Users

- **Pengunjung** — melihat hero dan daftar proyek. Tidak login.
- **Pemilik (Ibnu)**: menulis data proyek di folder `content/projects` dan menjalankan script import. Tidak login di situs.

## User stories

- Sebagai pengunjung, saya melihat nama, tagline, lokasi, email, dan tautan tiap saat.
- Sebagai pengunjung, saya klik "Projects" untuk melihat daftar proyek.
- Sebagai pengunjung, saya bisa membuka profil GitHub `github.com/BuburEncer`.
- Sebagai pemilik, saya menambah atau mengubah proyek dengan mengedit file di `content/projects`, lalu menjalankan script import.
- Sebagai pemilik, saya menghapus proyek dengan menghapus foldernya, lalu menjalankan script import.
- Sebagai pemilik, saya melihat daftar perubahan sebelum script benar-benar menulis ke DB.

## MVP scope vs later

**MVP**
- Halaman `/`: hero (nama, tagline, lokasi, email, tautan GitHub, tautan resume, tombol Projects).
- Halaman `/projects`: proyek pilihan dari DB, dikelompokkan ke AI/ML dan Software.
- Kartu proyek menampilkan judul, penjelasan singkat, stack, sumber, tautan, dan gambar lokal bila tersedia.
- Script `npm run import` yang menyamakan isi DB dengan folder `content/projects` (proyek, gambar utama, video, galeri).
- Tabel `projects` di PostgreSQL via Drizzle.

**Later**
- Deploy dua env (dev/prod) terpisah.

## Acceptance criteria

- [ ] `GET /` menampilkan hero berisi nama "Ibnu Qayyim", lokasi, email, tautan GitHub `github.com/BuburEncer`, dan tautan resume.
- [ ] `/projects` menampilkan proyek yang ada di DB, dikelompokkan menurut kategori, dengan gambar lokal bila tersedia.
- [ ] Situs tidak punya `/admin`, Server Action yang menulis ke DB, atau env `ADMIN_PASSWORD`.
- [ ] Menambah, mengubah atau menghapus folder proyek di `content/projects` lalu menjalankan `npm run import -- --apply` membuat `/projects` menampilkan perubahan itu.
- [ ] struktur schema `projects` via Drizzle dengan migrasi.
- [ ] kegagalan DB menampilkan pesan lalu lintas, bukan error mentah.

## Constraints

- Deploy di Vercel. Database PostgreSQL terhosting (Vercel Postgres / Neon), tanpa Docker.
- Stack: Next.js (React 19, App Router), Drizzle ORM, PostgreSQL.
- Satu-satunya jalan tulis ke DB adalah script import yang dijalankan pemilik dengan `DATABASE_URL` tujuan.

## Open questions

- Lokasi/tagline/email pasti: diisi saat build.

## Fitur: halaman detail proyek dengan galeri

### Masalah

Daftar `/projects` cuma muat satu gambar per proyek. Untuk proyek yang perlu dijelaskan lewat beberapa tangkapan layar (alur aplikasi, hasil model, Grad-CAM), satu gambar tidak cukup, dan pengunjung tidak tahu apa yang sedang dilihat di gambar itu.

### Tujuan

- Tiap proyek punya halaman sendiri di `/projects/[id]`.
- Halaman itu memuat beberapa gambar, masing-masing dengan keterangan.
- Pemilik bisa mengelola gambar galeri tanpa deploy ulang, lewat script import.

### Non-goals

- Mengatur ulang urutan gambar. Urutan mengikuti waktu upload. Untuk mengubahnya, hapus lalu upload lagi.
- Upload banyak file sekaligus.
- Lightbox, zoom, atau slider.
- Penyimpanan file di luar DB (Vercel Blob, S3).

### User stories

- Sebagai pengunjung, saya klik judul proyek di `/projects` lalu masuk ke halaman detailnya.
- Sebagai pengunjung, saya melihat gambar-gambar proyek beserta keterangan di bawah tiap gambar.
- Sebagai pemilik, saya menambah gambar galeri beserta keterangannya di folder proyek.
- Sebagai pemilik, saya mengubah keterangan atau menghapus gambar galeri di folder proyek, lalu menjalankan import.

### Acceptance criteria

- [ ] Judul tiap proyek di `/projects` adalah tautan ke `/projects/[id]`. Isi daftar lainnya tidak berubah.
- [ ] `/projects/[id]` menampilkan judul, teknologi, deskripsi, video, gambar utama, dan tautan proyek.
- [ ] `/projects/[id]` menampilkan gambar galeri urut dari yang paling lama diupload, tiap gambar dengan keterangannya.
- [ ] Gambar galeri dimuat terpisah (lazy), tidak ditanam di HTML halaman.
- [ ] `/projects/[id]` dengan id yang tidak ada mengembalikan 404.
- [ ] Kegagalan DB di halaman detail menampilkan pesan ramah, bukan error mentah.
- [ ] Import menerima gambar galeri PNG, JPEG, WebP dan GIF (maks 2 MB) dengan keterangan wajib.
- [ ] Import menolak gambar dengan tipe salah, terlalu besar, atau tanpa keterangan, dan pesannya menyebut file mana.
- [ ] Mengubah keterangan atau menghapus gambar di folder proyek lalu menjalankan import membuat galeri di `/projects/[id]` ikut berubah.
- [ ] Menghapus proyek ikut menghapus semua gambar galerinya.

## Perubahan: halaman admin diganti script import

### Masalah

Halaman `/admin` adalah satu-satunya bagian situs yang menerima tulisan dari internet. Login hanya memakai satu password tanpa rate limit, dan upload lewat Vercel terbatas 4,5 MB per request. Pemilik juga satu-satunya pengguna admin, dan ia lebih suka mengisi proyek dari komputernya sendiri.

### Tujuan

- Situs publik hanya membaca DB.
- Data proyek tersimpan sebagai file di repo, jadi ikut ter-versioning di git.
- Validasi yang sekarang ada di `/admin` tetap berlaku: judul wajib, kategori `ai` atau `software`, link hanya GitHub/Kaggle dengan http/https, tipe dan ukuran file media.
- Batas video naik lagi ke 20 MB, karena import jalan dari komputer pemilik dan tidak lewat batas request Vercel. Gambar tetap maks 2 MB.
- Proyek dicocokkan lewat nama folder, yang disimpan di kolom baru `slug`. Update mempertahankan `id`, jadi URL `/projects/[id]` tidak berubah.

### Non-goals

- Antarmuka grafis untuk mengisi proyek.
- Import parsial per proyek. Script selalu menyamakan seluruh isi DB dengan seluruh folder.
- Memindahkan media ke object storage.

### Acceptance criteria

- [ ] Tiap proyek adalah satu folder di `content/projects` berisi file data (judul, deskripsi, teknologi, link, kategori, keterangan galeri) dan file medianya.
- [ ] `npm run import` tanpa flag hanya mencetak rencana perubahan (tambah, ubah, hapus) dan tidak menulis ke DB.
- [ ] `npm run import -- --apply` menulis perubahan itu, dan menjalankannya dua kali berturut-turut tidak mengubah apa pun pada run kedua.
- [ ] Data yang tidak valid membuat import gagal sebelum menulis apa pun, dengan pesan yang menyebut folder dan field yang salah.
- [ ] Isi DB lokal yang sekarang sudah dipindahkan ke `content/projects`, dan import ke DB kosong menghasilkan `/projects` yang sama.
- [ ] `/admin`, Server Action tulis, `ADMIN_PASSWORD` dan `scripts/seed.mjs` sudah dihapus, termasuk test-nya.
