const LANGKAH = [
  { n: 1, j: 'Pilih menu', t: 'Tentukan varian dan ukuran, lalu tambahkan ke keranjang.' },
  { n: 2, j: 'Isi data pesanan', t: 'Nama, nomor yang bisa dihubungi, alamat, dan catatan.' },
  { n: 3, j: 'Lanjut pembayaran', t: 'Pilih metode bayar. Pesanan otomatis terbuka di WhatsApp, tinggal kirim.' },
];
export default function CaraPesan() {
  return (
    <section id="cara" className="bagian" aria-labelledby="judul-cara">
      <div className="kepala" data-reveal>
        <p className="mapel">Cara pesan</p>
        <h2 id="judul-cara">Tiga langkah, selesai</h2>
      </div>
      <ol className="langkah">
        {LANGKAH.map((l, i) => (
          <li key={l.n} className="kaca-kartu" data-reveal style={{ '--d': `${i * 100}ms` }}>
            <span className="no" aria-hidden="true">{l.n}</span>
            <h3>{l.j}</h3><p className="muted">{l.t}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
