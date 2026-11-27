import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { cariMenu, cariUkuran } from '../data/menu';

const KUNCI = 'ct:keranjang:v1';
const Ctx = createContext(null);

function muat() {
  try {
    const a = JSON.parse(localStorage.getItem(KUNCI));
    return Array.isArray(a) ? a.filter((i) => cariMenu(i.id) && cariUkuran(i.ukuran) && i.qty > 0) : [];
  } catch { return []; }
}

function reducer(state, a) {
  switch (a.type) {
    case 'tambah': {
      const k = `${a.id}:${a.ukuran}`;
      return state.some((i) => i.k === k)
        ? state.map((i) => (i.k === k ? { ...i, qty: Math.min(99, i.qty + a.qty) } : i))
        : [...state, { k, id: a.id, ukuran: a.ukuran, qty: a.qty }];
    }
    case 'ubah': return state.map((i) => (i.k === a.k ? { ...i, qty: Math.min(99, a.qty) } : i)).filter((i) => i.qty > 0);
    case 'hapus': return state.filter((i) => i.k !== a.k);
    case 'kosong': return [];
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], muat);
  const [terbuka, setTerbuka] = useState(false);
  const [pengumuman, setPengumuman] = useState('');

  useEffect(() => { try { localStorage.setItem(KUNCI, JSON.stringify(items)); } catch { /* abaikan */ } }, [items]);

  const nilai = useMemo(() => {
    const baris = items.map((i) => {
      const m = cariMenu(i.id), u = cariUkuran(i.ukuran);
      return { ...i, nama: m.nama, ukuranLabel: u.label, isi: u.isi, harga: m.harga[i.ukuran], total: m.harga[i.ukuran] * i.qty };
    });
    return {
      baris,
      jumlah: items.reduce((a, i) => a + i.qty, 0),
      subtotal: baris.reduce((a, b) => a + b.total, 0),
      terbuka, setTerbuka, pengumuman,
      tambah: (id, ukuran, qty = 1) => {
        dispatch({ type: 'tambah', id, ukuran, qty });
        setPengumuman(`Churros ${cariMenu(id).nama} ditambahkan ke keranjang`);
      },
      ubah: (k, qty) => dispatch({ type: 'ubah', k, qty }),
      hapus: (k) => dispatch({ type: 'hapus', k }),
      kosong: () => dispatch({ type: 'kosong' }),
    };
  }, [items, terbuka, pengumuman]);

  return <Ctx.Provider value={nilai}>{children}</Ctx.Provider>;
}
export const useCart = () => useContext(Ctx);
