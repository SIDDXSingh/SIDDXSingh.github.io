// All content is rendered normally. Motion never gates access or waits for assets.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const activeAnimations = new Set<Animation>();
function reveal(element: HTMLElement, distance = 12, delay = 0, duration = 420) {
  if (reducedMotion.matches || element.contains(document.activeElement)) return;
  element.getAnimations().forEach((animation) => animation.cancel());
  const animation = element.animate(
    [{ opacity: 0.35, transform: `translateY(${distance}px)` }, { opacity: 1, transform: 'translateY(0)' }],
    { duration, delay, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
  );
  activeAnimations.add(animation);
  animation.finished.catch(() => {}).finally(() => activeAnimations.delete(animation));
}
export function enter(element: HTMLElement) { reveal(element, 8, 0, 220); }

// A brief, staggered opening sequence instead of an artificial loading screen.
const opening = [...document.querySelectorAll<HTMLElement>('.site-header, .hero-masthead, .hero-headline, .hero-overview, .metric-grid, .page-header')];
const inView = new WeakSet<Element>();
let openingIndex = 0;
opening.forEach((element) => {
  const rect = element.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
  reveal(element, element.matches('.site-header') ? 0 : 14, openingIndex++ * 60);
  inView.add(element);
});

let previousScroll = window.scrollY;
let direction = 1;
window.addEventListener('scroll', () => {
  const delta = window.scrollY - previousScroll;
  if (Math.abs(delta) > 2) direction = delta > 0 ? 1 : -1;
  previousScroll = window.scrollY;
}, { passive: true });

// Re-arm only after a block fully leaves the viewport, avoiding edge flicker.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
    if (!isIntersecting) { inView.delete(target); return; }
    if (intersectionRatio < 0.08 || inView.has(target)) return;
    inView.add(target);
    reveal(target as HTMLElement, direction * 12);
  });
}, { threshold: [0, 0.08] });
document.querySelectorAll<HTMLElement>('.hero-masthead, .hero-headline, .hero-overview, .metric-grid, .page-header, .systems-focus, .heading-section, .work-card, .career-entry, .education-entry, .skill-group, .contact-action').forEach((element) => observer.observe(element));
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) activeAnimations.forEach((animation) => animation.cancel());
});

document.querySelectorAll<HTMLDetailsElement>('.skill-tile, .work-details').forEach((details) => {
  details.addEventListener('toggle', () => {
    const content = details.querySelector<HTMLElement>('.skill-detail, ul');
    if (details.open && content) enter(content);
  });
});

// Each walkthrough runs once on request; changing panels or steps cancels it.
document.querySelectorAll<HTMLElement>('[data-system-sketch]').forEach((sketch) => {
  const steps = [...sketch.querySelectorAll<HTMLButtonElement>('[data-flow-step]')];
  const notes = [...sketch.querySelectorAll<HTMLElement>('[data-flow-note]')];
  const play = sketch.querySelector<HTMLButtonElement>('[data-trace-flow]')!;
  const label = play.querySelector('span')!;
  const accessibleLabel = play.getAttribute('aria-label')!;
  let timers: ReturnType<typeof setTimeout>[] = [];
  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
    label.textContent = reducedMotion.matches ? 'Next step' : 'Walk through';
    play.setAttribute('aria-label', reducedMotion.matches ? accessibleLabel.replace('Walk through', 'Next step in') : accessibleLabel);
  }
  function select(index: number) {
    steps.forEach((step, i) => {
      step.setAttribute('aria-pressed', String(index === i));
      step.classList.toggle('is-complete', i < index);
    });
    notes.forEach((note, i) => { note.hidden = index !== i; });
    enter(notes[index]);
  }
  steps.forEach((step, index) => step.addEventListener('click', () => { stop(); select(index); }));
  stop();
  steps.forEach((step) => { step.disabled = false; });
  play.hidden = false;
  notes.forEach((note, i) => { note.hidden = i !== 0; });
  play.addEventListener('click', () => {
    if (timers.length) { stop(); return; }
    if (reducedMotion.matches) {
      const current = steps.findIndex((step) => step.getAttribute('aria-pressed') === 'true');
      select((current + 1) % steps.length);
      return;
    }
    select(0);
    label.textContent = 'Pause';
    play.setAttribute('aria-label', accessibleLabel.replace('Walk through', 'Pause'));
    timers = [
      setTimeout(() => select(1), 1400),
      setTimeout(() => select(2), 2800),
      setTimeout(stop, 4200),
    ];
  });
  document.querySelectorAll('[data-capability]').forEach((button) => {
    button.addEventListener('click', stop);
    button.addEventListener('keydown', stop);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  reducedMotion.addEventListener('change', stop);
});
