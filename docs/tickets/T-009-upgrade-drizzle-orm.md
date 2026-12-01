# T-009: Upgrade drizzle-orm to 0.45
- Tipe: chore
- Status: todo
- Prioritas: P3
- Bergantung pada: -
- Sumber: security review 2026-12-01, temuan 3 (sisa dari T-007)
- Branch: t-009-upgrade-drizzle-orm
- Plan: -
## Deskripsi
`npm audit --omit=dev` masih melaporkan `drizzle-orm` 0.36.4 (high, SQL injection lewat nama tabel/kolom yang di-escape keliru, tertambal mulai 0.45.2). Kode ini tidak membentuk identifier dari input user, jadi celahnya tidak bisa dipicu. Upgrade tetap dilakukan supaya audit bersih dan versi tidak tertinggal jauh. Ini naik minor pre-1.0 yang dihitung npm sebagai major, jadi perlu dicek apakah ada perubahan API.
## Kriteria penerimaan
- [ ] `drizzle-orm` di `package.json` dan lockfile minimal 0.45.2.
- [ ] `drizzle-kit` dinaikkan ke versi yang cocok dengan `drizzle-orm` 0.45 (saat ini 0.31.x).
- [ ] `npm audit --omit=dev` tidak melaporkan advisory apa pun.
- [ ] `npm run generate` tidak membuat migrasi baru, jadi schema dan migrasi yang ada tetap sinkron.
- [ ] `npm run test`, `npx tsc --noEmit` dan `npm run build` lolos.
- [ ] Di DB lokal, `npm run migrate` jalan tanpa error, lalu `/projects`, `/projects/[id]`, route gambar/media dan CRUD admin tetap jalan.
## Di luar cakupan
Mengubah schema atau cara query. Bila 0.45 memaksa perubahan API, ubah seminimal mungkin agar perilaku tetap sama.
## Catatan teknis
Pemakaian Drizzle: `lib/db.ts` (`drizzle-orm/postgres-js`), `db/schema.ts`, query di `lib/projects.ts`, `app/actions/projects.ts`, dan route di `app/projects/[id]/images/` dan `app/projects/[id]/media/`. Migrasi ada di `db/migrations` (0000 sampai 0005) dan dijalankan saat build Vercel lewat `vercel.json`, jadi snapshot di `db/migrations/meta` harus tetap terbaca oleh `drizzle-kit` baru. Baca changelog `drizzle-orm` 0.37 sampai 0.45 dan `drizzle-kit` 0.31 untuk breaking change sebelum upgrade. Bila `drizzle-kit` meminta upgrade format snapshot (`drizzle-kit up`), commit hasilnya terpisah.
## Riwayat
