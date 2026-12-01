# T-007: Patch dependency advisories
- Tipe: chore
- Status: done
- Prioritas: P2
- Bergantung pada: -
- Sumber: security review 2026-12-01, temuan 3
- Branch: t-007-patch-dependency-advisories
- Plan: docs/superpowers/plans/2026-12-01-t-007-patch-dependency-advisories.md
## Deskripsi
`npm audit --omit=dev` melaporkan 3 advisory: `next` 15.5.28 (moderate), `postcss` (high, hanya saat build, lewat `next`) dan `drizzle-orm` 0.36.4 (high, SQL injection lewat identifier). Tidak ada yang bisa dipicu di kode ini, tapi tetap tambal sebelum deploy supaya audit bersih.
## Kriteria penerimaan
- [x] `npm audit fix` (tanpa `--force`) dijalankan; `next` naik ke 15.5.29, dan `postcss` milik `next` naik ke 8.5.x lewat `overrides`.
- [x] `npm audit --omit=dev` tidak lagi melaporkan `next` dan `postcss`.
- [x] `npm run test`, `npx tsc --noEmit` dan `npm run build` lolos.
- [x] Halaman `/`, `/projects`, `/projects/[id]` dan `/admin` tetap jalan di dev server.
## Di luar cakupan
Upgrade `drizzle-orm` ke 0.45 (naik major, butuh `drizzle-kit` baru dan cek migrasi). Buat ticket sendiri bila ingin audit benar-benar nol.
## Catatan teknis
Hanya `package.json` dan `package-lock.json` yang berubah. Jangan pakai `npm audit fix --force`, karena itu ikut menaikkan `drizzle-orm` ke versi major baru.

`next` 15.5.29 mengunci `postcss` tepat di 8.4.31, dan npm hanya menawarkan Next 16 untuk menambalnya. Karena itu `package.json` memakai `"overrides": { "next": { "postcss": "^8.5.23" } }`. Batas bawah 8.5.23 sesuai rentang advisory (`<=8.5.22`). Hapus override ini saat pindah ke Next 16 atau bila `next` 15.x berhenti mengunci 8.4.x.
## Riwayat
- patch next and postcss dependency advisories
