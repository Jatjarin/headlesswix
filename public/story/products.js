const search = document.querySelector('#product-search');
const buttons = [...document.querySelectorAll('.category')];
const cards = [...document.querySelectorAll('.product-card')];
const headings = [...document.querySelectorAll('[data-group-heading]')];
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
let category = 'all';
const dimensions = [...document.querySelectorAll('[data-spec]')];
const low = document.querySelector('#min-price');
const high = document.querySelector('#max-price');
for (const select of dimensions) {
  const values = new Set(cards.flatMap(card => card.dataset[select.dataset.spec]?.split(',') ?? []));
  for (const value of [...values].sort((a, b) => Number(a) - Number(b))) {
    select.add(new Option(value, value));
  }
  select.addEventListener('change', update);
}
low.addEventListener('input', update);
high.addEventListener('input', update);
document.querySelector('#clear-specs').addEventListener('click', () => document.querySelector('#reset-filters').click());

function update() {
  const term = search.value.trim().toLocaleLowerCase('th');
  const shown = new Set();
  cards.forEach(card => {
    const matchesCategory = category === 'all' || card.dataset.group === category;
    const sizeMatches = dimensions.every(field => !field.value || card.dataset[field.dataset.spec]?.split(',').includes(field.value));
    const priceMatches = (!low.value || Number(card.dataset.high) >= low.valueAsNumber)
      && (!high.value || Number(card.dataset.low) <= high.valueAsNumber)
      && !(low.valueAsNumber > high.valueAsNumber);
    const visible = sizeMatches && priceMatches && matchesCategory && (card.dataset.name.includes(term) || card.textContent.toLocaleLowerCase().includes(term));
    card.hidden = !visible;
    if (visible) shown.add(card.dataset.id);
  });
  count.textContent = String(shown.size);
  empty.hidden = shown.size !== 0;
  headings.forEach(heading => {
    const visibleCount = cards.filter(card => card.dataset.group === heading.dataset.groupHeading && !card.hidden).length;
    heading.hidden = category !== 'all' || visibleCount === 0;
    heading.querySelector('span').textContent = `${visibleCount} รายการ`;
  });
}
function selectCategory(value) {
  category = value;
  buttons.forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  update();
}
buttons.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.category)));
search.addEventListener('input', update);
document.querySelector('#reset-filters').addEventListener('click', () => {
  for (const field of [...dimensions, low, high, search]) field.value = '';
  selectCategory('all');
  search.focus();
});
const initialCategory = new URLSearchParams(location.search).get('category');
if (initialCategory && buttons.some(button => button.dataset.category === initialCategory)) selectCategory(initialCategory);
