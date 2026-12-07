/** Header state, mobile menu, scroll-spy indicator and sticky mobile call bar. */

type ScrollToFn = (target: HTMLElement | number) => void;

let scrollToImpl: ScrollToFn = (target) => {
  if (typeof target === 'number') window.scrollTo({ top: target });
  else target.scrollIntoView({ block: 'start' });
};
export const setScrollTo = (fn: ScrollToFn) => (scrollToImpl = fn);

let menuHooks: { onOpen?: () => void; onClose?: () => void } = {};
export const setMenuHooks = (h: typeof menuHooks) => (menuHooks = h);

export function initNav() {
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');
  const callbar = document.querySelector<HTMLElement>('[data-callbar]');
  const hero = document.getElementById('top');
  const contact = document.getElementById('contact');
  const footer = document.querySelector<HTMLElement>('footer');
  const heroActions = document.querySelector<HTMLElement>('.hero__actions, .dh__actions');

  /* ── Header scrolled state ── */
  let ticking = false;
  let contactVisible = false;
  let footerVisible = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      if (callbar) {
        // direct zichtbaar (ook in het eerste scherm); alleen verbergen zolang de belknop in de hero
        // zelf in beeld is, en bij contact/footer (die hebben eigen belknoppen)
        let heroBtnInView = false;
        if (heroActions) {
          const r = heroActions.getBoundingClientRect();
          // pas tonen als de bezoeker voorbij de belknoppen in de hero is gescrold
          heroBtnInView = r.bottom > 0;
        }
        const show = !heroBtnInView && !contactVisible && !footerVisible && !root.classList.contains('menu-open');
        callbar.classList.toggle('is-visible', show);
      }
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (contact && callbar) {
    new IntersectionObserver(
      ([entry]) => {
        contactVisible = entry.isIntersecting;
        onScroll();
      },
      { rootMargin: '0px 0px -30% 0px' },
    ).observe(contact);
  }
  if (footer && callbar) {
    new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      onScroll();
    }).observe(footer);
  }

  /* ── Mobile menu ── */
  let open = false;
  const setMenu = (next: boolean) => {
    if (!menu || !toggle) return;
    open = next;
    toggle.setAttribute('aria-expanded', String(next));
    if (menuLabel) menuLabel.textContent = (next ? menuLabel.dataset.closeText : menuLabel.dataset.openText) || '';
    if (next) {
      menu.hidden = false;
      root.classList.add('menu-open');
      menuHooks.onOpen?.();
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      setTimeout(() => menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 350);
    } else {
      menu.classList.remove('is-open');
      root.classList.remove('menu-open');
      menuHooks.onClose?.();
      setTimeout(() => {
        if (!open) menu.hidden = true;
      }, 650);
    }
    onScroll();
  };
  toggle?.addEventListener('click', () => setMenu(!open));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setMenu(false);
      toggle?.focus();
    }
    // Eenvoudige focus-trap binnen menu + toggle
    if (e.key === 'Tab' && open && menu) {
      const items = [toggle, ...menu.querySelectorAll<HTMLElement>('a')].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  window.matchMedia('(min-width: 1080px)').addEventListener('change', (e) => e.matches && open && setMenu(false));

  /* ── In-page anchor links (/#id) ── */
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/#"], a[href^="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname) return; // andere pagina → normale navigatie
    const id = url.hash.slice(1);
    const target = id === 'top' ? 0 : id ? document.getElementById(id) : null;
    if (target === null) return;
    e.preventDefault();
    if (open) setMenu(false);

    // Dienst-kaart → werkzaamheden vooraf invullen
    const service = a.dataset.service;
    if (service) {
      const select = document.querySelector<HTMLSelectElement>('#f-type');
      if (select) select.value = service;
    }
    scrollToImpl(target);
    // geen #anker in de adresbalk, zodat vernieuwen altijd bovenaan begint
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });

  /* ── Scroll-spy + sliding indicator ── */
  const list = document.querySelector<HTMLElement>('[data-nav]');
  const indicator = document.querySelector<HTMLElement>('[data-nav-indicator]');
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  if (!list || !indicator || !links.length) return;

  let active: HTMLAnchorElement | null = null;
  const moveTo = (el: HTMLElement | null) => {
    if (!el) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.width = `${el.offsetWidth}px`;
    indicator.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  const setActive = (id: string) => {
    const next = links.find((l) => l.dataset.navLink === id) || null;
    if (next === active) return;
    active?.classList.remove('is-active');
    active?.removeAttribute('aria-current');
    active = next;
    active?.classList.add('is-active');
    active?.setAttribute('aria-current', 'true');
    moveTo(active);
  };
  links.forEach((l) => {
    l.addEventListener('mouseenter', () => moveTo(l));
    l.addEventListener('focus', () => moveTo(l));
  });
  list.addEventListener('mouseleave', () => moveTo(active));
  window.addEventListener('resize', () => moveTo(active));

  // Subpagina's: het menu-item waarvan het pad overeenkomt blijft gemarkeerd
  if (location.pathname !== '/') {
    const match = links
      .filter((l) => l.pathname !== '/' && (location.pathname === l.pathname || location.pathname.startsWith(l.pathname + '/')))
      .sort((a, b) => b.pathname.length - a.pathname.length)[0];
    if (match) {
      setActive(match.dataset.navLink!);
      match.setAttribute('aria-current', 'page');
    }
    return;
  }
  const ids = links.map((l) => l.dataset.navLink!);
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  if (!sections.length) return;
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
  // Secties zonder eigen nav-item (bv. #vertrouwen) horen bij Home
  const trust = document.getElementById('vertrouwen');
  if (trust) {
    new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setActive('top'),
      { rootMargin: '-45% 0px -50% 0px' },
    ).observe(trust);
  }
  if (window.scrollY < 50) setActive('top');
}
