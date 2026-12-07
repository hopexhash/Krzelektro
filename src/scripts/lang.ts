/**
 * Taalvoorkeur — nooit automatisch doorsturen.
 * - Klikt de bezoeker op NL/EN, dan wordt die keuze onthouden (localStorage 'krz-lang').
 * - Komt iemand met een andere opgeslagen voorkeur op een pagina die ook in die taal bestaat,
 *   dan verschijnt een kleine, wegklikbare melding met een link. Hetzelfde eenmalig voor bezoekers
 *   zonder voorkeur wiens browser geen Nederlands maar wel Engels aangeeft, op een Nederlandse pagina.
 * - Zoekmachines zien deze melding niet (gemaakt met JavaScript na het laden, niet in de HTML).
 */
type Lang = 'nl' | 'en';
const KEY = 'krz-lang';

const TEXT: Record<Lang, { msg: string; go: string; close: string }> = {
  en: { msg: 'This page is also available in English.', go: 'View in English', close: 'Close' },
  nl: { msg: 'Deze pagina is ook in het Nederlands beschikbaar.', go: 'Bekijk in het Nederlands', close: 'Sluiten' },
};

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
    if (a) set(KEY, a.dataset.langSwitch === 'en' ? 'en' : 'nl');
  });

  const stored = get(KEY) as Lang | null;
  let suggest: Lang | null = null;
  if (stored && stored !== page) suggest = stored;
  else if (!stored && page === 'nl') {
    const langs = (navigator.languages || [navigator.language]).map((l) => l.toLowerCase());
    if (!langs.some((l) => l.startsWith('nl')) && langs.some((l) => l.startsWith('en'))) suggest = 'en';
  }
  if (!suggest || get('krz-lang-hint', sessionStorage)) return;

  const alt = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${suggest === 'en' ? 'en-NL' : 'nl-NL'}"]`);
  if (!alt) return;
  const url = new URL(alt.href);
  const t = TEXT[suggest];

  const box = document.createElement('div');
  box.className = 'langhint';
  box.setAttribute('role', 'status');
  box.lang = suggest;
  box.innerHTML = `<p class="langhint__msg"></p><a class="langhint__go" data-lang-switch="${suggest}" hreflang="${suggest}"></a><button type="button" class="langhint__x"><span aria-hidden="true">×</span></button>`;
  box.querySelector('.langhint__msg')!.textContent = t.msg;
  const go = box.querySelector<HTMLAnchorElement>('.langhint__go')!;
  go.textContent = t.go;
  go.href = url.pathname + location.hash;
  const x = box.querySelector<HTMLButtonElement>('.langhint__x')!;
  x.setAttribute('aria-label', t.close);
  x.addEventListener('click', () => {
    set('krz-lang-hint', '1', sessionStorage);
    if (!stored) set(KEY, page); // bewust gekozen om te blijven
    box.remove();
  });
  setTimeout(() => document.body.appendChild(box), 1200);
}
