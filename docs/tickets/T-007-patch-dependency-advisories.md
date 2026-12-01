# T-007: Patch dependency advisories
- Tipe: chore
- Status: todo
- Prioritas: P2
- Bergantung pada: -
- Sumber: security review 2026-12-01, temuan 3
- Branch: t-007-patch-dependency-advisories
- Plan: -
## Deskripsi
`npm audit --omit=dev` melaporkan 3 advisory: `next` 15.5.28 (moderate), `postcss` (high, hanya saat build, lewat `next`) dan `drizzle-orm` 0.36.4 (high, SQL injection lewat identifier). Tidak ada yang bisa dipicu di kode ini, tapi tetap tambal sebelum deploy supaya audit bersih.
## Kriteria penerimaan
- [ ] `npm audit fix` (tanpa `--force`) dijalankan; `next` dan `postcss` naik ke versi yang sudah ditambal.
- [ ] `npm audit --omit=dev` tidak lagi melaporkan `next` dan `postcss`.
- [ ] `npm run test`, `npx tsc --noEmit` dan `npm run build` lolos.
- [ ] Halaman `/`, `/projects`, `/projects/[id]` dan `/admin` tetap jalan di dev server.
## Di luar cakupan
Upgrade `drizzle-orm` ke 0.45 (naik major, butuh `drizzle-kit` baru dan cek migrasi). Buat ticket sendiri bila ingin audit benar-benar nol.
## Catatan teknis
Hanya `package.json` dan `package-lock.json` yang berubah. Jangan pakai `npm audit fix --force`, karena itu ikut menaikkan `drizzle-orm` ke versi major baru.
## Riwayat
