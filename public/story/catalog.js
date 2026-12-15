const search = document.querySelector('#product-search');
const buttons = [...document.querySelectorAll('.category')];
const cards = [...document.querySelectorAll('#catalog .catalog-row')];
const headings = [...document.querySelectorAll('[data-group-heading]')];
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-state');
let category = 'all';
for (const button of buttons) {
  const key = button.dataset.category;
  button.querySelector('b').textContent = new Set(cards.filter(card =>
    key === 'all' || card.dataset.group === key).map(card => card.dataset.id)).size;
}

function update() {
  const term = search.value.trim().toLocaleLowerCase('th');
  const shown = new Set();
  cards.forEach(card => {
    const matchesCategory = category === 'all' || card.dataset.group === category;
    const visible = matchesCategory && (card.dataset.name.includes(term) ||
      card.textContent.toLowerCase().includes(term));
    card.hidden = !visible;
    if (visible) shown.add(card.dataset.id);
  });
  count.textContent = String(shown.size);
  empty.hidden = shown.size !== 0;
  headings.forEach(heading => {
    const visibleCount = cards.filter(card => card.dataset.group === heading.dataset.groupHeading && !card.hidden).length;
    heading.closest('.retail-group').hidden = visibleCount === 0;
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
  search.value = '';
  selectCategory('all');
  search.focus();
});
const initialCategory = new URLSearchParams(location.search).get('category');
selectCategory(buttons.some(button => button.dataset.category === initialCategory) ? initialCategory : 'all');

const pineSection = document.querySelector('#catalog');
const teakSection = document.querySelector('#teak-catalog');
const woodLinks = [...document.querySelectorAll('[data-wood]')];
function selectWoodFromHash() {
  const teakSelected = location.hash === '#teak-catalog' || location.hash.startsWith('#teak-Teak_');
  pineSection.hidden = teakSelected;
  teakSection.hidden = !teakSelected;
  woodLinks.forEach(link => {
    if ((link.dataset.wood === 'teak') === teakSelected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('hashchange', () => {
  selectWoodFromHash();
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) target.scrollIntoView();
});
selectWoodFromHash();

const preview = document.querySelector('#wood-preview');
const previewImage = preview.querySelector('img');
const caption = preview.querySelector('strong');
document.querySelectorAll('.wood-strip a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    caption.textContent = link.querySelector('img').alt;
    previewImage.src = link.href;
    preview.showModal();
  });
});
preview.querySelector('button').addEventListener('click', () => preview.close());
preview.addEventListener('close', () => previewImage.removeAttribute('src'));
