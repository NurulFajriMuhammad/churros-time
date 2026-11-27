import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MENU } from '../data/menu.js';
import { FOTO } from '../data/images.js';

const Viewer = lazy(() => import('./Viewer3D.jsx'));

export default function Lihat3D() {
  const [muat, setMuat] = useState(false);
  const [id, setId] = useState('original');
  const ref = useRef(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setMuat(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setMuat(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const m = MENU.find((x) => x.id === id);
  return (
    <section id="lihat" className="bagian" aria-labelledby="judul-3d" ref={ref}>
      <div className="kepala" data-reveal>
        <p className="mapel">Lihat dari dekat</p>
        <h2 id="judul-3d">Putar churros-nya dalam 3D</h2>
        <p className="muted">Seret untuk memutar. Ganti varian untuk melihat warna dan sausnya.</p>
      </div>
      <div className="panggung" data-reveal>
        <div className="kanvas-wrap">
          {muat ? (
            <Suspense fallback={<p className="memuat">Memuat tampilan 3D…</p>}>
              <Viewer varian={m} />
            </Suspense>
          ) : <p className="memuat">Memuat tampilan 3D…</p>}
        </div>
        <fieldset className="pilih-varian">
          <legend>Varian yang ditampilkan</legend>
          {MENU.map((x) => (
            <label key={x.id} className={id === x.id ? 'aktif' : ''}>
              <input type="radio" name="varian3d" value={x.id} checked={id === x.id} onChange={() => setId(x.id)} />
              <span><i style={{ background: x.warna }} aria-hidden="true" />{x.nama}</span>
            </label>
          ))}
        </fieldset>
        <noscript><img src={FOTO.original.src} alt="Churros Original" /></noscript>
      </div>
    </section>
  );
}
