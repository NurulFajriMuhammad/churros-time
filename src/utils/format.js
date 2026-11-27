export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
export const bersih = (s) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
export const nomorValid = (s) => /^(\+62|62|0)8[0-9]{8,12}$/.test(String(s).replace(/[\s-]/g, ''));
