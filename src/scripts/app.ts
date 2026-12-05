import { initNav } from './nav';
import { initForm } from './form';
import { initTheme } from './theme';
import { initProcess } from './process';

initNav();
initForm();
initTheme();
const proc = initProcess();

const root = document.documentElement;
if (root.classList.contains('motion')) {
  import('./motion')
    .then((m) => m.initMotion(proc))
    .catch(() => {
      root.classList.remove('motion', 'intro');
      proc?.setProgress(1);
    });
} else {
  // Zonder animaties: het hele bliksempad staat direct "onder stroom"
  proc?.setProgress(1);
}

// Foto's verder op de pagina alvast op de achtergrond laden zodra de pagina klaar is,
// zodat ze er al staan wanneer de bezoeker ernaartoe scrolt (i.p.v. pas laden bij het scrollen).
const warmImages = () =>
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });
const idle = (cb: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 1500 }) : setTimeout(cb, 300);
if (document.readyState === 'complete') idle(warmImages);
else addEventListener('load', () => idle(warmImages), { once: true });
