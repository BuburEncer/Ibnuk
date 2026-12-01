# T-010: Upgrade vitest to 5
- Tipe: chore
- Status: done
- Prioritas: P3
- Bergantung pada: -
- Sumber: npm audit 2026-12-01, sisa advisory dev dependency setelah T-009
- Branch: t-010-upgrade-vitest
- Plan: docs/superpowers/plans/2026-12-01-t-010-upgrade-vitest.md
## Deskripsi
`npm audit` masih melaporkan advisory di rantai `vitest` 2.1.9: `vitest` dan `tinypool` (critical), `vite` 5.4.21 (high), serta `@vitest/mocker`, `vite-node` dan `esbuild` (moderate). Semuanya dev dependency, jadi tidak ikut ke production dan tidak dijalankan di Vercel. Tetap tambal supaya audit penuh bersih dan test tidak jalan di atas versi yang rentan. Perbaikannya hanya lewat versi major `vitest` 5 (terbaru 5.1.2), yang membawa `vite` 6 sampai 8.
## Kriteria penerimaan
- [x] `vitest` di `package.json` dan lockfile versi 5.x.
- [x] `npm audit` tidak lagi melaporkan `vitest`, `tinypool`, `vite`, `@vitest/mocker` dan `vite-node`.
- [x] Semua test yang ada (168) tetap lolos lewat `npm run test`, tanpa test yang dihapus atau di-skip.
- [x] `npx tsc --noEmit` dan `npm run build` tetap lolos.
## Di luar cakupan
Advisory `esbuild` lewat `@esbuild-kit/esm-loader` milik `drizzle-kit`. npm hanya menawarkan turun ke `drizzle-kit` 0.18, jadi biarkan sampai `drizzle-kit` sendiri berhenti memakai `@esbuild-kit`. Menambah test baru atau konfigurasi coverage.
## Catatan teknis
Tidak ada `vitest.config.*` atau `vite.config.*`, jadi Vitest memakai default. `vitest` 5 butuh Node `^22.12.0 || ^24.0.0 || >=26.0.0`. Node lokal 24.0.0 sudah cocok. Test banyak memakai `vi.mock` dengan `await import(...)` di top level (misalnya `tests/gallery-actions.test.ts`, `tests/project-actions.test.ts`) dan `vi.fn()` dengan `mockResolvedValue`. Baca panduan migrasi Vitest 3, 4 dan 5 untuk perubahan perilaku mock, tipe `vi.fn` dan reporter sebelum upgrade. Bila ada test yang perlu diubah, ubah seminimal mungkin dan pastikan test tersebut tetap gagal saat perilakunya rusak.

Hasil: tidak ada test yang perlu diubah. Vitest 5 menjadikan `vite` peer dependency wajib, jadi `vite` 8 dipasang langsung sebagai devDependency. Saat upgrade `vitest` berikutnya, naikkan `vite` bersamaan. Sejak Vitest 4, default `exclude` hanya `node_modules` dan `.git`, jadi file `*.test.*` di folder lain (misalnya `graphify-out/`) akan ikut terbaca. Sekarang hanya ada file test di `tests/`.
## Riwayat
- upgrade vitest to 5 with vite 8
