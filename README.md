# Warisan Kuliner Melayu

Website satu halaman yang memperkenalkan makanan dan minuman khas Melayu Kepulauan Riau, lengkap dengan sejarah dan nilai budayanya.

Dibuat sebagai tugas mata kuliah **Perancangan Web**, Program Studi Teknik Informatika, Universitas Maritim Raja Ali Haji (UMRAH), 2026.

## Demo

🔗 https://adeypersonal-jpg.github.io/PW-KULINER-TRADISIONAL-MELAYU/

<img width="1305" height="537" alt="image" src="https://github.com/user-attachments/assets/8302c757-a608-4e18-9230-7d59e39248ba" />


## Fitur

- **Beranda**: pengenalan singkat dan tombol menuju galeri kuliner
- **Lini masa sejarah**: 9 tahap, dari perdagangan rempah hingga Kesultanan Riau-Lingga
- **Galeri kuliner**: 15 hidangan (12 makanan, 3 minuman)
  - Filter kategori: Semua, Makanan Utama, Kue & Jajanan, Minuman
  - Pencarian berdasarkan nama, daerah, bahan, atau tag
  - Klik kartu untuk membuka detail (asal, bahan utama, cerita)
- **Budaya & filosofi**: Kenduri, Hari Raya, Pernikahan, Tepak Sirih, Makan Bersaprah
- **Tentang & sumber referensi**
- Navigasi menu aktif saat scroll
- Responsif dan mendukung `prefers-reduced-motion`

## Teknologi

- HTML5
- CSS3 (tema hijau tua + emas, prinsip desain CRAP)
- JavaScript (vanilla, tanpa framework)
- Google Fonts: Inter dan Playfair Display

## Struktur Folder

```
.
├── index.html
├── style.css
├── script.js
└── images/
    ├── Laksa.webp
    ├── Mi Lendir.jpg
    └── ...
```

Data hidangan, sejarah, dan budaya disimpan sebagai array di `script.js`.

## Menambah Hidangan

Tambahkan satu entri baru di array `DATA` pada `script.js` dengan format:

```js
['Nama', 'Asal', 'kategori', ['Tag 1', 'Tag 2'], 'Deskripsi', 'Bahan', 'Cerita', 'images/nama-file.jpg']
```

Kategori: `m` (Makanan Utama), `k` (Kue & Jajanan), `d` (Minuman). Gambar bersifat opsional.

## Batasan

- Halaman statis, tanpa basis data atau pemrosesan sisi server
- Pencarian dan filter hanya berjalan di sisi browser
- Informasi bersifat pengenalan dan tidak memuat resep lengkap

## Tim Penyusun

| NIM | Nama |
|---|---|
| 2501020080 | Dharma Artahsasta |
| 2501020091 | Nayla Putri Zelfia |
| 2501020060 | Jesica Miati Saputri |
| 2501020066 | Fakhri Annassyah |
| 2501020082 | Adey Devana |
| 2501020074 | Naufal Ahmad Muhtarom |
| 2501020057 | Muhammad Naufal Ramadhani |

Dosen pengampu: Berta Erwin Slam, S.T., M.Kom.

## Lisensi

Proyek ini dibuat untuk keperluan akademik.
