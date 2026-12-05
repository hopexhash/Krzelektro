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

// Foto's verder op de pagina direct na het laden op de achtergrond ophalen, zodat ze er
// al staan wanneer de bezoeker ernaartoe scrolt (Safari laadt "lazy" pas heel laat).
// Pas na het laden: de eerste weergave (hero-foto, lettertypes) gaat altijd voor.
const warm = () =>
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });
const idle = (cb: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 800 }) : setTimeout(cb, 200);
if (document.readyState === 'complete') idle(warm);
else addEventListener('load', () => idle(warm), { once: true });
