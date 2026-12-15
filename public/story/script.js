const materials = {
  pine: { title: 'ไม้สน', description: 'วัสดุไม้สำหรับงานตกแต่ง เฟอร์นิเจอร์ และโครงการที่ต้องการความอบอุ่นจากธรรมชาติ', image: 'room-pine.webp', plank: 'plank-pine.webp' },
  teak: { title: 'ไม้สัก', description: 'สัมผัสลวดลายไม้สักสำหรับพื้นที่ที่ให้ความสำคัญกับรายละเอียดและความงามของวัสดุ', image: 'room-teak.webp', plank: 'plank-teak.webp' },
  bamboo: { title: 'ไม้ไผ่อัด', description: 'อีกทางเลือกของวัสดุสำหรับงานออกแบบและพื้นที่ใช้สอยที่ต้องการพื้นผิวจากธรรมชาติ', image: 'room-bamboo.webp', plank: 'plank-bamboo.webp' },
  hardwood: { title: 'ไม้เนื้อแข็ง', description: 'สำรวจวัสดุไม้เนื้อแข็งสำหรับงานออกแบบและการใช้งานที่หลากหลาย', image: 'room-hardwood.webp', plank: 'plank-hardwood.webp' }
};
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  menu.setAttribute('aria-label', expanded ? 'ปิดเมนู' : 'เปิดเมนู');
  navigation.classList.toggle('open', expanded);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) { navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'เปิดเมนู'); }
});
const comparison = document.querySelector('#compare');
document.querySelector('#compare-slider').addEventListener('input', event => comparison.style.setProperty('--split', `${event.target.value}%`));
const tabs = [...document.querySelectorAll('[data-material]')];
function selectMaterial(tab) {
  tabs.forEach(item => { const active = item === tab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
  const material = materials[tab.dataset.material];
  document.querySelector('#material-title').textContent = material.title;
  document.querySelector('#material-description').textContent = material.description;
  document.querySelector('#drawer-title').textContent = `ข้อมูลขนาดและสเปก: ${material.title}`;
  document.querySelector('#material-plank').src = `/story/images/${material.plank}`;
  document.querySelector('.warehouse-scene').style.setProperty('--dock', tabs.indexOf(tab));
  document.querySelector('#showcase-image').style.backgroundImage = `url("/story/images/${material.image}"), linear-gradient(135deg,#becdd1,#708b98)`;
}
tabs.forEach((tab, index) => { tab.addEventListener('click', () => selectMaterial(tab)); tab.addEventListener('keydown', event => { if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return; event.preventDefault(); const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]; selectMaterial(next); next.focus(); }); });
selectMaterial(tabs[0]);
const drawer = document.querySelector('#drawer');
document.querySelector('#open-drawer').addEventListener('click', () => drawer.showModal());
document.querySelector('#room-hotspot').addEventListener('click', () => drawer.showModal());
document.querySelector('#close-drawer').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', event => { if (event.target === drawer) drawer.close(); });
let scheduled = false;
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const hero = document.querySelector('.hero');
  const heroProgress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - innerHeight)));
  hero.style.setProperty('--scene-progress', heroProgress);
  const comparisonSection = document.querySelector('.comparison');
  const comparisonReveal = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .85 - comparisonSection.getBoundingClientRect().top) / (innerHeight * .55)));
  comparisonSection.style.setProperty('--comparison-reveal', comparisonReveal);
  const journey = document.querySelector('.journey');
  const journeyStage = journey.querySelector('.journey-stage');
  const stickyTop = parseFloat(getComputedStyle(journeyStage).top) || 0;
  const journeyProgress = Math.max(0, Math.min(1, (stickyTop - journey.getBoundingClientRect().top) / Math.max(1, journey.offsetHeight - journeyStage.offsetHeight))); 
  journey.style.setProperty('--journey-progress', journeyProgress);
  journey.style.setProperty('--train-progress', Math.max(0, Math.min(1, journeyProgress / .52)));
  journey.style.setProperty('--ship-progress', Math.max(0, Math.min(1, (journeyProgress - .48) / .52)));
  document.documentElement.style.setProperty('--progress', max > 0 ? scrollY / max : 0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelector('.hero-image').style.setProperty('--drift', `${Math.min(scrollY * .12, 65)}px`);
  const scenes = [...document.querySelectorAll('[data-scene]')];
  let active = 1;
  scenes.forEach(section => { if (section.getBoundingClientRect().top < innerHeight * .45) active = Number(section.dataset.scene); });
  document.querySelector('#progress-label').innerHTML = `0${active}<br><small>/ 04</small>`;
  scheduled = false;
}
addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }, { passive: true });
updateScroll();
