# T-013: Remove admin page and write actions
- Tipe: refactor
- Status: done
- Prioritas: P2
- Bergantung pada: T-011, T-012
- Sumber: PRD, bagian "Perubahan: halaman admin diganti script import"
- Branch: t-013-remove-admin
- Plan: -
## Deskripsi
Setelah import dari `content/projects` jalan dan isi DB sudah dipindahkan, `/admin` tidak dipakai lagi. Hapus halaman admin dan semua jalur tulis dari situs, supaya situs publik hanya membaca DB.
## Kriteria penerimaan
- [x] `app/admin/` (termasuk `error.tsx`), `app/actions/projects.ts` dan `lib/auth.ts` dihapus beserta test-nya.
- [x] `/admin` mengembalikan 404.
- [x] `ADMIN_PASSWORD` hilang dari `.env.example`, README dan docs. `bodySizeLimit` di `next.config.ts` dihapus karena tidak ada Server Action lagi.
- [x] `scripts/seed.mjs`, `tests/seed.test.ts` dan script `seed` di `package.json` dihapus, karena digantikan `npm run import`.
- [x] `docs/design.md` dan `CLAUDE.md` proyek tidak lagi menyebut admin, password atau Server Action. Cara mengisi proyek menunjuk ke `npm run import`.
- [x] Kode yang hanya dipakai admin ikut dihapus. Kode yang masih dipakai import (misalnya `lib/validate.ts`) tetap ada.
- [x] `npm run test`, `npx tsc --noEmit` dan `npm run build` lolos, dan `/`, `/projects`, `/projects/[id]` tetap jalan.
## Di luar cakupan
Mengubah tampilan halaman publik.
## Catatan teknis
Cari semua pemakai sebelum menghapus: `listProjectImages` di `lib/projects.ts` mungkin hanya dipakai admin, dan link "Admin" mungkin ada di halaman publik. CLAUDE.md proyek sekarang menyebut "Admin writes via Server Actions, guarded by `ADMIN_PASSWORD` env", jadi ubah juga konvensi itu.
## Riwayat
- add failing test that the site has no write path
- remove admin page and write actions

`CLAUDE.md`, `docs/design.md` dan test masih menyebut admin, Server Action dan `ADMIN_PASSWORD`, tapi hanya untuk menyatakan bahwa semuanya tidak ada. `tests/read-only-site.test.ts` mengecek tidak ada `app/admin`, tidak ada `"use server"` di `app/` dan `lib/`, tidak ada Route Handler yang mengekspor POST/PUT/PATCH/DELETE, dan tidak ada kode yang membaca `ADMIN_PASSWORD`. Test ini sudah dicoba dengan file pelanggaran sementara, dan memang gagal. `.env` dan `.env.local` milik pemilik masih berisi `ADMIN_PASSWORD` yang sudah tidak dipakai.
