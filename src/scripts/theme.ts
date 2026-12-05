/**
 * "Licht uit": de bliksemschicht in de hero schakelt tussen licht en donker.
 * Eerst flikkert het licht (als een lamp die uitvalt of aanspringt),
 * daarna verspreidt het nieuwe thema zich vanuit de bliksem.
 * De keuze wordt onthouden (localStorage) en vóór de eerste paint toegepast in Base.astro.
 */
const KEY = 'krz-theme';
const COLORS = { light: '#ffffff', dark: '#0c0c0b' };

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

function flicker(toDark: boolean): Promise<void> {
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = `position:fixed;inset:0;z-index:9999;pointer-events:none;opacity:0;background:${
    toDark ? '#000' : '#fff6d8'
  }`;
  document.body.appendChild(el);
  const frames = toDark
    ? [0, 0.55, 0.05, 0.4, 0, 0.7].map((opacity) => ({ opacity }))
    : [0, 0.45, 0, 0.3, 0.05, 0.2].map((opacity) => ({ opacity }));
  const anim = el.animate(frames, { duration: 420, easing: 'steps(6, end)' });
  return anim.finished.then(
    () => el.remove(),
    () => el.remove(),
  );
}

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
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as VTDocument;

      try {
        if (reduce) {
          apply(dark);
          return;
        }
        await flicker(dark);
        if (!doc.startViewTransition) {
          apply(dark);
          return;
        }
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const t = doc.startViewTransition(() => apply(dark));
        await t.ready;
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
          {
            duration: dark ? 950 : 750,
            easing: dark ? 'cubic-bezier(0.65, 0, 0.35, 1)' : 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          } as KeyframeAnimationOptions,
        );
        await t.finished;
      } catch {
        if (isDark() !== dark) apply(dark);
      } finally {
        busy = false;
      }
    }),
  );
}
