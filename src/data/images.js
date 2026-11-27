const f = import.meta.glob('../assets/img/*.webp', { eager: true, query: '?url', import: 'default' });
const u = (n) => f[`../assets/img/${n}.webp`];

const set = (k) => ({
  src: u(`${k}-full`),
  srcSet: `${u(`${k}-480`)} 480w, ${u(`${k}-full`)} 620w`,
  w: 620, h: 622,
});
export const FOTO = {
  original: set('original'), coklat: set('coklat'), matcha: set('matcha'), tiramisu: set('tiramisu'),
  hero: { src: u('hero-800'), srcSet: `${u('hero-480')} 480w, ${u('hero-800')} 800w, ${u('hero-full')} 1024w`, w: 1024, h: 1536 },
};
