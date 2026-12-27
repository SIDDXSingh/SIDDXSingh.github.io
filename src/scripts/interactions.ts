const flowSteps = [
  { title: 'Authenticate', description: 'Device biometrics, passkeys, and bank-app approvals that help payments feel simpler and safer.', href: '/work/flashpay', link: 'Explore authentication work' },
  { title: 'Route', description: 'Configurable provider selection and fallback, giving each payment a clear path through the system.', href: '/work/maximizer', link: 'Explore payment routing' },
  { title: 'Reconcile', description: 'Large-scale migrations checked carefully from start to finish, with records accounted for and no planned downtime.', href: '/work/hdfc-netsafe', link: 'Explore platform modernization' },
];
document.querySelectorAll<HTMLButtonElement>('[data-flow-step]').forEach((button) => {
  button.addEventListener('click', () => {
    const index = Number(button.dataset.flowStep);
    const step = flowSteps[index];
    document.querySelectorAll('[data-flow-step]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const map = document.querySelector<HTMLElement>('.system-map');
    if (map) map.dataset.flowStage = String(index);
    for (const [selector, value] of [['[data-flow-core]', step.title], ['[data-flow-description]', step.description]]) {
      const target = document.querySelector(selector);
      if (target) target.textContent = value;
    }
    const link = document.querySelector<HTMLAnchorElement>('[data-flow-link]');
    if (link) { link.href = step.href; link.textContent = `${step.link} +`; }
  });
});

const projects = [...document.querySelectorAll<HTMLElement>('[data-project-category]')];
document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach((item) => {
      item.classList.toggle('is-active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    let count = 0;
    projects.forEach((project) => {
      project.hidden = button.dataset.filter !== 'all' && project.dataset.projectCategory !== button.dataset.filter;
      if (!project.hidden) { count++; project.classList.add('is-visible'); }
    });
    const status = document.querySelector('[data-filter-status]');
    if (status) status.textContent = `${count} projects shown`;
  });
});

const search = document.querySelector<HTMLInputElement>('#skill-search');
search?.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll<HTMLElement>('[data-skill-group]').forEach((group) => {
    let matches = 0;
    group.querySelectorAll<HTMLElement>('li').forEach((item) => {
      item.hidden = !item.textContent?.toLowerCase().includes(query);
      if (!item.hidden) matches++;
    });
    group.hidden = matches === 0;
    if (matches) group.classList.add('is-visible');
    count += matches;
  });
  const status = document.querySelector('[data-skill-status]');
  if (status) status.textContent = query ? `${count} matching skill${count === 1 ? '' : 's'}${count ? '' : ' — try another term.'}` : '';
});

document.querySelector<HTMLButtonElement>('[data-copy-email]')?.addEventListener('click', async (event) => {
  const button = event.currentTarget as HTMLButtonElement;
  const status = document.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(button.dataset.copyEmail ?? '');
    if (status) status.textContent = 'Email copied!';
  } catch {
    if (status) status.textContent = 'Select the email address to copy it, or click it to send a message.';
  }
});

const progress = document.querySelector<HTMLElement>('.reading-progress');
let scheduled = false;
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  scheduled = false;
}
window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); } }, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
