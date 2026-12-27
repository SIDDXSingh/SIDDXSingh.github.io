const steps = Array.from(document.querySelectorAll('[data-journey-step]'));
const panel = document.getElementById('journey-panel');

function activate(id: string) {
  steps.forEach((btn) => {
    const active = btn.getAttribute('data-journey-step') === id;
    btn.setAttribute('aria-current', active ? 'step' : 'false');
    btn.classList.toggle('journey-active', active);
  });
  const detail = document.querySelector(`[data-journey-detail="${id}"]`);
  if (panel && detail) {
    panel.innerHTML = detail.innerHTML;
  }
}

steps.forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-journey-step');
    if (id) activate(id);
  });
});

if (steps[0]) {
  const id = steps[0].getAttribute('data-journey-step');
  if (id) activate(id);
}