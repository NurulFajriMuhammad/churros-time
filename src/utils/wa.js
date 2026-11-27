import { TOKO } from '../data/config';
import { rupiah, bersih } from './format';

export function kodePesanan() {
  const d = new Date();
  const t = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `CT-${t}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export function buatPesan({ kode, baris, subtotal, form }) {
  const antar = form.pengiriman === 'antar';
  return [
    `*PESANAN BARU - ${TOKO.nama}*`,
    `No. pesanan: ${kode}`,
    '',
    '*Pesanan*',
    ...baris.map((b, i) => `${i + 1}. Churros ${b.nama} (${b.ukuranLabel}, ${b.isi}) x${b.qty} = ${rupiah(b.total)}`),
    `Subtotal: *${rupiah(subtotal)}*`,
    '',
    `*Nama:* ${bersih(form.nama)}`,
    `*No. yang bisa dihubungi:* ${bersih(form.hp)}`,
    `*Pengiriman:* ${antar ? 'Diantar (ongkir dikonfirmasi penjual)' : 'Ambil sendiri'}`,
    `*Alamat:* ${antar ? bersih(form.alamat) : '-'}`,
    `*Catatan:* ${bersih(form.catatan) || '-'}`,
    `*Pembayaran:* ${form.metode}`,
  ].join('\n');
}

export const linkWa = (teks) => `https://wa.me/${TOKO.wa}?text=${encodeURIComponent(teks)}`;
