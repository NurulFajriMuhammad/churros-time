import { TOKO } from '../data/config.js';
import { IkonWa } from './Icons.jsx';
export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-nama">{TOKO.nama}</p>
      <p>{TOKO.slogan}.</p>
      <p><a className="btn kaca kecil" href={`https://wa.me/${TOKO.wa}`} rel="noopener noreferrer"><IkonWa /> Chat WhatsApp {TOKO.waTampil}</a></p>
      <p><small>&copy; {new Date().getFullYear()} {TOKO.nama} &mdash; {TOKO.pemilik}</small></p>
    </footer>
  );
}
