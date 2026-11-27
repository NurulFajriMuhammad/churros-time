import { useState } from 'react';
import { MENU, UKURAN } from '../data/menu.js';
import { FOTO } from '../data/images.js';
import { rupiah } from '../utils/format.js';
import { useTilt } from '../hooks/effects.js';
import { useCart } from '../hooks/useCart.jsx';
import { IkonKurang, IkonTambah } from './Icons.jsx';

function Kartu({ m, urut }) {
  const [ukuran, setUkuran] = useState(UKURAN[0].id);
  const [qty, setQty] = useState(1);
  const [baru, setBaru] = useState(false);
  const { tambah } = useCart();
  const tilt = useTilt(6);
  const f = FOTO[m.id];
  const kirim = () => { tambah(m.id, ukuran, qty); setQty(1); setBaru(true); setTimeout(() => setBaru(false), 1200); };
  return (
    <article className="kartu" data-reveal style={{ '--d': `${urut * 90}ms` }} ref={tilt}>
      <div className="foto"><img src={f.src} srcSet={f.srcSet} sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw" width={f.w} height={f.h} loading="lazy" decoding="async" alt={`Churros ${m.nama} dengan ${m.topping.toLowerCase()} di cup kertas`} /></div>
      <div className="kartu-isi">
        <p className="mapel" style={{ color: m.warna }}>{m.topping}</p>
        <h3>Churros {m.nama}</h3>
        <p className="muted">{m.deskripsi}</p>
        <fieldset className="ukuran">
          <legend>Ukuran Churros {m.nama}</legend>
          {UKURAN.map((u) => (
            <label key={u.id} className={ukuran === u.id ? 'aktif' : ''}>
              <input type="radio" name={`ukuran-${m.id}`} value={u.id} checked={ukuran === u.id} onChange={() => setUkuran(u.id)} />
              <span>{u.label} <small>{u.isi}</small></span>
            </label>
          ))}
        </fieldset>
        <div className="baris-beli">
          <p className="harga" aria-live="polite">{rupiah(m.harga[ukuran] * qty)}</p>
          <div className="stepper" role="group" aria-label={`Jumlah Churros ${m.nama}`}>
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" disabled={qty <= 1}><IkonKurang /></button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Tambah jumlah"><IkonTambah /></button>
          </div>
        </div>
        <button type="button" className={`btn utama blok ${baru ? 'sukses' : ''}`} onClick={kirim}>{baru ? '✓ Masuk keranjang' : 'Tambah ke keranjang'}</button>
      </div>
    </article>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="bagian" aria-labelledby="judul-menu">
      <div className="kepala" data-reveal>
        <p className="mapel">Menu</p>
        <h2 id="judul-menu">Pilih varian favoritmu</h2>
        <p className="muted">Setiap porsi disajikan dengan saus celup sesuai variannya.</p>
      </div>
      <div className="grid-menu">{MENU.map((m, i) => <Kartu key={m.id} m={m} urut={i} />)}</div>
    </section>
  );
}
