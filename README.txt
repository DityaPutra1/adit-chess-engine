ADIT CHESS ENGINE — PWA Android

File:
- index.html
- manifest.webmanifest
- sw.js
- icon.svg

Pemasangan lewat Android tanpa laptop:
1. Ekstrak ZIP di HP.
2. Buka https://github.com lalu masuk/daftar.
3. Buat repository baru, misalnya adit-chess-engine, pilih Public.
4. Di repository pilih Add file > Upload files.
5. Unggah KEEMPAT file dari folder hasil ekstrak (bukan ZIP).
6. Tekan Commit changes.
7. Buka Settings > Pages.
8. Pada Build and deployment pilih Deploy from a branch, branch main, folder /(root), lalu Save.
9. Tunggu beberapa menit. GitHub Pages akan menampilkan URL proyek.
10. Buka URL itu di Chrome Android > menu ⋮ > Tambahkan ke layar utama / Install app.

Mesin:
- Stockfish.js 19.0.2 lite single-threaded dimuat dari jsDelivr ketika tombol Analisis ditekan.
- Memerlukan internet saat mengunduh engine pertama kali.
- PWA menyimpan shell aplikasi, tetapi engine CDN tidak dijamin tersedia offline.
- Stockfish.js WASM memerlukan file JS dan WASM yang cocok pada direktori yang sama. Lihat README resmi: https://github.com/nmrugg/stockfish.js
- Lisensi Stockfish.js: GPL-3.0. Jika mendistribusikan versi modifikasi, patuhi GPL-3.0.

Batasan:
- Bukan APK native.
- Tidak membaca/mengendalikan Chess.com.
- Untuk latihan, analisis posisi, dan permainan yang mengizinkan bantuan engine.
