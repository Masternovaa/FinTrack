![FinTrack Banner](screenshots/banner.jpg)

# FinTrack - Personal Finance Dashboard

[English](#english) | [Bahasa Indonesia](#bahasa-indonesia)

![FinTrack Dashboard](screenshots/dashboard.png)

---

<a id="english"></a>

## English

### Overview

FinTrack is a personal finance dashboard built with React. It helps users track income, expenses, and their overall financial situation in one place. It runs entirely in the browser with no backend, and all data is saved in the browser's LocalStorage.

The project was built step by step as a learning exercise, with a focus on clean React architecture, readable code, and core programming concepts.

### Live Demo

https://fintrack-m68l.netlify.app/

### Screenshots

| Dashboard                               | Transactions                                  |
| --------------------------------------- | --------------------------------------------- |
| ![Dashboard](screenshots/dashboard.png) | ![Transactions](screenshots/transactions.png) |

Mobile view:

<img src="screenshots/mobile.png" alt="FinTrack mobile view" width="280" />

### Features

- Dashboard overview: total balance, total income, and total expenses
- Monthly financial summary
- Add, edit, and delete transactions
- Income and expense types with categories, amounts, and dates
- Transaction history table with edit and delete actions
- Income vs expenses bar chart
- Expenses by category donut chart with legend and percentages
- Custom delete confirmation modal and toast notifications
- Data saved automatically in LocalStorage
- Indonesian Rupiah (IDR) as the default currency
- Dark theme with a responsive layout (sidebar on desktop, bottom tab bar on mobile)
- Smooth animations that respect the "reduce motion" setting

### Tech Stack

| Area       | Technology                              |
| ---------- | --------------------------------------- |
| UI library | React (functional components and hooks) |
| Language   | JavaScript (ES6+)                       |
| Build tool | Vite                                    |
| Charts     | Recharts                                |
| Styling    | Plain CSS with CSS variables            |
| Storage    | Browser LocalStorage                    |
| Hosting    | Netlify                                 |

### Project Structure

```
fintrack/
├── index.html
├── package.json
├── screenshots/               # Images used in this README
└── src/
    ├── main.jsx               # Entry point
    ├── App.jsx                # Root component, owns the transaction data
    ├── components/            # Reusable UI pieces (Sidebar, forms, charts, modal, toast)
    ├── pages/                 # Dashboard and Transactions pages
    ├── hooks/
    │   └── useTransactions.js # Add, edit, delete, and LocalStorage logic
    ├── utils/                 # Calculations, formatters, storage helpers, chart theme
    ├── data/                  # Categories and sample transactions
    └── styles/                # global.css, layout.css, components.css
```

### How the Data Flows

```
useTransactions (hook in App)  ->  pages  ->  components
        owns the data            props down    display the data
```

`App` owns the transaction list through the `useTransactions` hook and passes it down to the pages as props. When a child component needs to change data (for example, delete a transaction), it calls a function passed down from the parent. Whenever the list changes, the hook saves it to LocalStorage and every dashboard number and chart updates automatically.

### Getting Started

**Prerequisites:** Node.js 20 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/Masternovaa/fintrack.git

# 2. Enter the project folder
cd fintrack

# 3. Install dependencies
npm install

# 4. Start the development server (http://localhost:5173)
npm run dev
```

Available scripts:

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Run the app locally for development    |
| `npm run build`   | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally   |

### Deployment

The site is deployed on Netlify and connected to this GitHub repository, so every push to `main` triggers a new deploy.

- Build command: `npm run build`
- Publish directory: `dist`

### Data and Privacy

All data stays in your own browser. There is no server and no account system. Please note:

- First-time visitors see sample transactions so the dashboard is not empty.
- Each visitor has a private copy. Changes made by one person are never visible to others.
- Data is separate for each browser and device.
- Clearing your browser data removes your transactions.

### Roadmap

Possible future improvements:

- A "Reset All Transactions" option (clear data or restore sample data)
- A simple user name or profile
- Search and filters in the transaction history
- Export data to CSV

### What I Learned

- Components, props, and one-way data flow
- State with `useState`, side effects with `useEffect`, and `useMemo`
- Custom hooks and controlled form inputs
- Grouping and reshaping data for charts
- Persisting data with LocalStorage
- Responsive CSS, CSS variables, and animations

### Author

Built by Muhammad Ravi. GitHub: [@Masternovaa](https://github.com/Masternovaa)

---

<a id="bahasa-indonesia"></a>

## Bahasa Indonesia

### Ringkasan

FinTrack adalah dashboard keuangan pribadi yang dibangun dengan React. Aplikasi ini membantu pengguna mencatat pemasukan, pengeluaran, dan kondisi keuangan secara keseluruhan di satu tempat. Aplikasi berjalan sepenuhnya di browser tanpa backend, dan seluruh data disimpan di LocalStorage browser.

Proyek ini dibuat secara bertahap sebagai latihan belajar, dengan fokus pada arsitektur React yang bersih, kode yang mudah dibaca, dan konsep dasar pemrograman.

### Demo Langsung

https://fintrack-m68l.netlify.app/

### Tangkapan Layar

| Dashboard                               | Transaksi                                  |
| --------------------------------------- | ------------------------------------------ |
| ![Dashboard](screenshots/dashboard.png) | ![Transaksi](screenshots/transactions.png) |

Tampilan mobile:

<img src="screenshots/mobile.png" alt="Tampilan mobile FinTrack" width="280" />

### Fitur

- Ringkasan dashboard: total saldo, total pemasukan, dan total pengeluaran
- Ringkasan keuangan bulanan
- Tambah, ubah, dan hapus transaksi
- Jenis pemasukan dan pengeluaran lengkap dengan kategori, nominal, dan tanggal
- Tabel riwayat transaksi dengan aksi ubah dan hapus
- Grafik batang pemasukan vs pengeluaran
- Grafik donat pengeluaran per kategori beserta legenda dan persentase
- Modal konfirmasi hapus dan notifikasi toast
- Data tersimpan otomatis di LocalStorage
- Rupiah (IDR) sebagai mata uang default
- Tema gelap dengan tata letak responsif (sidebar di desktop, tab bar di bawah pada mobile)
- Animasi halus yang menghormati pengaturan "kurangi gerakan"

### Teknologi

| Bagian      | Teknologi                              |
| ----------- | -------------------------------------- |
| Library UI  | React (functional component dan hooks) |
| Bahasa      | JavaScript (ES6+)                      |
| Build tool  | Vite                                   |
| Grafik      | Recharts                               |
| Styling     | CSS biasa dengan CSS variables         |
| Penyimpanan | LocalStorage browser                   |
| Hosting     | Netlify                                |

### Struktur Proyek

```
fintrack/
├── index.html
├── package.json
├── screenshots/               # Gambar yang dipakai di README ini
└── src/
    ├── main.jsx               # Titik masuk aplikasi
    ├── App.jsx                # Komponen utama, pemilik data transaksi
    ├── components/            # Komponen UI yang dapat dipakai ulang
    ├── pages/                 # Halaman Dashboard dan Transaksi
    ├── hooks/
    │   └── useTransactions.js # Logika tambah, ubah, hapus, dan LocalStorage
    ├── utils/                 # Perhitungan, formatter, helper storage, tema grafik
    ├── data/                  # Kategori dan contoh transaksi
    └── styles/                # global.css, layout.css, components.css
```

### Alur Data

```
useTransactions (hook di App)  ->  pages  ->  components
       pemilik data            props turun   menampilkan data
```

`App` memegang daftar transaksi melalui hook `useTransactions` dan meneruskannya ke halaman-halaman sebagai props. Ketika komponen anak perlu mengubah data (misalnya menghapus transaksi), komponen tersebut memanggil fungsi yang diberikan oleh induknya. Setiap kali daftar berubah, hook menyimpannya ke LocalStorage dan seluruh angka serta grafik di dashboard diperbarui otomatis.

### Cara Menjalankan

**Prasyarat:** Node.js 20 atau lebih baru dan npm.

```bash
# 1. Clone repository
git clone https://github.com/Masternovaa/fintrack.git

# 2. Masuk ke folder proyek
cd fintrack

# 3. Install dependensi
npm install

# 4. Jalankan server pengembangan (http://localhost:5173)
npm run dev
```

Perintah yang tersedia:

| Perintah          | Keterangan                                           |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Menjalankan aplikasi secara lokal untuk pengembangan |
| `npm run build`   | Membuat build produksi di folder `dist/`             |
| `npm run preview` | Melihat pratinjau build produksi secara lokal        |

### Deployment

Situs ini di-deploy di Netlify dan terhubung ke repository GitHub ini, sehingga setiap push ke `main` memicu deploy baru.

- Build command: `npm run build`
- Publish directory: `dist`

### Data dan Privasi

Seluruh data tersimpan di browser Anda sendiri. Tidak ada server dan tidak ada sistem akun. Perlu diketahui:

- Pengunjung baru melihat contoh transaksi agar dashboard tidak kosong.
- Setiap pengunjung memiliki salinan pribadi. Perubahan yang dibuat satu orang tidak terlihat oleh orang lain.
- Data terpisah untuk setiap browser dan perangkat.
- Menghapus data browser akan menghapus transaksi Anda.

### Rencana Pengembangan

Kemungkinan peningkatan di masa depan:

- Opsi "Reset Semua Transaksi" (hapus data atau kembalikan data contoh)
- Nama pengguna atau profil sederhana
- Pencarian dan filter pada riwayat transaksi
- Ekspor data ke CSV

### Yang Dipelajari

- Komponen, props, dan aliran data satu arah
- State dengan `useState`, efek samping dengan `useEffect`, dan `useMemo`
- Custom hook dan input form terkontrol
- Mengelompokkan dan membentuk ulang data untuk grafik
- Menyimpan data dengan LocalStorage
- CSS responsif, CSS variables, dan animasi

### Pembuat

Dibuat oleh Muhammad Ravi. GitHub: [@Masternovaa](https://github.com/Masternovaa)
