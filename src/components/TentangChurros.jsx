const KARTU = [
  { j: 'Asal-usul', t: 'Churros dikenal sebagai jajanan khas Spanyol. Sejarahnya memang masih diperdebatkan: ada yang mengaitkannya dengan para gembala Spanyol, ada pula yang menduga pengaruh youtiao (cakwe) dari Tiongkok yang dibawa pedagang Portugis. Yang pasti, adonan digoreng berbentuk bintang ini sudah lama jadi sarapan dan camilan di Spanyol, Portugal, lalu menyebar ke Amerika Latin.' },
  { j: 'Masuk ke Indonesia', t: 'Tidak ada catatan satu orang atau tokoh tertentu yang mengenalkan churros ke Indonesia. Jajanan ini populer lewat kafe, restoran bergaya Spanyol/Latin, dan para pelaku usaha jajanan kekinian yang menjualnya per cup dengan saus celup. Sekarang ia mudah ditemui di mal, bazar, sampai lapak pinggir jalan.' },
  { j: 'Enaknya dimakan dengan apa?', t: 'Versi klasik Spanyol dicelup ke coklat kental hangat. Di sini pilihannya lebih ramai: saus coklat, matcha, atau tiramisu. Teman minumnya cocok kopi, teh hangat, atau susu. Taburan gula dan kayu manis jadi ciri khas rasa originalnya.' },
  { j: 'Camilan atau makanan berat?', t: 'Churros termasuk camilan manis. Terbuat dari tepung, air, dan sedikit garam lalu digoreng, jadi cukup padat energi tapi tidak mengenyangkan seperti nasi. Satu porsi reguler pas untuk teman santai, porsi besar enak dibagi berdua.' },
  { j: 'Cocok kapan dimakan?', t: 'Di Spanyol, churros lazim untuk sarapan atau merienda (camilan sore) bersama coklat panas. Di Indonesia, ia paling enak sebagai sarapan ringan, teman ngopi sore, atau cemilan malam. Kalau untuk makan siang atau malam, sebaiknya dipadu makanan utama dulu agar tidak kurang gizi.' },
];
export default function TentangChurros() {
  return (
    <section id="tentang" className="bagian" aria-labelledby="judul-tentang">
      <div className="kepala" data-reveal>
        <p className="mapel">Kenalan dengan churros</p>
        <h2 id="judul-tentang">Dari Spanyol, kini jadi jajanan favorit kita</h2>
      </div>
      <ul className="langkah">
        {KARTU.map((k, i) => (
          <li key={k.j} className="kaca-kartu" data-reveal style={{ '--d': `${i * 80}ms` }}>
            <h3>{k.j}</h3><p className="muted">{k.t}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}