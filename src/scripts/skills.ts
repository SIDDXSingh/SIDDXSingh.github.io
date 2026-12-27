const skillCards = document.querySelectorAll<HTMLButtonElement>('[data-skill-card]');

skillCards.forEach((card) => {
  card.addEventListener('click', () => {
    const already = card.classList.contains('is-active');
    skillCards.forEach((item) => item.classList.remove('is-active'));
    if (!already) card.classList.add('is-active');
  });
});