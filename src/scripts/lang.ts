/**
 * Taalvoorkeur — nooit automatisch doorsturen.
 * - Klikt de bezoeker op NL/EN, dan wordt die keuze onthouden (localStorage 'krz-lang').
 * - Geen pop-up of melding over andere talen: wisselen kan via de NL/EN-knop in de balk en het menu.
 */
type Lang = 'nl' | 'en';
const KEY = 'krz-lang';

const get = (k: string, s: Storage = localStorage) => {
  try { return s.getItem(k); } catch { return null; }
};
const set = (k: string, v: string, s: Storage = localStorage) => {
  try { s.setItem(k, v); } catch { /* privémodus */ }
};

export function initLang() {
  const page: Lang = document.documentElement.lang === 'en' ? 'en' : 'nl';

  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-lang-switch]');
    if (!a) return;
    const to: Lang = a.dataset.langSwitch === 'en' ? 'en' : 'nl';
    set(KEY, to);
    // Taalwissel met korte overgang: scherm wordt donker, de nieuwe pagina opent met het
    // beeldmerk en de taalnaam (Splash.astro). Niet bij reduced motion of nieuw-tabblad-klikken.
    const plain = !(e as MouseEvent).metaKey && !(e as MouseEvent).ctrlKey && !(e as MouseEvent).shiftKey && (e as MouseEvent).button === 0;
    const motion = document.documentElement.classList.contains('motion');
    if (to === page || !plain || !motion) return;
    e.preventDefault();
    set('krz-langswitch', to, sessionStorage);
    const cover = document.createElement('div');
    cover.className = 'langcover';
    cover.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cover);
    setTimeout(() => location.assign(a.href), 220);
  });
  // Terug via de knop 'vorige': pagina komt uit de cache, dus het donkere scherm weghalen
  window.addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) document.querySelectorAll('.langcover').forEach((el) => el.remove());
  });
}
