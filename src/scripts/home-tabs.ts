const MOBILE_QUERY = '(max-width: 1023px)';
const TAB_IDS = ['home', 'work', 'reliability', 'experience', 'skills', 'lab', 'contact'] as const;

type TabId = (typeof TAB_IDS)[number];

const tabs = [...document.querySelectorAll<HTMLElement>('[data-home-tab]')];
const panels = [...document.querySelectorAll<HTMLElement>('[data-home-panel]')];

function isHomePage() {
  return document.body.classList.contains('is-home');
}

function hasMobileTabs() {
  return tabs.length > 0 && document.body.classList.contains('has-mobile-tabs');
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

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith('/work')) return 'work';
  if (pathname.startsWith('/lab')) return 'lab';
  if (pathname === '/resume') return 'experience';
  return 'home';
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

function highlightTab(id: TabId) {
  if (!hasMobileTabs()) return;

  document.body.dataset.homeTab = id;

  tabs.forEach((tab) => {
    const active = tab.dataset.homeTab === id;
    tab.classList.toggle('is-active', active);
    if (tab.hasAttribute('data-home-tab-link')) {
      tab.setAttribute('aria-selected', String(active));
    }
    if (active) {
      tab.setAttribute('aria-current', 'page');
    } else {
      tab.removeAttribute('aria-current');
    }
  });
}

function setActiveTab(id: TabId, updateHash: boolean) {
  if (!isHomePage() || !isMobile()) return;

  highlightTab(id);

  panels.forEach((panel) => {
    const active = panel.dataset.homePanel === id;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });

  if (updateHash) {
    const nextHash = id === 'home' ? '' : `#${id}`;
    const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
    history.replaceState(null, '', nextUrl);
  }

  pinMobileTop();
  requestAnimationFrame(pinMobileTop);
}

function activateFromLocation() {
  if (!hasMobileTabs()) return;

  syncSectionIds();

  if (!isMobile()) {
    if (isHomePage()) {
      panels.forEach((panel) => {
        panel.hidden = false;
        panel.classList.add('is-active');
      });
    }
    return;
  }

  if (isHomePage()) {
    setActiveTab(tabFromHash(window.location.hash), false);
    return;
  }

  highlightTab(tabFromPath(window.location.pathname));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', (event) => {
    const id = tab.dataset.homeTab;
    if (!id || !isTabId(id)) return;

    if (isHomePage() && isMobile() && tab.hasAttribute('data-home-tab-link')) {
      event.preventDefault();
      setActiveTab(id, true);
    }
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
window.addEventListener('load', () => {
  activateFromLocation();
  pinMobileTop();
});
window.matchMedia(MOBILE_QUERY).addEventListener('change', () => activateFromLocation());

activateFromLocation();
pinMobileTop();
window.setTimeout(pinMobileTop, 50);
window.setTimeout(pinMobileTop, 200);