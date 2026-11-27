// ==== Pengaturan toko: ubah di sini ====
export const TOKO = {
  nama: 'Churros Time',
  pemilik: 'Kurnia Dwi Wahyu Amalia',
  slogan: 'Churros renyah, dicocol saus favoritmu',
  deskripsi: 'Pesan churros online: Original, Coklat, Matcha, dan Tiramisu. Pesanan langsung terkirim ke WhatsApp.',
  wa: '6208812762344', // format internasional tanpa + / 0 di depan
  waTampil: '0881-2762-344',
};

// Urutan grup & metode pembayaran. Ubah/hapus sesuai kebutuhan.
// `info` tampil di bawah pilihan; nomor/rekening tujuan dikirim penjual lewat WhatsApp.
export const BAYAR = [
  { grup: 'Dompet digital', metode: ['DANA', 'GoPay', 'ShopeePay', 'OVO'] },
  { grup: 'Bank digital', metode: ['SeaBank', 'Jago'] },
  { grup: 'Transfer bank', metode: ['BCA', 'Mandiri', 'BRI', 'BNI', 'BSI'] },
  { grup: 'Lainnya', metode: ['QRIS', 'Bayar di tempat (COD)'] },
];
export const INFO_BAYAR = 'Nomor/rekening tujuan akan dikirim penjual lewat WhatsApp setelah pesanan diterima.';
