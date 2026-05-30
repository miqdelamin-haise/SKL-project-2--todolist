# Tugas 2 — To Do List

Aplikasi React untuk mengelola daftar tugas harian.

## Konsep yang Digunakan

- **useState** — menyimpan state daftar tugas, input, dan filter aktif
- **spread operator** — menambah tugas baru tanpa mutasi array (`[...tugas, tugasBaru]`)
- **filter()** — menghapus tugas dan menyaring tampilan berdasarkan tab
- **map()** — render setiap item tugas dan update status selesai
- **Destructuring** — mengekstrak properti objek tugas

## Fitur

- Tambah tugas baru dengan input teks + pilih prioritas (Tinggi/Sedang/Rendah)
- Tandai tugas selesai/belum dengan tombol centang
- Hapus tugas satu per satu
- Hapus semua tugas yang sudah selesai sekaligus
- Filter tampilan: Semua / Aktif / Selesai
- Progress bar persentase tugas selesai
- Statistik ringkas (total, selesai, aktif)
- Submit dengan tombol Enter

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd tugas-2-todo-list

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

## Build untuk Production

```bash
npm run build
npm run preview
```

## Struktur File

```
tugas-2-todo-list/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx      ← entry point
    ├── index.css     ← reset & base styles
    ├── App.jsx       ← logika utama + komponen
    └── App.css       ← styling lengkap
```
