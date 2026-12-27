function animateValue(el: HTMLElement, end: number, suffix: string, duration: number) {
  const start = 0;
  const startTime = performance.now();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    el.textContent = `${end.toLocaleString()}${suffix}`;
    return;
  }

  function frame(now: number) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = Math.round(start + (end - start) * eased);
    el.textContent = `${current.toLocaleString()}${suffix}`;
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target as HTMLElement;
      const end = Number(el.dataset.countEnd);
      const suffix = el.dataset.countSuffix ?? '';
      if (Number.isFinite(end)) animateValue(el, end, suffix, 1200);
      observer.unobserve(el);
    });
  },
  { threshold: 0.3 },
);

document.querySelectorAll('[data-count-end]').forEach((el) => observer.observe(el));