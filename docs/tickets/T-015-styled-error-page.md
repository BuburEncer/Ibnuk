# T-015: Add styled error page
- Tipe: feature
- Status: done
- Prioritas: P3
- Bergantung pada: -
- Sumber: permintaan pemilik 2026-12-01
- Branch: t-015-styled-error-page
- Plan: -
## Deskripsi
Error render yang tidak tertangkap masih menampilkan teks bawaan Next ("Application error: a server-side exception has occurred") tanpa gaya situs. Kegagalan DB yang sudah diperkirakan tetap memakai pesan di halaman masing-masing. Halaman ini hanya untuk error yang tidak terduga.
## Kriteria penerimaan
- [x] `app/error.tsx` memakai gaya yang sama dengan halaman 404: angka "500", `h1` "Something went wrong", satu kalimat, dan tautan kembali ke `/`.
- [x] Tombol "Try again" memanggil `router.refresh()` lalu `reset()` di dalam `startTransition`, dan tampil sebagai teks tebal seperti tautan di sebelahnya. `reset()` saja hanya merender ulang data server yang lama, jadi error dari server tidak bisa pulih.
- [x] Dicek dengan route sementara yang gagal selama file penanda ada: setelah penanda dihapus, klik "Try again" memulihkan halaman tanpa reload.
- [x] Error tetap dicatat di console browser, dan di log server lewat Next.
- [x] Dicek dengan route sementara yang sengaja melempar error (tidak di-commit): status 500, font Cormorant Garamond, "Try again" bisa diklik, tampilan rapi di desktop dan HP 390 px.
## Di luar cakupan
`app/global-error.tsx`, karena root layout hanya memuat font dan metadata. Halaman 401/403, karena situs tidak punya login.
## Catatan teknis
Tombol punya garis bawah saat hover dan saat fokus keyboard, sama seperti tautan.
Error boundary harus client component, jadi tidak bisa mengekspor `metadata`.
## Riwayat
- add styled error page
- make error page retry refetch from the server
