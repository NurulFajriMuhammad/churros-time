const p = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false };
export const IkonKeranjang = () => <svg {...p}><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>;
export const IkonTutup = () => <svg {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const IkonTambah = () => <svg {...p} width="18" height="18"><path d="M12 5v14M5 12h14" /></svg>;
export const IkonKurang = () => <svg {...p} width="18" height="18"><path d="M5 12h14" /></svg>;
export const IkonHapus = () => <svg {...p} width="18" height="18"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>;
export const IkonWa = () => <svg {...p}><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-1-2z" /></svg>;
export const IkonPutar = ({ kiri }) => <svg {...p}>{kiri ? <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" /> : <path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" />}</svg>;
export const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="16" fill="#2a170d" /><g fill="#ffb347"><rect x="17" y="10" width="9" height="30" rx="4.5" transform="rotate(-14 21 25)" /><rect x="28" y="8" width="9" height="32" rx="4.5" /><rect x="39" y="10" width="9" height="30" rx="4.5" transform="rotate(14 43 25)" /></g><path d="M14 36h36l-4 18H18z" fill="#c8924f" /></svg>
);
