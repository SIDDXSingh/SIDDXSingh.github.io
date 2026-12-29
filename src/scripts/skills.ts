const search = document.querySelector<HTMLInputElement>('#skill-search');
const controls = document.querySelector<HTMLElement>('[data-skill-controls]');
const clear = document.querySelector<HTMLButtonElement>('[data-clear-skills]');
const status = document.querySelector<HTMLElement>('[data-skill-status]');
const empty = document.querySelector<HTMLElement>('[data-skill-empty]');
const groups = [...document.querySelectorAll<HTMLElement>('[data-skill-group]')];
const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-skill-filter]')];
let category = 'all';

function filterSkills() {
  const query = (search?.value ?? '').trim().toLocaleLowerCase();
  let count = 0;
  let groupCount = 0;
  groups.forEach((group) => {
    const inCategory = category === 'all' || group.dataset.skillGroup === category;
    let matches = 0;
    group.querySelectorAll<HTMLElement>('[data-skill-item]').forEach((item) => {
      const text = `${item.textContent ?? ''} ${item.dataset.skillAliases ?? ''}`.toLocaleLowerCase();
      item.hidden = !inCategory || !text.includes(query);
      if (!item.hidden) matches++;
    });
    group.hidden = matches === 0;
    count += matches;
    if (matches) groupCount++;
  });
  filters.forEach((button) => {
    const selected = button.dataset.skillFilter === category;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  if (clear) clear.hidden = !search?.value;
  if (empty) empty.hidden = count > 0;
  if (status) status.textContent = query || category !== 'all'
    ? `${count} matching skill${count === 1 ? '' : 's'}`
    : `${count} skills across ${groupCount} groups. Select a skill for context.`;
}
if (controls) controls.hidden = false;
search?.addEventListener('input', filterSkills);
clear?.addEventListener('click', () => {
  if (!search) return;
  search.value = '';
  filterSkills();
  search.focus();
});
filters.forEach((button) => button.addEventListener('click', () => {
  category = button.dataset.skillFilter ?? 'all';
  filterSkills();
}));
document.querySelector<HTMLButtonElement>('[data-reset-skills]')?.addEventListener('click', () => {
  category = 'all';
  if (search) search.value = '';
  filterSkills();
  search?.focus();
});
