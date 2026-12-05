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
