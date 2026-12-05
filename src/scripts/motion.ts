/**
 * Motion layer "Spanning" — GSAP + ScrollTrigger + SplitText, Lenis smooth scroll.
 * Alleen geladen zonder "reduced motion". Bevat:
 *  - openingsanimatie (stroomstoot → KRZ-symbool licht op → doek scheurt open)
 *  - hero-onthulling met inslaande bliksem in de kop
 *  - toonverloop: de pagina vloeit naar zwart bij donkere secties en weer terug
 *  - hoofdstroomdraad die meeloopt met het scrollen
 *  - koppen die "aanstroomen", beelden achter een geel gordijn, bliksempad in de werkwijze
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { setScrollTo, setMenuHooks } from './nav';
import type { ProcessApi } from './process';

gsap.registerPlugin(ScrollTrigger, SplitText);

export async function initMotion(proc: ProcessApi | null) {
  const root = document.documentElement;
  const mq = (q: string) => matchMedia(q).matches;
  root.classList.add('motion-ready');

  /* ── Smooth scroll ── */
  const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  const headerOffset = () => -((document.querySelector('[data-header]') as HTMLElement)?.offsetHeight || 70) - 8;
  setScrollTo((target) =>
    lenis.scrollTo(target as HTMLElement | number, { offset: typeof target === 'number' ? 0 : headerOffset(), duration: 1.4 }),
  );
  setMenuHooks({ onOpen: () => lenis.stop(), onClose: () => lenis.start() });
  if (location.hash.length > 1) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) requestAnimationFrame(() => lenis.scrollTo(t, { offset: headerOffset(), immediate: true }));
  }

  /* ── Openingsanimatie ── */
  let heroDelay = 0.15;
  const intro = document.querySelector<HTMLElement>('[data-intro]');
  if (intro && root.classList.contains('intro')) {
    try {
      sessionStorage.setItem('krz-intro', '1');
    } catch (e) {
      /* privémodus */
    }
    heroDelay = 1.05;
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        root.classList.remove('intro');
        intro.remove();
      },
    });
    tl.to('[data-intro-line]', { scaleX: 1, duration: 0.45, ease: 'power2.in' }, 0)
      .to('[data-intro-stroke] path', { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut', stagger: 0.06 }, 0.2)
      .to('[data-intro-line]', { opacity: 0, duration: 0.2 }, 0.48)
      .fromTo(
        '[data-intro-fill]',
        { opacity: 0 },
        { opacity: 1, duration: 0.18, ease: 'none' },
        0.62,
      )
      .fromTo(
        '[data-intro-mark]',
        { filter: 'drop-shadow(0 0 0px rgba(255,184,0,0))' },
        { filter: 'drop-shadow(0 0 22px rgba(255,184,0,0.9))', duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' },
        0.62,
      )
      .to('[data-intro-word]', { opacity: 1, duration: 0.3 }, 0.5)
      .to('.intro__stage', { opacity: 0, scale: 0.96, duration: 0.25, ease: 'power2.in' }, 0.95)
      .to('[data-intro-a]', { yPercent: -102, duration: 0.8, ease: 'expo.inOut' }, 1.0)
      .to('[data-intro-b]', { yPercent: 102, duration: 0.8, ease: 'expo.inOut' }, 1.0);
    // Nooit laten wachten: klik, toets of scroll versnelt de intro
    const skip = () => tl.timeScale(4);
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, skip, { once: true, passive: true }));
  }

  await document.fonts.ready.catch(() => undefined);

  /* ── Hero ── */
  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero) {
    const frameTo = mq('(min-width: 700px)') ? 'polygon(7% 0, 100% 0, 93% 100%, 0 100%)' : 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
    const from = 'polygon(0 0, 0 0, 0 100%, 0 100%)';
    const tl = gsap.timeline({ delay: heroDelay, onComplete: () => root.classList.add('hero-in') });
    tl.fromTo('.hero__in', { yPercent: 108, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09 }, 0)
      // bliksem slaat in de kop in
      .fromTo('[data-strike] path', { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 0.22, ease: 'power2.in' }, 0.45)
      .to('[data-strike] path', { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.72)
      .fromTo(
        '[data-bolt]',
        { opacity: 0, scale: 1.6, rotate: -8, transformOrigin: '50% 50%' },
        { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.2)' },
        0.64,
      )
      .fromTo(
        '.hero__slab',
        { clipPath: from },
        { clipPath: 'polygon(7% 0, 100% 0, 93% 100%, 0 100%)', duration: 1.1, ease: 'expo.inOut' },
        0.15,
      )
      .fromTo('[data-hero-frame]', { clipPath: from }, { clipPath: frameTo, duration: 1.25, ease: 'expo.inOut' }, 0.28)
      .from('[data-parallax-img] img', { scale: 1.2, duration: 1.8, ease: 'expo.out' }, 0.4)
      .fromTo('[data-hero-fade]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' }, 0.55);

    gsap.to('[data-parallax-img]', {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }

  /* ── Toonverloop: licht → zwart → licht ── */
  const darkSections = [...document.querySelectorAll<HTMLElement>('[data-tone="dark"]')];
  if (darkSections.length) {
    root.classList.add('tone-scrub');
    let last = -1;
    const smooth = (x: number) => x * x * (3 - 2 * x);
    const updateTone = () => {
      const vh = innerHeight;
      let t = 0;
      for (const s of darkSections) {
        const r = s.getBoundingClientRect();
        const enter = (vh * 0.78 - r.top) / (vh * 0.45); // inloop wanneer de sectie binnenkomt
        const leave = (r.bottom - vh * 0.22) / (vh * 0.45); // uitloop wanneer hij vertrekt
        t = Math.max(t, Math.min(1, Math.max(0, enter), Math.max(0, leave)));
      }
      t = smooth(Math.min(1, t));
      if (Math.abs(t - last) > 0.002) {
        last = t;
        root.style.setProperty('--tone', t.toFixed(3));
        const meta = document.getElementById('theme-color');
        if (meta && root.dataset.theme !== 'dark') meta.setAttribute('content', t > 0.5 ? '#0b0b0a' : '#ffffff');
      }
    };
    gsap.ticker.add(updateTone);
    updateTone();
  }

  /* ── Hoofdstroomdraad ── */
  const main = document.querySelector('main');
  if (main) {
    gsap.fromTo(
      main,
      { '--wire': 0 },
      { '--wire': 1, ease: 'none', scrollTrigger: { trigger: main, start: 'top top', end: 'bottom bottom', scrub: 0.4 } },
    );
  }

  /* ── Koppen: regels "stromen" van links naar rechts aan ── */
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.fromTo(
          self.lines,
          { clipPath: 'inset(-10% 100% -10% 0)', x: -24 },
          {
            clipPath: 'inset(-10% 0% -10% 0)',
            x: 0,
            duration: 1.15,
            stagger: 0.12,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          },
        );
      },
    });
  });

  /* ── Algemene reveals ── */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => {
      els.forEach((el) => el.classList.add('is-in'));
      gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out', overwrite: true, clearProps: 'transform' });
    },
  });

  /* ── Beelden: geel gordijn schiet erover en weer weg ── */
  document.querySelectorAll<HTMLElement>('[data-img-reveal]').forEach((el) => {
    const curtain = document.createElement('span');
    curtain.className = 'curtain';
    el.appendChild(curtain);
    const content = [...el.children].filter((c) => c !== curtain);
    const img = el.querySelector('img');
    if (img) img.loading = 'eager';
    const tl = gsap.timeline({ paused: true });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 95%',
      once: true,
      // pas onthullen als de foto echt binnen is (max. 1,2 s wachten)
      onEnter: () => {
        const ready = img && !img.complete ? img.decode().catch(() => {}) : Promise.resolve();
        Promise.race([ready, new Promise((r) => setTimeout(r, 1200))]).then(() => tl.play());
      },
    });
    tl
      .to(curtain, { scaleX: 1, duration: 0.55, ease: 'expo.in' })
      .set(content, { visibility: 'visible' })
      .set(curtain, { transformOrigin: 'right' })
      .to(curtain, { scaleX: 0, duration: 0.75, ease: 'expo.out' })
      .from(el.querySelectorAll('img'), { scale: 1.25, duration: 1.6, ease: 'expo.out' }, '<');
  });

  /* ── Parallax ── */
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax || '10');
    gsap.fromTo(
      el,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  /* ── Over ons: woorden komen "onder spanning" ── */
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
    gsap.fromTo(
      split.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: true },
      },
    );
  });

  /* ── Diensten: zwevend beeld volgt de cursor ── */
  if (mq('(hover: hover) and (min-width: 1080px)')) {
    document.querySelectorAll<HTMLElement>('[data-svc-row]').forEach((row) => {
      const li = row.parentElement as HTMLElement;
      const xTo = gsap.quickTo(li, '--mx', { duration: 0.5, ease: 'power3.out', unit: 'px' } as gsap.QuickToVars);
      const yTo = gsap.quickTo(li, '--my', { duration: 0.5, ease: 'power3.out', unit: 'px' } as gsap.QuickToVars);
      row.addEventListener('pointerenter', (e) => {
        const r = li.getBoundingClientRect();
        gsap.set(li, { '--mx': `${e.clientX - r.left}px`, '--my': `${e.clientY - r.top}px` });
      });
      row.addEventListener('pointermove', (e) => {
        const r = li.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      });
    });
  }

  /* ── Werkwijze: de bliksem loopt door de stappen ── */
  const flow = document.querySelector<HTMLElement>('[data-process]');
  if (flow && proc) {
    proc.setProgress(0);
    ScrollTrigger.create({
      trigger: flow,
      start: 'top 70%',
      end: 'bottom 60%',
      scrub: 0.5,
      onUpdate: (self) => proc.setProgress(self.progress),
    });
  }

  /* ── Belband: grote tekst schuift mee met het scrollen ── */
  const track = document.querySelector<HTMLElement>('[data-band-track]');
  if (track) {
    gsap.fromTo(
      track,
      { xPercent: 0 },
      {
        xPercent: -28,
        ease: 'none',
        scrollTrigger: { trigger: track.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }

  // Herbereken na het laden van lazy afbeeldingen
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
