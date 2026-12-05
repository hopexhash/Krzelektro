import { initNav } from './nav';
import { initForm } from './form';
import { initTheme } from './theme';
import { initProcess } from './process';
import { initMotion } from './motion';

initNav();
initForm();
initTheme();
const proc = initProcess();

const root = document.documentElement;
if (root.classList.contains('motion')) {
  try {
    initMotion(proc);
  } catch {
    root.classList.remove('motion');
    proc?.setProgress(1);
  }
} else {
  // Zonder animaties: het hele bliksempad staat direct "onder stroom"
  proc?.setProgress(1);
}

// Foto's verder op de pagina ruim vóór ze in beeld komen laden (ruim een schermhoogte
// vooruit), zodat ze er staan wanneer de bezoeker ernaartoe scrolt, zonder de eerste
// paginalading te belasten.
const warm = () => {
  const lazy = [...document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')];
  if (!('IntersectionObserver' in window) || !lazy.length) return;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const img = e.target as HTMLImageElement;
        img.loading = 'eager';
        io.unobserve(img);
      }),
    { rootMargin: '120% 0px' },
  );
  lazy.forEach((img) => io.observe(img));
};
// Pas na het laden starten: de eerste weergave (hero-foto, lettertypes) gaat altijd voor.
if (document.readyState === 'complete') warm();
else addEventListener('load', warm, { once: true });
