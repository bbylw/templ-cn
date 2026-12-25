export function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!items.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );

  items.forEach((item) => observer.observe(item));

  window.setTimeout(() => {
    items.forEach((item) => item.classList.add('is-in'));
  }, 2600);
}

export function initNavState(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a'));
  const sections = links
    .map((link) => ({ link, section: document.querySelector<HTMLElement>(link.hash) }))
    .filter((entry): entry is { link: HTMLAnchorElement; section: HTMLElement } => Boolean(entry.section));

  if (!sections.length) return;

  let frame = 0;
  const update = (): void => {
    frame = 0;
    const marker = window.scrollY + window.innerHeight * 0.32;
    let current: HTMLAnchorElement | null = null;
    for (const entry of sections) {
      if (entry.section.offsetTop <= marker) current = entry.link;
    }
    sections.forEach((entry) => entry.link.classList.toggle('is-current', entry.link === current));
  };

  const request = (): void => {
    if (frame) return;
    frame = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}
