import { useEffect, useRef, useState } from 'react';
import { useCart } from '../hooks/useCart.jsx';
import { BAYAR, INFO_BAYAR, TOKO } from '../data/config.js';
import { FOTO } from '../data/images.js';
import { rupiah, nomorValid, bersih } from '../utils/format.js';
import { buatPesan, kodePesanan, linkWa } from '../utils/wa.js';
import { IkonHapus, IkonKurang, IkonTambah, IkonTutup, IkonWa } from './Icons.jsx';

const AWAL = { nama: '', hp: '', pengiriman: 'antar', alamat: '', catatan: '', metode: '' };

export default function CartDialog() {
  const { baris, jumlah, subtotal, terbuka, setTerbuka, ubah, hapus, kosong } = useCart();
  const dlg = useRef(null);
  const [langkah, setLangkah] = useState('keranjang');
  const [form, setForm] = useState(AWAL);
  const [galat, setGalat] = useState({});
  const [hasil, setHasil] = useState(null);

  useEffect(() => {
    const d = dlg.current;
    if (terbuka && !d.open) d.showModal();
    if (!terbuka && d.open) d.close();
  }, [terbuka]);

  useEffect(() => { if (jumlah === 0 && langkah === 'data') setLangkah('keranjang'); }, [jumlah, langkah]);

  const tutup = () => setTerbuka(false);
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setGalat((g) => ({ ...g, [k]: undefined })); };

  const validasi = () => {
    const g = {};
    if (bersih(form.nama).length < 2) g.nama = 'Isi nama kamu.';
    if (!nomorValid(form.hp)) g.hp = 'Isi nomor HP/WhatsApp yang valid, contoh 081234567890.';
    if (form.pengiriman === 'antar' && bersih(form.alamat).length < 8) g.alamat = 'Isi alamat lengkap untuk pengantaran.';
    if (!form.metode) g.metode = 'Pilih metode pembayaran.';
    setGalat(g);
    const pertama = ['nama', 'hp', 'alamat', 'metode'].find((k) => g[k]);
    if (pertama) setTimeout(() => dlg.current.querySelector(`[data-f="${pertama}"]`)?.focus(), 0);
    return !pertama;
  };

  const lanjut = (e) => {
    e.preventDefault();
    if (!validasi()) return;
    const kode = kodePesanan();
    const url = linkWa(buatPesan({ kode, baris, subtotal, form }));
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    if (!w) location.href = url; // pemblokir popup
    setHasil({ kode, url });
    setLangkah('selesai');
  };

  const selesai = () => { kosong(); setForm(AWAL); setHasil(null); setLangkah('keranjang'); tutup(); };

  const Err = ({ k }) => (galat[k] ? <p className="galat" id={`g-${k}`} role="alert">{galat[k]}</p> : null);

  return (
    <dialog ref={dlg} className="laci" aria-labelledby="judul-laci" onClose={() => setTerbuka(false)} onClick={(e) => { if (e.target === dlg.current) tutup(); }}>
      <div className="laci-isi">
        <header className="laci-kepala">
          <h2 id="judul-laci">{langkah === 'keranjang' ? 'Keranjang' : langkah === 'data' ? 'Data pesanan' : 'Pesanan terkirim'}</h2>
          <button type="button" className="ikon-btn" onClick={tutup} aria-label="Tutup keranjang"><IkonTutup /></button>
        </header>

        {langkah === 'keranjang' && (jumlah === 0 ? (
          <div className="kosong"><p>Keranjangmu masih kosong.</p><a className="btn utama" href="#menu" onClick={tutup}>Lihat menu</a></div>
        ) : (
          <>
            <ul className="daftar-item">
              {baris.map((b) => (
                <li key={b.k}>
                  <img src={FOTO[b.id].srcSet.split(' ')[0]} alt="" width="64" height="64" />
                  <div className="info">
                    <p className="nm">Churros {b.nama}</p>
                    <p className="muted">{b.ukuranLabel} · {b.isi} · {rupiah(b.harga)}</p>
                    <div className="stepper kecil" role="group" aria-label={`Jumlah Churros ${b.nama} ${b.ukuranLabel}`}>
                      <button type="button" onClick={() => ubah(b.k, b.qty - 1)} aria-label="Kurangi"><IkonKurang /></button>
                      <output>{b.qty}</output>
                      <button type="button" onClick={() => ubah(b.k, b.qty + 1)} aria-label="Tambah"><IkonTambah /></button>
                    </div>
                  </div>
                  <div className="kanan">
                    <p className="harga">{rupiah(b.total)}</p>
                    <button type="button" className="ikon-btn hapus" onClick={() => hapus(b.k)} aria-label={`Hapus Churros ${b.nama} ${b.ukuranLabel}`}><IkonHapus /></button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="laci-kaki">
              <p className="subtotal"><span>Subtotal</span><b>{rupiah(subtotal)}</b></p>
              <p className="muted kecil-teks">Ongkir (jika diantar) dikonfirmasi penjual lewat WhatsApp.</p>
              <button type="button" className="btn utama blok" onClick={() => setLangkah('data')}>Lanjut isi data</button>
            </footer>
          </>
        ))}

        {langkah === 'data' && (
          <form onSubmit={lanjut} noValidate className="form-pesan">
            <div className="field">
              <label htmlFor="f-nama">Nama</label>
              <input id="f-nama" data-f="nama" value={form.nama} onChange={set('nama')} autoComplete="name" required aria-invalid={!!galat.nama} aria-describedby={galat.nama ? 'g-nama' : undefined} />
              <Err k="nama" />
            </div>
            <div className="field">
              <label htmlFor="f-hp">Nomor yang bisa dihubungi</label>
              <input id="f-hp" data-f="hp" type="tel" inputMode="tel" value={form.hp} onChange={set('hp')} autoComplete="tel" placeholder="08xxxxxxxxxx" required aria-invalid={!!galat.hp} aria-describedby={galat.hp ? 'g-hp' : undefined} />
              <Err k="hp" />
            </div>
            <fieldset className="opsi-radio">
              <legend>Pengiriman</legend>
              {[['antar', 'Diantar'], ['ambil', 'Ambil sendiri']].map(([v, l]) => (
                <label key={v} className={form.pengiriman === v ? 'aktif' : ''}>
                  <input type="radio" name="pengiriman" value={v} checked={form.pengiriman === v} onChange={set('pengiriman')} /><span>{l}</span>
                </label>
              ))}
            </fieldset>
            {form.pengiriman === 'antar' && (
              <div className="field">
                <label htmlFor="f-alamat">Alamat lengkap</label>
                <textarea id="f-alamat" data-f="alamat" rows="3" value={form.alamat} onChange={set('alamat')} autoComplete="street-address" required aria-invalid={!!galat.alamat} aria-describedby={galat.alamat ? 'g-alamat' : undefined} />
                <Err k="alamat" />
              </div>
            )}
            <div className="field">
              <label htmlFor="f-catatan">Catatan <small>(opsional)</small></label>
              <textarea id="f-catatan" rows="2" value={form.catatan} onChange={set('catatan')} placeholder="Contoh: saus dipisah, jangan terlalu manis" />
            </div>

            <div className="bayar" role="group" aria-labelledby="judul-bayar">
              <h3 id="judul-bayar">Metode pembayaran</h3>
              {BAYAR.map((g, gi) => (
                <fieldset key={g.grup} className="grup-bayar">
                  <legend>{g.grup}</legend>
                  <div className="pilihan-bayar">
                    {g.metode.map((m, mi) => (
                      <label key={m} className={form.metode === m ? 'aktif' : ''}>
                        <input type="radio" name="metode" value={m} data-f={gi === 0 && mi === 0 ? 'metode' : undefined} checked={form.metode === m} onChange={set('metode')} aria-describedby={galat.metode ? 'g-metode' : undefined} />
                        <span>{m}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
              <Err k="metode" />
              <p className="muted kecil-teks">{INFO_BAYAR}</p>
            </div>

            <footer className="laci-kaki">
              <p className="subtotal"><span>Total pesanan</span><b>{rupiah(subtotal)}</b></p>
              <div className="dua-tombol">
                <button type="button" className="btn kaca" onClick={() => setLangkah('keranjang')}>Kembali</button>
                <button type="submit" className="btn utama"><IkonWa /> Lanjut pembayaran</button>
              </div>
            </footer>
          </form>
        )}

        {langkah === 'selesai' && hasil && (
          <div className="selesai">
            <p className="centang" aria-hidden="true">✓</p>
            <h3>Pesanan {hasil.kode}</h3>
            <p>WhatsApp {TOKO.nama} sudah dibuka dengan rincian pesananmu. <b>Tekan kirim</b> di WhatsApp agar pesanan diproses.</p>
            <a className="btn utama blok" href={hasil.url} target="_blank" rel="noopener noreferrer"><IkonWa /> Buka WhatsApp lagi</a>
            <button type="button" className="btn kaca blok" onClick={selesai}>Sudah terkirim, selesai</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
