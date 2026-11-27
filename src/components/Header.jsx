import { useCart } from '../hooks/useCart.jsx';
import { IkonKeranjang, Logo } from './Icons.jsx';
import { TOKO } from '../data/config.js';

export default function Header() {
  const { jumlah, setTerbuka } = useCart();
  return (
    <header className="topbar">
      <div className="topbar-in">
        <a className="merek" href="#atas" aria-label={`${TOKO.nama}, ke atas halaman`}><Logo /><span>{TOKO.nama}</span></a>
        <nav aria-label="Menu utama" className="nav">
          <a href="#menu">Menu</a><a href="#lihat">Lihat 3D</a><a href="#tentang">Tentang</a><a href="#cara">Cara pesan</a>
        </nav>
        <button type="button" className="tombol-keranjang" onClick={() => setTerbuka(true)}>
          <IkonKeranjang />
          <span className="sr-only sm:not-sr-only">Keranjang</span>
          <span className={`badge-jml ${jumlah ? 'ada' : ''}`} key={jumlah}>{jumlah}<span className="sr-only"> item</span></span>
        </button>
      </div>
    </header>
  );
}
