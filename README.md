# Kedai Keren

Toko online fashion berbasis web statis yang dibangun dengan HTML5, JavaScript (ES6+), dan Tailwind CSS, JSON (dummy data). Semua data disimpan di LocalStorage,  — tanpa backend, tanpa database.

---

## Fitur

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

## Cara Menjalankan

### VS Code Live Server 

1. Install ekstensi **Live Server** di VS Code
2. Klik kanan `index.html` → **Open with Live Server**
3. Browser akan terbuka otomatis di `http://127.0.0.1:5500`

> Jangan buka `index.html` langsung dengan double-click — fitur `fetch` untuk data produk membutuhkan HTTP server.

---

## Link Demo

🔗 **[https://azzamaulana52.github.io/Azzam_Maulana_UTS_Web2/](https://azzamaulana52.github.io/Azzam_Maulana_UTS_Web2/)**

### Akun Demo

| Email | Password |
|---|---|
| `demo@kedaikeren.com` | `123456` |
