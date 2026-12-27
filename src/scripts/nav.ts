const toggle = document.getElementById('nav-toggle');
const panel = document.getElementById('mobile-nav');
const header = document.querySelector('.site-header');
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]');

function setOpen(open: boolean) {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
  panel.hidden = !open;
  document.body.classList.toggle('overflow-hidden', open);
}

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  setOpen(open);
});

panel?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setOpen(false);
});

const onScroll = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const sectionIds = ['work', 'reliability', 'experience', 'skills', 'contact'];
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => Boolean(el));

if (sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible?.target.id) return;
      links.forEach((link) => {
        const href = link.getAttribute('href') ?? '';
        link.classList.toggle('is-active', href.endsWith(`#${visible.target.id}`));
      });
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] },
  );
  sections.forEach((section) => observer.observe(section));
}