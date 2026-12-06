/**
 * Motion layer — zonder externe bibliotheek. IntersectionObserver + Web Animations API:
 * alle in-animaties lopen op transform/opacity/clip-path (GPU), zodat scrollen soepel blijft.
 * De hero-intro staat in CSS (Hero.astro) en wacht dus niet op dit script.
 * Wordt alleen gestart wanneer de gebruiker geen "reduced motion" heeft ingesteld.
 */
import type { ProcessApi } from './process';

/* Eén bewegingstaal voor de hele site (gelijk aan --ease-out in global.css). */
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const DUR = 760; // ms — reveals
const RISE = 26; // px — afstand waarover elementen binnenkomen (gelijk aan de CSS-beginstand)
const STAGGER = 90; // ms tussen elementen die samen binnenkomen
const MAX_STAGGER = 5; // nooit langer wachten dan 5 × STAGGER, ook niet bij snel scrollen
const delayFor = (i: number) => Math.min(i, MAX_STAGGER) * STAGGER;

/** Roep cb één keer aan zodra el binnen het venster komt (bottom-offset in % van de hoogte). */
function onEnter(els: Element[], bottomPct: number, cb: (batch: HTMLElement[]) => void) {
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      const batch = entries
        .filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
        .map((e) => e.target as HTMLElement);
      if (!batch.length) return;
      batch.forEach((el) => io.unobserve(el));
      cb(batch);
    },
    { rootMargin: `0px 0px -${bottomPct}% 0px` },
  );
  els.forEach((el) => io.observe(el));
}

/* ── Koppen: woorden in regels verdelen, elke regel schuift omhoog uit een masker ── */
type Token = HTMLElement | 'br';

/** Stap 1 (schrijven): woorden en inline elementen in meetbare spans; <br> = harde overgang. */
function tokenize(el: HTMLElement, original: string) {
  el.innerHTML = original;
  const tokens: Token[] = [];
  const words = new WeakSet<HTMLElement>();
  const frag = document.createDocumentFragment();
  [...el.childNodes].forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      (node.textContent || '').split(/\s+/).forEach((w) => {
        if (!w) return;
        const s = document.createElement('span');
        s.style.display = 'inline-block';
        s.textContent = w;
        words.add(s);
        frag.append(s, ' ');
        tokens.push(s);
      });
    } else if (node.nodeName === 'BR') {
      frag.append(document.createElement('br'));
      tokens.push('br');
    } else if (node instanceof HTMLElement) {
      node.style.display = 'inline-block';
      frag.append(node, ' ');
      tokens.push(node);
    }
  });
  el.textContent = '';
  el.append(frag);
  return { tokens, words };
}

/** Stap 2 (lezen): tokens groeperen per regel op basis van hun positie. */
function measure(tokens: Token[]) {
  const lines: HTMLElement[][] = [];
  let top = -Infinity;
  let forceNew = true;
  tokens.forEach((t) => {
    if (t === 'br') {
      forceNew = true;
      return;
    }
    const y = t.offsetTop;
    if (forceNew || y > top + 2) {
      lines.push([]);
      top = y;
      forceNew = false;
    }
    lines[lines.length - 1].push(t);
  });
  return lines;
}

/** Stap 3 (schrijven): per regel een masker met een binnenste span die kan bewegen. */
function build(el: HTMLElement, lines: HTMLElement[][], words: WeakSet<HTMLElement>) {
  el.textContent = '';
  return lines.map((line) => {
    const outer = document.createElement('span');
    outer.className = 'split-line';
    const inner = document.createElement('span');
    inner.className = 'split-line-in';
    line.forEach((w, i) => {
      if (words.has(w)) {
        inner.append((i ? ' ' : '') + w.textContent);
      } else {
        w.style.display = '';
        inner.append(i ? ' ' : '', w);
      }
    });
    outer.append(inner);
    el.append(outer);
    return inner;
  });
}

/** Alle koppen in drie fasen splitsen: één layout-berekening in plaats van één per kop. */
function splitAll(items: { el: HTMLElement; html: string }[]) {
  const prepared = items.map(({ el, html }) => ({ el, ...tokenize(el, html) }));
  const measured = prepared.map((p) => measure(p.tokens));
  return prepared.map((p, i) => build(p.el, measured[i], p.words));
}

function initSplits() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-split]')];
  if (!els.length) return;
  const state = new Map<HTMLElement, { html: string; lines: HTMLElement[]; done: boolean }>();
  const all = els.map((el) => ({ el, html: el.innerHTML }));
  splitAll(all).forEach((lines, i) => {
    state.set(all[i].el, { html: all[i].html, lines, done: false });
    all[i].el.style.visibility = 'visible';
  });

  // Bij een andere breedte opnieuw verdelen (alleen koppen die nog niet getoond zijn)
  let w = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === w) return;
    w = innerWidth;
    const todo = [...state].filter(([, s]) => !s.done).map(([el, s]) => ({ el, html: s.html }));
    splitAll(todo).forEach((lines, i) => (state.get(todo[i].el)!.lines = lines));
  });

  onEnter(els, 12, (batch) =>
    batch.forEach((el) => {
      const s = state.get(el)!;
      s.done = true;
      const anims = s.lines.map((line, i) =>
        line.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], {
          duration: 850,
          delay: delayFor(i),
          easing: EASE,
          fill: 'backwards',
        }),
      );
      // Daarna de oorspronkelijke opmaak terug, zodat de kop weer vrij meeschaalt.
      // Met een tijdslimiet als vangnet, mocht een browser het einde niet melden.
      let restored = false;
      const restore = () => {
        if (restored) return;
        restored = true;
        el.innerHTML = s.html;
      };
      Promise.all(anims.map((a) => a.finished)).then(restore, restore);
      setTimeout(restore, 850 + delayFor(anims.length) + 300);
    }),
  );
}

/* ── Algemene reveals, per binnenkomende groep met stagger ── */
function initReveals() {
  onEnter([...document.querySelectorAll('[data-reveal]')], 10, (batch) =>
    batch.forEach((el, i) => {
      el.classList.add('is-in');
      el.animate(
        [
          { opacity: 0, transform: `translateY(${RISE}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: DUR, delay: delayFor(i), easing: EASE, fill: 'backwards' },
      );
    }),
  );
}

/* ── Beelden die van onder open schuiven ── */
function initClipReveals() {
  onEnter([...document.querySelectorAll('[data-clip-reveal]')], 2, (batch) =>
    batch.forEach((el) => {
      const from = getComputedStyle(el).clipPath;
      el.classList.add('is-in');
      if (from && from !== 'none') {
        el.animate([{ clipPath: from }, { clipPath: from.replace(/inset\(\s*100%/, 'inset(0%') }], {
          duration: 850,
          easing: EASE,
          fill: 'backwards',
        });
      }
      // Bewust geen zoom op de foto zelf: grote foto's schalen liep schokkerig op iPhone.
    }),
  );
}

/* ── Werkwijze: stroom loopt mee met het scrollen (gedempt), stappen komen binnen ── */
function initProcessFlow(api: ProcessApi | null) {
  const proc = document.querySelector<HTMLElement>('[data-process]');
  if (!proc) return;

  onEnter([...proc.querySelectorAll('[data-step]')], 15, (batch) =>
    batch.forEach((el, i) => {
      el.classList.add('is-in');
      el.animate(
        [
          { opacity: 0, transform: `translateY(${RISE}px)` },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 820, delay: delayFor(i) + Math.min(i, MAX_STAGGER) * 10, easing: EASE, fill: 'backwards' },
      );
    }),
  );

  if (!api) return;
  let target = 0;
  let current = 0;
  let raf = 0;
  let last = 0;
  const measure = () => {
    const r = proc.getBoundingClientRect();
    const vh = innerHeight;
    target = Math.min(1, Math.max(0, (0.72 * vh - r.top) / (r.height + 0.1 * vh)));
  };
  const tick = (t: number) => {
    const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60;
    last = t;
    current += (target - current) * (1 - Math.exp(-dt / 0.18));
    if (Math.abs(target - current) < 0.0005) current = target;
    api.setProgress(current);
    raf = current === target ? 0 : requestAnimationFrame(tick);
    if (!raf) last = 0;
  };
  const onScroll = () => {
    measure();
    if (!raf) raf = requestAnimationFrame(tick);
  };
  // Alleen luisteren zolang de werkwijze (bijna) in beeld is
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        addEventListener('scroll', onScroll, { passive: true });
        onScroll();
      } else {
        removeEventListener('scroll', onScroll);
        onScroll();
      }
    },
    { rootMargin: '25% 0px' },
  ).observe(proc);
}

/* ── Magnetische knoppen (alleen muis) ── */
function initMagnetic() {
  if (!matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, last = 0;
    const tick = (t: number) => {
      const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60;
      last = t;
      const k = 1 - Math.exp(-dt / 0.15);
      x += (tx - x) * k;
      y += (ty - y) * k;
      const settled = Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      if (settled) {
        x = tx;
        y = ty;
      }
      el.style.translate = x || y ? `${x.toFixed(2)}px ${y.toFixed(2)}px` : '';
      raf = settled ? 0 : requestAnimationFrame(tick);
      if (!raf) last = 0;
    };
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      ty = (e.clientY - (r.top + r.height / 2)) * 0.3;
      go();
    });
    el.addEventListener('pointerleave', () => {
      tx = ty = 0;
      go();
    });
  });
}

export function initMotion(api: ProcessApi | null) {
  document.documentElement.classList.add('motion-ready');
  initReveals();
  initClipReveals();
  initProcessFlow(api);
  initMagnetic();
  // Koppen pas splitsen als het lettertype er is (anders kloppen de regels niet)
  const fonts = document.fonts?.ready ?? Promise.resolve();
  fonts.catch(() => undefined).then(initSplits);
}
