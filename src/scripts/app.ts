import { initNav } from './nav';
import { initForm } from './form';
import { initTheme } from './theme';
import { initProcess } from './process';
import { initMotion } from './motion';
import { initTracking } from './track';
import { initLang } from './lang';

initNav();
initForm();
initTheme();
initTracking();
initLang();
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

// Foto's verder op de pagina alvast op de achtergrond ophalen, zodat ze er al staan wanneer de
// bezoeker ernaartoe scrolt (Safari laadt "lazy" pas heel laat). Pas bij de eerste scroll/aanraking
// of 3 s na het laden: de eerste weergave (hero, lettertypes, intro) deelt de verbinding met niets.
let warmed = false;
const warm = () => {
  if (warmed) return;
  warmed = true;
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });
};
const onFirstInput = () => warm();
['scroll', 'touchstart', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, onFirstInput, { once: true, passive: true }));
const later = () => setTimeout(warm, 3000);
if (document.readyState === 'complete') later();
else addEventListener('load', later, { once: true });
