import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { MENU, UKURAN } from './src/data/menu.js';
import { TOKO } from './src/data/config.js';

// Menyisipkan data terstruktur (JSON-LD) ke index.html saat build, diambil dari data menu.
function jsonLd() {
  return {
    name: 'json-ld',
    transformIndexHtml(html) {
      const data = {
        '@context': 'https://schema.org',
        '@type': 'FoodEstablishment',
        name: TOKO.nama,
        description: TOKO.deskripsi,
        servesCuisine: 'Churros',
        telephone: `+${TOKO.wa}`,
        priceRange: 'Rp15.000 - Rp30.000',
        hasMenu: {
          '@type': 'Menu',
          hasMenuSection: [{
            '@type': 'MenuSection',
            name: 'Churros',
            hasMenuItem: MENU.map((m) => ({
              '@type': 'MenuItem',
              name: `Churros ${m.nama}`,
              description: m.deskripsi,
              offers: { '@type': 'Offer', price: String(m.harga[UKURAN[0].id]), priceCurrency: 'IDR' },
            })),
          }],
        },
      };
      return html.replace('<!--JSONLD-->', `<script type="application/ld+json">${JSON.stringify(data)}</script>`);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), jsonLd()],
  build: { target: 'es2020', chunkSizeWarningLimit: 700 },
});
