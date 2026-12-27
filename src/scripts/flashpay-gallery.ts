const galleries = document.querySelectorAll<HTMLElement>('[data-flashpay-mobile]');

galleries.forEach((gallery) => {
  const slides = [...gallery.querySelectorAll<HTMLElement>('[data-flashpay-slide]')];
  const tabs = [...gallery.querySelectorAll<HTMLButtonElement>('[data-flashpay-tab]')];
  const prev = gallery.querySelector<HTMLButtonElement>('[data-flashpay-prev]');
  const next = gallery.querySelector<HTMLButtonElement>('[data-flashpay-next]');
  const caption = gallery.querySelector<HTMLElement>('[data-flashpay-caption]');
  if (!slides.length) return;

  let index = 0;

  function show(nextIndex: number) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.hidden = !active;
      slide.classList.toggle('is-active', active);
    });
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (caption) caption.textContent = slides[index]?.dataset.caption ?? '';
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
  });
  prev?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));
  show(0);
});
