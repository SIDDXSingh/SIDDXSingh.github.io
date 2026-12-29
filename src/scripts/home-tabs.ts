const shortcuts = [...document.querySelectorAll<HTMLAnchorElement>('[data-home-tab]')];
const regions = [...document.querySelectorAll<HTMLElement>('[data-section-region]')];
const isHome = document.body.classList.contains('is-home');
let pending = false;

function updateShortcuts() {
  pending = false;
  let active: string | undefined;
  if (isHome) {
    const probe = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 72) + 80;
    active = regions.find((region) => {
      const rect = region.getBoundingClientRect();
      return rect.top <= probe && rect.bottom > probe;
    })?.dataset.sectionRegion;
  } else if (window.location.pathname.startsWith('/work/')) {
    active = 'work';
  }
  shortcuts.forEach((link) => {
    const current = link.dataset.homeTab === active;
    link.classList.toggle('is-active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateShortcuts);
}
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('pageshow', scheduleUpdate);
window.addEventListener('hashchange', scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.body);
updateShortcuts();
