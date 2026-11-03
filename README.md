# Website Portofolio

Website statis menggunakan HTML, CSS, dan JavaScript. Tidak memerlukan backend.

## Struktur folder

```
portfolio_website/
├── index.html     → struktur dan isi halaman
├── style.css      → desain dan responsivitas
├── script.js      → navigasi antarhalaman
└── assets/
    ├── foto.jpeg  → foto profil (sudah dikompres, 800×1200 px, ±60 KB)
    └── projects/  → foto tiap proyek (lihat bagian "Foto proyek")
```

## Melihat website di komputer

1. Ekstrak file ZIP.
2. Buka folder `portfolio_website`.
3. Klik dua kali `index.html` (atau buka dengan browser).

## Mengganti foto profil

1. Siapkan foto **potret rasio 2:3** (misalnya 800×1200 px). Foto yang terlalu besar (beberapa MB) akan membuat website lambat dimuat.
2. Simpan ke folder `assets` dengan nama persis **`foto.jpeg`** (timpa file lama).
3. Foto yang sama otomatis tampil di kartu profil (Home) dan bagian About Me.

Jika memakai nama atau format lain (misalnya `foto.png`), ubah juga `src="assets/foto.jpeg"` di dua tempat dalam `index.html`.

> Perhatian: GitHub Pages membedakan huruf besar/kecil. `foto.jpeg` dan `Foto.jpeg` dianggap file berbeda.

## Foto proyek

Foto proyek ada di `assets/projects/`. Foto ditampilkan sesuai ukuran dan rasio aslinya (tidak dipotong), dengan tinggi maksimal 380 px. Untuk mengganti, timpa dengan nama file yang sama. Jika ukuran gambar baru berbeda, sesuaikan atribut `width` dan `height` pada tag `<img>` di `index.html`.

## Sebelum dipublikasikan

Cari komentar `<!-- GANTI: ... -->` di `index.html`, lalu:

- Ganti tulisan `Nama Kamu` (ada di 2 tempat: judul Home dan kartu profil).
- Isi bagian **Contact** dengan email, nomor telepon, LinkedIn, dan GitHub yang aktif.
- Periksa kembali tanggal dan nama lembaga pada pendidikan, sertifikat, dan pelatihan.
- Halaman **Projects**: tambahkan foto proyek (lihat bagian di bawah).

## Publikasi melalui GitHub Pages

1. Login ke GitHub dan buat repository baru, misalnya `portfolio`.
2. Unggah **seluruh isi folder**: `index.html`, `style.css`, `script.js`, **dan folder `assets`** (tanpa folder `assets`, foto tidak akan tampil).
3. Buka **Settings → Pages**.
4. Pada *Build and deployment*, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu beberapa menit. Alamat website muncul di halaman Pages, biasanya `https://username.github.io/portfolio/`.

## Catatan

- Font (DM Sans & Manrope) dimuat dari Google Fonts dan butuh internet. Jika gagal, otomatis dipakai font cadangan sistem.
- Navigasi: tombol menu, tombol panah di bawah, atau tombol panah ← → di keyboard. Alamat halaman tersimpan di URL (mis. `#about`), jadi refresh tidak kembali ke Home.
- Menambah halaman baru: tambahkan satu `<section class="page" id="...">` di `index.html` dan satu tombol `nav-link` dengan `data-page` yang sama. Nomor halaman dan tombol prev/next menyesuaikan otomatis.
