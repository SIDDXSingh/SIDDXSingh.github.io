const MOBILE_QUERY = '(max-width: 1023px)';
const TAB_IDS = ['home', 'work', 'reliability', 'experience', 'skills', 'lab', 'contact'] as const;

type TabId = (typeof TAB_IDS)[number];

const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-home-tab]')];
const panels = [...document.querySelectorAll<HTMLElement>('[data-home-panel]')];

function isHomePage() {
  return document.body.classList.contains('is-home') && tabs.length > 0;
}

function pinMobileTop() {
  if (!isHomePage() || !isMobile()) return;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function syncSectionIds() {
  if (!isHomePage()) return;
  TAB_IDS.forEach((id) => {
    if (id === 'home') return;
    const target =
      document.getElementById(id) ??
      document.querySelector<HTMLElement>(`[data-section-id="${id}"]`);
    if (!target) return;
    if (isMobile()) {
      target.dataset.sectionId = id;
      target.removeAttribute('id');
    } else if (target.dataset.sectionId) {
      target.id = target.dataset.sectionId;
    }
  });
}

function isMobile() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function isTabId(value: string): value is TabId {
  return TAB_IDS.includes(value as TabId);
}

function tabFromHash(hash: string): TabId {
  const id = hash.replace(/^#/, '');
  return isTabId(id) ? id : 'home';
}

function setActiveTab(id: TabId, updateHash: boolean) {
  if (!isHomePage()) return;

  document.body.dataset.homeTab = id;

  tabs.forEach((tab) => {
    const active = tab.dataset.homeTab === id;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active && isMobile()) {
      tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  });

  panels.forEach((panel) => {
    const active = panel.dataset.homePanel === id;
    panel.classList.toggle('is-active', active);
    panel.hidden = isMobile() ? !active : false;
  });

  if (updateHash) {
    const nextHash = id === 'home' ? '' : `#${id}`;
    const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
    history.replaceState(null, '', nextUrl);
  }

  pinMobileTop();
  requestAnimationFrame(pinMobileTop);
}

function activateFromLocation(updateHash = false) {
  if (!isHomePage()) return;
  syncSectionIds();
  if (!isMobile()) {
    panels.forEach((panel) => {
      panel.hidden = false;
      panel.classList.add('is-active');
    });
    return;
  }
  setActiveTab(tabFromHash(window.location.hash), updateHash);
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.homeTab;
    if (!id || !isTabId(id)) return;
    setActiveTab(id, true);
  });
});

document.addEventListener('click', (event) => {
  if (!isHomePage() || !isMobile()) return;
  const link = (event.target as HTMLElement | null)?.closest('a');
  if (!link) return;
  const href = link.getAttribute('href') ?? '';
  const hashMatch = href.match(/^(?:\/)?#([a-z]+)$/);
  if (!hashMatch) return;
  const id = hashMatch[1];
  if (!isTabId(id) && id !== 'home') return;
  event.preventDefault();
  setActiveTab(isTabId(id) ? id : 'home', true);
});

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('hashchange', () => activateFromLocation());
window.addEventListener('load', pinMobileTop);
window.matchMedia(MOBILE_QUERY).addEventListener('change', () => activateFromLocation());

activateFromLocation();
pinMobileTop();
window.setTimeout(pinMobileTop, 50);
window.setTimeout(pinMobileTop, 200);
