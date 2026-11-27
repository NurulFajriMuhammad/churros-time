import { CartProvider } from './hooks/useCart.jsx';
import { useReveal } from './hooks/effects.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Menu from './components/Menu.jsx';
import Lihat3D from './components/Lihat3D.jsx';
import CaraPesan from './components/CaraPesan.jsx';
import Footer from './components/Footer.jsx';
import CartDialog from './components/CartDialog.jsx';
import { useCart } from './hooks/useCart.jsx';
import TentangChurros from './components/TentangChurros.jsx';

function Isi() {
  useReveal();
  const { pengumuman } = useCart();
  return (
    <>
      <div className="latar" aria-hidden="true"><i className="orb a" /><i className="orb b" /><i className="orb c" /></div>
      <a className="lompat" href="#menu">Lompat ke menu</a>
      <Header />
      <main id="isi">
        <Hero />
        <Marquee />
        <Menu />
        <Lihat3D />
        <TentangChurros />
        <CaraPesan />
      </main>
      <Footer />
      <CartDialog />
      <div className="sr-only" role="status" aria-live="polite">{pengumuman}</div>
    </>
  );
}

export default function App() {
  return <CartProvider><Isi /></CartProvider>;
}
