const KATA = ['Original', 'Coklat', 'Matcha', 'Tiramisu', 'Renyah', 'Hangat', 'Saus celup'];
export default function Marquee() {
  const baris = [...KATA, ...KATA];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="jalur">
        {[0, 1].map((n) => <div className="grup" key={n}>{baris.map((k, i) => <span key={i}>{k}<i>✦</i></span>)}</div>)}
      </div>
    </div>
  );
}
