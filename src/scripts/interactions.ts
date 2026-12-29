import { enter } from './motion';
const capabilityButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-capability]')];
const capabilityPanels = [...document.querySelectorAll<HTMLElement>('[data-capability-panel]')];
function selectCapability(id: string, animate = true) {
  capabilityButtons.forEach((button) => {
    const selected = button.dataset.capability === id;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  capabilityPanels.forEach((panel) => {
    const wasHidden = panel.hidden;
    panel.hidden = panel.dataset.capabilityPanel !== id;
    if (animate && wasHidden && !panel.hidden) enter(panel);
  });
}
const controls = document.querySelector<HTMLElement>('[data-capability-controls]');
if (controls) {
  selectCapability('services', false);
  controls.hidden = false;
}
capabilityButtons.forEach((button, index) => {
  button.addEventListener('click', () => selectCapability(button.dataset.capability!));
  button.addEventListener('keydown', (event) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % capabilityButtons.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + capabilityButtons.length) % capabilityButtons.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = capabilityButtons.length - 1;
    else return;
    event.preventDefault();
    capabilityButtons[next].focus();
    selectCapability(capabilityButtons[next].dataset.capability!);
  });
});

document.querySelector<HTMLElement>('[data-work-filters]')?.removeAttribute('hidden');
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
      if (!project.hidden) count++;
    });
    const status = document.querySelector('[data-filter-status]');
    if (status) status.textContent = `${count} projects shown`;
  });
});

document.querySelector<HTMLButtonElement>('[data-copy-email]')?.removeAttribute('hidden');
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
new ResizeObserver(updateProgress).observe(document.body);
updateProgress();
