/**
 * "Licht uit": de bliksemschicht in de hero is een lichtschakelaar.
 * Klik → de schakelaar schuift naar links (uit) of rechts (aan), daarna verspreidt
 * het nieuwe thema zich vloeiend vanuit de schakelaar (View Transitions).
 * De keuze wordt onthouden (localStorage) en vóór de eerste paint toegepast in Base.astro.
 */
const KEY = 'krz-theme';
const COLORS = { light: '#ffffff', dark: '#0c0c0b' };
const SLIDE_MS = 560; // gelijk aan de transform-transition van .hero__pill-bolt

type ViewTransition = { ready: Promise<void>; finished: Promise<void> };
type VTDocument = Document & { startViewTransition?: (cb: () => void) => ViewTransition };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function initTheme() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  if (!buttons.length) return;
  const root = document.documentElement;
  const meta = document.getElementById('theme-color');
  const isDark = () => root.dataset.theme === 'dark';

  const sync = () => {
    const dark = isDark();
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', String(dark));
      b.title = dark ? 'Licht aan' : 'Licht uit';
    });
    meta?.setAttribute('content', dark ? COLORS.dark : COLORS.light);
  };

  const apply = (dark: boolean) => {
    if (dark) root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    root.classList.remove('to-dark', 'to-light');
    try {
      localStorage.setItem(KEY, dark ? 'dark' : 'light');
    } catch {}
    sync();
  };

  sync();
  let busy = false;

  buttons.forEach((btn) =>
    btn.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      const dark = !isDark();
      const doc = document as VTDocument;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      try {
        if (reduce) {
          apply(dark);
          return;
        }
        // 1. de schakelaar schuift om
        root.classList.add(dark ? 'to-dark' : 'to-light');
        await wait(SLIDE_MS);

        if (!doc.startViewTransition) {
          apply(dark);
          return;
        }
        // 2. het nieuwe thema verspreidt zich vanuit de schakelaar
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        root.classList.add('theme-vt');
        const t = doc.startViewTransition(() => {
          root.classList.add('theme-switching');
          apply(dark);
        });
        await t.ready;
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          {
            duration: 800,
            easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          } as KeyframeAnimationOptions,
        );
        await t.finished;
      } catch {
        if (isDark() !== dark) apply(dark);
      } finally {
        root.classList.remove('theme-vt', 'theme-switching', 'to-dark', 'to-light');
        busy = false;
      }
    }),
  );
}
