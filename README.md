# Churros Time — Web Pemesanan (React + Vite + Tailwind)

Pesan churros online: pilih varian, isi keranjang, isi data, lalu **Lanjut pembayaran** membuka WhatsApp dengan pesan siap kirim
(menu & varian, nama, nomor, alamat, catatan, metode pembayaran).

## Jalankan
```
npm install
npm run dev        # http://localhost:5173
npm run build      # hasil di dist/
```

## Ubah data (tanpa menyentuh kode lain)
- `src/data/config.js` : nomor WhatsApp tujuan, nama toko, daftar & urutan metode pembayaran
- `src/data/menu.js`   : varian, topping, deskripsi, ukuran, **harga (contoh, silakan ganti)**
- `src/assets/img/`    : foto produk (webp)

## Deploy ke GitHub Pages
1. Buat repo, push folder ini ke branch `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Setiap push ke `main` otomatis build dan terbit (`.github/workflows/deploy.yml`).

## Catatan
- Tampilan 3D (three.js) dimuat malas saat bagian itu mendekati layar, agar halaman utama tetap ringan.
- Keranjang tersimpan di browser (localStorage).
- Pembayaran dikonfirmasi manual lewat WhatsApp; nomor/rekening tujuan dikirim penjual.
