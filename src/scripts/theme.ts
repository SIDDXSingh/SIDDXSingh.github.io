const btn = document.getElementById('theme-toggle');
const root = document.documentElement;
if (btn) btn.hidden = false;

function setLabel() {
  if (!btn) return;
  btn.textContent = root.classList.contains('dark') ? 'Light' : 'Dark';
}

btn?.addEventListener('click', () => {
  root.classList.toggle('dark');
  const mode = root.classList.contains('dark') ? 'dark' : 'light';
  try {
    localStorage.setItem('theme', mode);
  } catch (_) {}
  setLabel();
});

setLabel();