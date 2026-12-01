# T-008: Fit admin uploads in Vercel body limit
- Tipe: bug
- Status: done
- Prioritas: P1
- Bergantung pada: -
- Sumber: cek kesiapan deploy 2026-12-01
- Branch: t-008-fit-uploads-in-vercel-body-limit
- Plan: -
## Deskripsi
`next.config.ts` mengizinkan body Server Action sampai `25mb` dan `MAX_VIDEO_BYTES` 20 MB. Tapi fungsi serverless Vercel menolak request di atas 4,5 MB dengan `FUNCTION_PAYLOAD_TOO_LARGE`, sebelum kode aplikasi jalan. Di lokal upload besar berhasil, di production gagal tanpa pesan yang jelas. Batas di aplikasi harus sesuai dengan batas Vercel supaya admin mendapat pesan error yang jelas.
## Kriteria penerimaan
- [x] `MAX_VIDEO_BYTES` turun ke 4 MB, dan `MAX_IMAGE_BYTES` tetap 2 MB.
- [x] `bodySizeLimit` di `next.config.ts` turun ke `4.5mb`.
- [x] Teks batas ukuran di form dan pesan error admin sesuai dengan batas baru.
- [x] Video 4 MB lolos validasi, dan video di atas 4 MB ditolak dengan error `video-too-large`.
- [x] Komentar `ponytail:` di `lib/validate.ts` tetap menjelaskan batas ini dan jalan keluarnya (object storage).
- [x] Upload yang ditolak sebelum action jalan (413 dari Vercel atau batas body Next) menampilkan pesan ramah lewat `app/admin/error.tsx`, bukan halaman error bawaan Next.
## Di luar cakupan
Upload langsung dari browser ke object storage (Vercel Blob atau S3). Kerjakan nanti bila video harus lebih dari 4 MB.
## Catatan teknis
Gambar dan video dikirim dalam satu form `createProject` atau `updateProject`. Total keduanya bisa melebihi 4,5 MB walau masing-masing di bawah batas, dan request itu tetap ditolak Vercel. Tulis keterbatasan ini di hint form, tidak perlu cek total di kode. File: `lib/validate.ts`, `next.config.ts`, `app/admin/page.tsx`, `app/admin/admin-actions.tsx`, test di `tests/`.
## Riwayat
- add failing test for 4 MB video upload cap
- cap video uploads at 4 MB to fit Vercel body limit
