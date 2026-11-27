import { useEffect, useRef } from 'react';

const kurangiGerak = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Menambah kelas .tampil saat elemen [data-reveal] masuk layar. */
export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')];
    if (kurangiGerak() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('tampil')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('tampil'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** Efek miring 3D mengikuti kursor (hanya mouse). */
export function useTilt(maks = 8) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || kurangiGerak()) return;
    const gerak = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * maks * 2}deg`);
      el.style.setProperty('--rx', `${-y * maks * 2}deg`);
      el.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
      el.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
    };
    const reset = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    el.addEventListener('pointermove', gerak);
    el.addEventListener('pointerleave', reset);
    return () => { el.removeEventListener('pointermove', gerak); el.removeEventListener('pointerleave', reset); };
  }, [maks]);
  return ref;
}
