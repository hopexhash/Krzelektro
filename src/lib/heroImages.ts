/**
 * Achtergrondfoto's van de homepage-hero. Gedeeld door Hero.astro (de <picture>) en
 * Base.astro (de preload in <head>), zodat beide exact dezelfde bestanden gebruiken.
 */
import { getImage } from 'astro:assets';
import busImg from '../assets/images/krz-elektrotechniek-bedrijfsbus.jpg';
import busStaandImg from '../assets/images/krz-elektrotechniek-bedrijfsbus-staand.jpg';

export const HERO_MOBILE = '(max-width: 699px)';
export const HERO_WIDE = '(min-width: 700px)';

const srcset = async (src: ImageMetadata, widths: number[], format: 'avif' | 'webp' | 'jpg', quality = 72) =>
  (await Promise.all(widths.map((w) => getImage({ src, width: w, format, quality }))))
    .map((img, i) => `${img.src} ${widths[i]}w`)
    .join(', ');

const mob = [480, 768, 1080];
const wide = [960, 1400, 1920, 2560];

export async function heroBg() {
  return {
    mobAvif: await srcset(busStaandImg, mob, 'avif', 42),
    mobWebp: await srcset(busStaandImg, mob, 'webp', 58),
    wideAvif: await srcset(busImg, wide, 'avif', 50),
    wideWebp: await srcset(busImg, wide, 'webp'),
    fallback: await getImage({ src: busImg, width: 1920, format: 'jpg', quality: 75 }),
  };
}
