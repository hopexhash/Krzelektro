/**
 * Motion layer — GSAP + ScrollTrigger + SplitText. Rustig: alleen eenmalige in-animaties,
 * geen scroll-gekoppelde parallax (behalve het bliksempad in de werkwijze).
 * Wordt alleen geladen wanneer de gebruiker geen "reduced motion" heeft ingesteld.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProcessApi } from './process';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export async function initMotion(api: ProcessApi | null) {
  const root = document.documentElement;
  const finePointer = matchMedia('(pointer: fine)').matches;
  root.classList.add('motion-ready');

  // Native scroll (geen scroll-kaping): het soepelst op telefoons. Geen herberekening bij
  // het in- en uitklappen van de adresbalk op iOS, dat gaf schokjes.
  ScrollTrigger.config({ ignoreMobileResize: true });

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
    if (img) img.loading = 'eager';
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 98%', once: true } });
    tl.to(el, { clipPath: 'inset(0% 0 0 0 round 32px)', duration: 0.85, ease: 'expo.out' });
    if (img) tl.from(img, { scale: 1.15, duration: 1.2, ease: 'expo.out' }, 0);
  });

  /* ── Werkwijze: stroom loopt door de tijdlijn ── */
  const proc = document.querySelector<HTMLElement>('[data-process]');
  if (proc) {
    const steps = [...proc.querySelectorAll<HTMLElement>('[data-step]')];
    ScrollTrigger.create({
      trigger: proc,
      start: 'top 72%',
      end: 'bottom 62%',
      scrub: 0.6,
      onUpdate: (self) => api?.setProgress(self.progress),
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
