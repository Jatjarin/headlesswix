(() => {
  const input = document.querySelector('#blog-search');
  const cards = [...document.querySelectorAll('.blog-card[data-search]')];
  const more = document.querySelector('#blog-more');
  const count = document.querySelector('#blog-count');
  const empty = document.querySelector('#blog-empty');
  let limit = 12;
  function render() {
    const term = input.value.trim().toLocaleLowerCase();
    const matching = cards.filter(card => card.dataset.search.includes(term) || card.textContent.toLocaleLowerCase().includes(term));
    const shown = new Set(matching.slice(0, limit));
    cards.forEach(card => { card.hidden = !shown.has(card); });
    count.textContent = `${matching.length} บทความ`;
    empty.hidden = matching.length > 0;
    more.hidden = matching.length <= limit;
  }
  input.addEventListener('input', () => { limit = 12; render(); });
  more.addEventListener('click', () => { limit += 12; render(); });
  render();
})();
