# T-006: Reject non-http project links
- Tipe: bug
- Status: done
- Prioritas: P2
- Bergantung pada: -
- Sumber: security review 2026-12-01, temuan 1
- Branch: t-006-reject-non-http-project-links
- Plan: -
## Deskripsi
`platformKey` di `lib/platform.ts` hanya memeriksa hostname. URL seperti `javascript://github.com/%0aalert(1)` punya hostname `github.com`, jadi lolos validasi di `createProject` dan `updateProject` lalu tersimpan sebagai href. Dampaknya kecil karena hanya admin yang bisa menulis link dan React 19 memblokir href `javascript:`, tapi validasi seharusnya menolak link ini di server.
## Kriteria penerimaan
- [x] `platformKey("javascript://github.com/%0aalert(1)")` mengembalikan `null`.
- [x] Skema selain `http:` dan `https:` (misalnya `data:`, `file:`) ditolak, walau hostname cocok.
- [x] Link `https://github.com/...` dan `https://www.kaggle.com/...` tetap diterima.
- [x] Admin yang mengirim link `javascript:` mendapat error `invalid`, dan data tidak tersimpan.
## Di luar cakupan
Membersihkan link lama di DB. Semua link lama ditulis lewat admin atau seed dan sudah memakai https.
## Catatan teknis
Cek protokol di `matchHost`, satu-satunya tempat semua pemanggil `platformKey` dan `platformLabel` lewat. `isValidLink` di `lib/validate.ts` sudah melakukan cek ini tapi belum dipakai: pakai ulang atau hapus. Test di `tests/` dekat test platform yang sudah ada.
## Riwayat
- add failing tests for non-http project links
- reject non-http schemes in project link validation
