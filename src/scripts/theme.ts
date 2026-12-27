const btn = document.getElementById('theme-toggle');
const root = document.documentElement;

function setLabel() {
  if (!btn) return;
  btn.textContent = root.classList.contains('light') ? 'Dark' : 'Light';
}

btn?.addEventListener('click', () => {
  root.classList.toggle('light');
  const mode = root.classList.contains('light') ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', mode);
  } catch (_) {}
  setLabel();
});

setLabel();