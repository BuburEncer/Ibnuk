# T-013: Remove admin page and write actions
- Tipe: refactor
- Status: in-progress
- Prioritas: P2
- Bergantung pada: T-011, T-012
- Sumber: PRD, bagian "Perubahan: halaman admin diganti script import"
- Branch: t-013-remove-admin
- Plan: -
## Deskripsi
Setelah import dari `content/projects` jalan dan isi DB sudah dipindahkan, `/admin` tidak dipakai lagi. Hapus halaman admin dan semua jalur tulis dari situs, supaya situs publik hanya membaca DB.
## Kriteria penerimaan
- [ ] `app/admin/` (termasuk `error.tsx`), `app/actions/projects.ts` dan `lib/auth.ts` dihapus beserta test-nya.
- [ ] `/admin` mengembalikan 404.
- [ ] `ADMIN_PASSWORD` hilang dari `.env.example`, README dan docs. `bodySizeLimit` di `next.config.ts` dihapus karena tidak ada Server Action lagi.
- [ ] `scripts/seed.mjs`, `tests/seed.test.ts` dan script `seed` di `package.json` dihapus, karena digantikan `npm run import`.
- [ ] `docs/design.md` dan `CLAUDE.md` proyek tidak lagi menyebut admin, password atau Server Action. Cara mengisi proyek menunjuk ke `npm run import`.
- [ ] Kode yang hanya dipakai admin ikut dihapus. Kode yang masih dipakai import (misalnya `lib/validate.ts`) tetap ada.
- [ ] `npm run test`, `npx tsc --noEmit` dan `npm run build` lolos, dan `/`, `/projects`, `/projects/[id]` tetap jalan.
## Di luar cakupan
Mengubah tampilan halaman publik.
## Catatan teknis
Cari semua pemakai sebelum menghapus: `listProjectImages` di `lib/projects.ts` mungkin hanya dipakai admin, dan link "Admin" mungkin ada di halaman publik. CLAUDE.md proyek sekarang menyebut "Admin writes via Server Actions, guarded by `ADMIN_PASSWORD` env", jadi ubah juga konvensi itu.
## Riwayat
