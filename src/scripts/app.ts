import { initNav } from './nav';
import { initForm } from './form';
import { initTheme } from './theme';

initNav();
initForm();
initTheme();

const root = document.documentElement;
if (root.classList.contains('motion')) {
  import('./motion')
    .then((m) => m.initMotion())
    .catch(() => root.classList.remove('motion'));
} else {
  // Zonder animaties: alle stappen direct "actief"
  document.querySelectorAll('[data-step]').forEach((s) => s.classList.add('is-active'));
}
