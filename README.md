# 🛍️ Kedai Keren

Toko online fashion berbasis web statis yang dibangun dengan HTML5, JavaScript (ES6+), dan Tailwind CSS. Semua data disimpan di LocalStorage — tanpa backend, tanpa database.

---

## ✨ Fitur

### Autentikasi
- Login & Register dengan validasi form (Bahasa Indonesia)
- Validasi email format, password minimal 6 karakter, email unik
- Session disimpan di LocalStorage

### Produk
- 16 produk fashion (kemeja, kaos, celana, sepatu, jaket, dress, dll)
- Grid produk responsif dengan gambar, rating, harga, dan stok
- Halaman detail produk lengkap

### Search & Filter
- Cari produk berdasarkan nama (real-time)
- Filter berdasarkan kategori dan rentang harga
- Urutkan berdasarkan harga, rating, atau nama
- Pagination 8 produk per halaman

### Keranjang Belanja
- Tambah, hapus, dan update jumlah item
- Total harga otomatis
- Tampilan responsif mobile-friendly

### Wishlist
- Simpan produk favorit
- Badge counter di navbar
- Halaman wishlist tersendiri

### Checkout & Pesanan
- Form checkout (nama, alamat, nomor HP, metode pembayaran)
- Generate ID transaksi unik
- Riwayat pesanan lengkap dengan detail transaksi

### UI/UX
- Dark mode (toggle manual + auto-detect sistem)
- Fully responsive — mobile & desktop
- Heroicons SVG icons
- Toast notifikasi custom (success, error, info, warning)
- Rating produk interaktif (bintang 1–5)

---

## 🚀 Cara Menjalankan

### Opsi 1 — VS Code Live Server (Direkomendasikan)

1. Install ekstensi **Live Server** di VS Code
2. Buka folder `online-store/`
3. Klik kanan `index.html` → **Open with Live Server**
4. Browser akan terbuka otomatis di `http://127.0.0.1:5500`

### Opsi 2 — Python HTTP Server

```bash
cd online-store
python -m http.server 8080
```

Buka `http://localhost:8080` di browser.

### Opsi 3 — Node.js (npx serve)

```bash
cd online-store
npx serve .
```

> ⚠️ Jangan buka `index.html` langsung dengan double-click — fitur `fetch` untuk data produk membutuhkan HTTP server.

### Akun Demo

| Email | Password |
|---|---|
| `demo@kedaikeren.com` | `123456` |

---

## 🌐 Link Demo

🔗 **[https://USERNAME.github.io/kedai-keren](https://USERNAME.github.io/kedai-keren)**

> Ganti `USERNAME` dengan username GitHub kamu setelah deploy.

---

## 🗂️ Struktur Project

```
online-store/
├── index.html            # Halaman login
├── register.html         # Halaman register
├── products.html         # Daftar produk
├── product-detail.html   # Detail produk
├── cart.html             # Keranjang belanja
├── checkout.html         # Halaman checkout
├── orders.html           # Riwayat pesanan
├── wishlist.html         # Wishlist
├── data/
│   └── products.json     # Data produk (dummy)
└── js/
    ├── utils.js          # Utility & toast notification
    ├── auth.js           # Login & register
    ├── navbar.js         # Komponen navbar
    ├── darkmode.js       # Dark mode toggle
    ├── products.js       # Produk, pagination, wishlist page
    ├── cart.js           # Keranjang belanja
    ├── checkout.js       # Proses checkout
    ├── orders.js         # Riwayat pesanan
    ├── wishlist.js       # Wishlist module
    ├── rating.js         # Rating produk interaktif
    └── seed.js           # Seed akun demo
```

---

## 🛠️ Teknologi

| Teknologi | Keterangan |
|---|---|
| HTML5 | Struktur halaman |
| JavaScript ES6+ | Logic aplikasi |
| Tailwind CSS (CDN) | Styling & responsive |
| LocalStorage | Penyimpanan data (session, cart, orders, wishlist) |
| Heroicons | Icon SVG |
| Unsplash | Gambar produk |

---

## 📦 Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misal: `kedai-keren`)
2. Push semua file dari folder `online-store/` ke root repository:

```bash
cd online-store
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/kedai-keren.git
git push -u origin main
```

3. Buka **Settings** → **Pages** → Source: `Deploy from a branch` → Branch: `main` → folder: `/ (root)`
4. Klik **Save**, tunggu beberapa menit
5. Akses di `https://USERNAME.github.io/kedai-keren`

---

## 📄 Lisensi

Project ini dibuat untuk keperluan pembelajaran. Bebas digunakan dan dimodifikasi.
