// Filtre dynamique des projets. Les étiquettes viennent de l'attribut data-tags de chaque carte :
// pour ajouter un filtre, il suffit d'ajouter un tag dans le HTML.
export function initFilter({ buttons, list, status }) {
  const cards = [...list.children];
  const getTags = (card) => card.dataset.tags.split(',').map((tag) => tag.trim()).filter(Boolean);
  const tags = [...new Set(cards.flatMap(getTags))];

  const chip = (label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = label;
    b.setAttribute('aria-pressed', 'false');
    return b;
  };

  const all = chip('Tous');
  const chips = [all, ...tags.map(chip)];
  buttons.append(...chips);

  const apply = (active) => {
    const tag = active === all ? null : active.textContent;
    let shown = 0;
    cards.forEach((card) => {
      const match = !tag || getTags(card).includes(tag);
      card.hidden = !match;
      if (match) { card.classList.add('in'); shown++; }
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', c === active));
    status.textContent = `${shown} projet${shown > 1 ? 's' : ''} affiché${shown > 1 ? 's' : ''}`;
  };

  buttons.addEventListener('click', (e) => {
    const target = e.target.closest('.chip');
    if (target) apply(target);
  });
  apply(all);
}
