import { useEffect, useRef, useState } from 'react';
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Shape, ExtrudeGeometry, MeshStandardMaterial,
  CylinderGeometry, Mesh, HemisphereLight, DirectionalLight, CanvasTexture, RepeatWrapping,
  SRGBColorSpace, DoubleSide, PlaneGeometry, CircleGeometry,
} from 'three';
import { IkonPutar } from './Icons.jsx';

// Warna per varian: [adonan, bintik, saus]
const WARNA = {
  original: ['#e2953a', '#fff1cf', '#c98a3a'],
  coklat: ['#6a331f', '#a7623f', '#3a1a10'],
  matcha: ['#87a24f', '#dfe8b8', '#6f8a3d'],
  tiramisu: ['#d2a56a', '#5a3320', '#f1dcae'],
};

function teksturSugar(dasar, bintik) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = dasar; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    x.fillStyle = bintik; x.globalAlpha = 0.25 + Math.random() * 0.6;
    const r = 0.6 + Math.random() * 1.3;
    x.beginPath(); x.arc(Math.random() * 256, Math.random() * 256, r, 0, 6.283); x.fill();
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(2, 6); t.colorSpace = SRGBColorSpace;
  return t;
}

function bentukBintang() {
  const n = 8, ro = 0.24, ri = 0.15, s = new Shape();
  const p = (i, r) => [Math.cos((i * Math.PI) / n) * r, Math.sin((i * Math.PI) / n) * r];
  s.moveTo(...p(0, ri));
  for (let k = 0; k < n; k++) {
    const tip = p(k * 2 + 1, ro * 1.12), next = p(k * 2 + 2, ri);
    s.quadraticCurveTo(tip[0], tip[1], next[0], next[1]);
  }
  return s;
}

export default function Viewer3D({ varian }) {
  const wrap = useRef(null);
  const api = useRef(null);
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    let renderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
    catch { setGagal(true); return; }
    const dpr = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new Scene();
    const cam = new PerspectiveCamera(32, 1, 0.1, 50);
    cam.position.set(0, 1.9, 7.0); cam.lookAt(0, 0.95, 0);
    scene.add(new HemisphereLight(0xfff1dd, 0x3a2412, 1.05));
    const key = new DirectionalLight(0xffe2b8, 2.6); key.position.set(3, 5, 4); scene.add(key);
    const rim = new DirectionalLight(0xff8a3d, 1.6); rim.position.set(-4, 2, -3); scene.add(rim);

    const grup = new Group(); scene.add(grup);
    const geo = new ExtrudeGeometry(bentukBintang(), { depth: 1.8, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 4, curveSegments: 6 });
    geo.center(); geo.rotateX(Math.PI / 2);
    const matChurro = new MeshStandardMaterial({ roughness: 0.85, metalness: 0 });

    const bundle = new Group(); grup.add(bundle);
    const susunan = [[0, 0, 0, 0.26], [0.34, 0.05, 0.05, 0.1], [-0.34, -0.05, 0.1, -0.12], [0.1, -0.3, -0.1, 0.18], [-0.12, 0.3, -0.14, -0.2], [0.3, 0.32, 0.2, 0.12]];
    susunan.forEach(([x, z, y, tilt], i) => {
      const m = new Mesh(geo, matChurro);
      m.position.set(x * 1.05, 1.05 + y, z * 1.05);
      m.rotation.set(tilt * (z >= 0 ? 1 : -1) * 0.5, i * 0.7, tilt);
      bundle.add(m);
    });

    const matCup = new MeshStandardMaterial({ color: 0xc8924f, roughness: 0.9, side: DoubleSide });
    const cup = new Mesh(new CylinderGeometry(0.95, 0.72, 1.15, 48, 1, true), matCup); cup.position.y = 0.1; grup.add(cup);
    const dasarCup = new Mesh(new CircleGeometry(0.72, 48), matCup); dasarCup.rotation.x = Math.PI / 2; dasarCup.position.y = -0.47; grup.add(dasarCup);

    const matSaus = new MeshStandardMaterial({ roughness: 0.35, metalness: 0.05 });
    const matCangkir = new MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.28, roughness: 0.1 });
    const dip = new Group(); dip.position.set(1.55, -0.25, 0.8); grup.add(dip);
    dip.add(new Mesh(new CylinderGeometry(0.46, 0.38, 0.5, 40, 1, true), matCangkir));
    const saus = new Mesh(new CylinderGeometry(0.42, 0.37, 0.4, 40), matSaus); saus.position.y = -0.02; dip.add(saus);
    const alas = new Mesh(new PlaneGeometry(9, 9), new MeshStandardMaterial({ color: 0x120a06, roughness: 1, transparent: true, opacity: 0 }));
    scene.add(alas);

    let tekstur = null;
    const terapkan = (v) => {
      const [dasar, bintik, sausWarna] = WARNA[v] || WARNA.original;
      tekstur?.dispose();
      tekstur = teksturSugar(dasar, bintik);
      matChurro.map = tekstur; matChurro.bumpMap = tekstur; matChurro.bumpScale = 1.6; matChurro.needsUpdate = true;
      matSaus.color.set(sausWarna);
    };
    terapkan(varian.id);

    const state = { rot: 0.5, vel: 0.35, tarik: false, x: 0, terlihat: true, jalan: true };
    const ukur = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < 520 ? 9.2 : 7.0; cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(ukur); ro.observe(el); ukur();

    const turun = (e) => { state.tarik = true; state.x = e.clientX; renderer.domElement.setPointerCapture?.(e.pointerId); };
    const gerak = (e) => { if (!state.tarik) return; state.rot += (e.clientX - state.x) * 0.01; state.x = e.clientX; };
    const naik = () => { state.tarik = false; };
    const cv = renderer.domElement;
    cv.style.touchAction = 'pan-y'; cv.style.cursor = 'grab';
    cv.addEventListener('pointerdown', turun); cv.addEventListener('pointermove', gerak);
    cv.addEventListener('pointerup', naik); cv.addEventListener('pointercancel', naik);

    const io = new IntersectionObserver(([e]) => { state.terlihat = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(el);
    const kurang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = performance.now(), raf;
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!state.terlihat || document.hidden) return;
      if (!state.tarik && !kurang) state.rot += state.vel * dt;
      grup.rotation.y = state.rot;
      grup.position.y = Math.sin(t / 900) * (kurang ? 0 : 0.06);
      renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(loop);

    api.current = {
      terapkan, putar: (d) => { state.rot += d; },
    };
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      cv.removeEventListener('pointerdown', turun); cv.removeEventListener('pointermove', gerak);
      cv.removeEventListener('pointerup', naik); cv.removeEventListener('pointercancel', naik);
      tekstur?.dispose(); geo.dispose(); renderer.dispose(); cv.remove();
    };
  }, []);

  useEffect(() => { api.current?.terapkan(varian.id); }, [varian.id]);

  if (gagal) return <p className="memuat">Perangkat ini belum mendukung tampilan 3D.</p>;
  return (
    <div className="viewer">
      <div ref={wrap} className="viewer-kanvas" role="img" aria-label={`Model 3D churros ${varian.nama} dalam cup dengan saus celup, bisa diputar`} />
      <div className="kontrol-putar">
        <button type="button" className="ikon-btn" onClick={() => api.current?.putar(-0.5)} aria-label="Putar ke kiri"><IkonPutar kiri /></button>
        <button type="button" className="ikon-btn" onClick={() => api.current?.putar(0.5)} aria-label="Putar ke kanan"><IkonPutar /></button>
      </div>
    </div>
  );
}
