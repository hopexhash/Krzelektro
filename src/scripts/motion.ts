/**
 * Motion layer — GSAP + ScrollTrigger + SplitText, Lenis smooth scroll.
 * Wordt alleen geladen wanneer de gebruiker geen "reduced motion" heeft ingesteld.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { setScrollTo, setMenuHooks } from './nav';

gsap.registerPlugin(ScrollTrigger, SplitText);

export async function initMotion() {
  const root = document.documentElement;
  const isDesktop = matchMedia('(min-width: 1080px)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  root.classList.add('motion-ready');

  /* ── Smooth scroll ── */
  const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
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

  await document.fonts.ready.catch(() => undefined);

  /* ── Hero intro ── */
  const hero = document.querySelector<HTMLElement>('.hero');
  if (hero) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
    tl.fromTo('.hero__line-in', { yPercent: 105, y: 0 }, { yPercent: 0, duration: 1.25, stagger: 0.09 }, 0)
      .fromTo(
        '[data-hero-frame]',
        { clipPath: 'inset(10% 10% 10% 10% round 32px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.6 },
        0.05,
      )
      .from('[data-parallax-img] img', { scale: 1.25, duration: 2, ease: 'power3.out' }, 0.05)
      .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 0.45)
      .to('.hero [data-mark]', { '--mark-scale': 1, duration: 1, ease: 'power4.inOut' }, 0.75)
      .to('[data-hero-badge], [data-hero-card]', { opacity: 1, scale: 1, duration: 1, stagger: 0.12, ease: 'back.out(1.6)' }, 0.9);

    // Parallax als de hero uit beeld scrolt
    gsap.to('[data-parallax-img]', {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
    if (isDesktop) {
      gsap.to('[data-hero-card]', {
        y: -60,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(['.hero__head', '.hero__body'], {
        y: 80,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'center center', end: 'bottom top', scrub: true },
      });
    }
  }

  /* ── Koppen: regels schuiven omhoog uit een masker ── */
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  });

  /* ── Algemene reveals (gebatcht voor stagger) ── */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => {
      els.forEach((el) => el.classList.add('is-in'));
      gsap.to(els, { opacity: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out', overwrite: true });
    },
  });

  /* ── Beelden die van onder open schuiven ── */
  document.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0 round 32px)', duration: 1.5, ease: 'expo.inOut' });
    if (img) tl.from(img, { scale: 1.3, duration: 1.8, ease: 'expo.out' }, 0.2);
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

  /* ── Over ons: woorden kleuren in tijdens scrollen ── */
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'w' });
    gsap.fromTo(
      split.words,
      { color: '#cfcfca' },
      {
        color: '#151515',
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true },
      },
    );
  });

  /* ── Werkwijze: stroom loopt door de tijdlijn ── */
  const proc = document.querySelector<HTMLElement>('[data-process]');
  if (proc) {
    const steps = [...proc.querySelectorAll<HTMLElement>('[data-step]')];
    proc.style.setProperty('--p', '0');
    ScrollTrigger.create({
      trigger: proc,
      start: 'top 72%',
      end: 'bottom 62%',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        proc.style.setProperty('--p', p.toFixed(4));
        steps.forEach((s, i) => s.classList.toggle('is-active', p >= i / (steps.length - 1) - 0.02));
      },
    });
    gsap.from(steps, {
      opacity: 0,
      y: 40,
      duration: 1,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: proc, start: 'top 85%', once: true },
    });
  }

  /* ── Magnetische knoppen (alleen muis) ── */
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      });
      el.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // Herbereken na het laden van lazy afbeeldingen
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
