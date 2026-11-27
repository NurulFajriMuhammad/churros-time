// Harga contoh — silakan ganti sesuai harga sebenarnya.
export const UKURAN = [
  { id: 'reguler', label: 'Reguler', isi: '6 pcs' },
  { id: 'besar', label: 'Besar', isi: '10 pcs' },
];

export const MENU = [
  { id: 'original', nama: 'Original', topping: 'Gula kayu manis + saus karamel', deskripsi: 'Klasik renyah berbalut gula kayu manis, dicocol saus karamel yang manis legit.', harga: { reguler: 15000, besar: 24000 }, warna: '#e0993a' },
  { id: 'coklat', nama: 'Coklat', topping: 'Bubuk coklat + saus coklat', deskripsi: 'Adonan coklat pekat dengan saus coklat lumer untuk pencinta cokelat sejati.', harga: { reguler: 18000, besar: 28000 }, warna: '#6b3320' },
  { id: 'matcha', nama: 'Matcha', topping: 'Bubuk matcha + saus matcha', deskripsi: 'Aroma teh hijau yang lembut, berpadu saus matcha creamy sedikit pahit manis.', harga: { reguler: 20000, besar: 31000 }, warna: '#86a14f' },
  { id: 'tiramisu', nama: 'Tiramisu', topping: 'Taburan cocoa + saus krim tiramisu', deskripsi: 'Taburan cocoa ala tiramisu dengan saus krim kopi yang lembut dan wangi.', harga: { reguler: 20000, besar: 31000 }, warna: '#c79a63' },
];

export const cariMenu = (id) => MENU.find((m) => m.id === id);
export const cariUkuran = (id) => UKURAN.find((u) => u.id === id);
