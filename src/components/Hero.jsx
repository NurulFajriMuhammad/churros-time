import { FOTO } from '../data/images.js';
import { MENU, UKURAN } from '../data/menu.js';
import { rupiah } from '../utils/format.js';
import { useTilt } from '../hooks/effects.js';
import { TOKO } from '../data/config.js';

export default function Hero() {
  const tilt = useTilt(7);
  const termurah = Math.min(...MENU.map((m) => m.harga[UKURAN[0].id]));
  return (
    <section className="hero" id="atas" aria-labelledby="judul-hero">
      <div className="hero-teks">
        <p className="lencana">Fresh digoreng · Renyah di luar, lembut di dalam</p>
        <h1 id="judul-hero">Churros <em>renyah</em>, dicocol saus favoritmu.</h1>
        {/* <p className="lead">Pilih Original, Coklat, Matcha, atau Tiramisu. Isi keranjang, lanjut pembayaran, dan pesananmu langsung terkirim ke WhatsApp {TOKO.nama}.</p> */}
        <p className="lead">Churros adalah jajanan goreng khas Spanyol yang renyah di luar dan lembut di dalam. Pilih Original, Coklat, Matcha, atau Tiramisu, isi keranjang, dan pesananmu langsung terkirim ke WhatsApp {TOKO.nama}.</p>
        <div className="aksi-hero">
          <a className="btn utama" href="#menu">Pesan sekarang</a>
          <a className="btn kaca" href="#lihat">Lihat dalam 3D</a>
        </div>
        <ul className="fakta">
          <li><b>4</b> varian saus</li>
          <li><b>{rupiah(termurah)}</b> mulai dari</li>
          <li><b>1 klik</b> ke WhatsApp</li>
        </ul>
      </div>
      <div className="hero-foto" ref={tilt}>
        <div className="bingkai">
          <img src={FOTO.hero.src} srcSet={FOTO.hero.srcSet} sizes="(min-width:1024px) 440px, 80vw" width={FOTO.hero.w} height={FOTO.hero.h} alt="Satu cup kertas berisi churros berlapis gula kayu manis dengan saus coklat" fetchPriority="high" decoding="async" />
        </div>
        <span className="chip c1" aria-hidden="true">Renyah banget</span>
        <span className="chip c2" aria-hidden="true">Saus celup</span>
        <span className="chip c3" aria-hidden="true">Baru digoreng</span>
      </div>
    </section>
  );
}
