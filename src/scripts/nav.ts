const menu = document.querySelector<HTMLDetailsElement>('#mobile-menu');
const header = document.querySelector('.site-header');
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
const sections = [...document.querySelectorAll<HTMLElement>('main section[id], footer[id]')];
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
  if (event.matches && menu) menu.open = false;
});
let pending = false;
function updateNavigation() {
  pending = false;
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
  const probe = (header?.getBoundingClientRect().height ?? 72) + 80;
  const active = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= probe && rect.bottom > probe;
  })?.id;
  links.forEach((link) => link.classList.toggle('is-active', Boolean(active && link.hash === `#${active}`)));
}
window.addEventListener('scroll', () => {
  if (!pending) { pending = true; requestAnimationFrame(updateNavigation); }
}, { passive: true });
updateNavigation();
