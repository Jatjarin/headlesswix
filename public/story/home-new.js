const materials = {
  pine: { title: 'ไม้สน', kicker: 'NORTHERN CONIFER / 01', image: 'room-pine.webp', description: 'วัสดุไม้สำหรับงานตกแต่ง เฟอร์นิเจอร์ และพื้นที่ที่ต้องการความอบอุ่นจากธรรมชาติ' },
  teak: { title: 'ไม้สัก', kicker: 'THAI TEAK / 02', image: 'room-teak.webp', description: 'สัมผัสลวดลายไม้สักสำหรับพื้นที่ที่ให้ความสำคัญกับรายละเอียดและความงามของวัสดุ' },
  bamboo: { title: 'ไม้ไผ่อัด', kicker: 'FUSED BAMBOO / 03', image: 'room-bamboo.webp', description: 'อีกทางเลือกของวัสดุสำหรับงานออกแบบและพื้นที่ใช้สอยที่ต้องการพื้นผิวจากธรรมชาติ' },
  hardwood: { title: 'ไม้เนื้อแข็ง', kicker: 'TROPICAL HARDWOODS / 04', image: 'room-hardwood.webp', description: 'สำรวจวัสดุไม้เนื้อแข็งสำหรับงานออกแบบและการใช้งานที่หลากหลาย' },
};

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  navigation.classList.toggle('open', open);
});
navigation.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'เปิดเมนู');
});

const comparison = document.querySelector('#compare');
document.querySelector('#compare-slider').addEventListener('input', event => comparison.style.setProperty('--split', `${event.target.value}%`));

const tabs = [...document.querySelectorAll('[data-material]')];
function selectMaterial(tab) {
  const material = materials[tab.dataset.material];
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  document.querySelector('#material-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#material-title').textContent = material.title;
  document.querySelector('#material-kicker').textContent = material.kicker;
  document.querySelector('#material-description').textContent = material.description;
  document.querySelector('#drawer-title').textContent = material.title;
  document.querySelector('#room').style.backgroundImage = `url('/story/images/${material.image}')`;
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectMaterial(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectMaterial(next);
    next.focus();
  });
});
selectMaterial(tabs[0]);

const drawer = document.querySelector('#drawer');
document.querySelector('#open-drawer').addEventListener('click', () => drawer.showModal());
document.querySelector('#room-hotspot').addEventListener('click', () => drawer.showModal());
document.querySelector('#close-drawer').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', event => { if (event.target === drawer) drawer.close(); });

const clamp = value => Math.max(0, Math.min(1, value));
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
function sceneProgress(section, stage) {
  const offset = Number.parseFloat(getComputedStyle(stage).top) || 0;
  return clamp((offset - section.getBoundingClientRect().top) / Math.max(1, section.offsetHeight - stage.offsetHeight));
}
let scheduled = false;
function updateScroll() {
  const origin = document.querySelector('.origin');
  const journey = document.querySelector('.journey');
  const fiber = document.querySelector('.fiber');
  const originProgress = sceneProgress(origin, origin.querySelector('.origin-stage'));
  const journeyProgress = sceneProgress(journey, journey.querySelector('.journey-stage'));
  origin.style.setProperty('--origin-progress', originProgress);
  journey.style.setProperty('--journey-progress', journeyProgress);
  journey.style.setProperty('--train-progress', clamp(journeyProgress / .52));
  journey.style.setProperty('--ship-progress', clamp((journeyProgress - .48) / .52));
  fiber.style.setProperty('--fiber-reveal', motionPreference.matches ? 1 : clamp((innerHeight * .85 - fiber.getBoundingClientRect().top) / (innerHeight * .55)));
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--progress', max > 0 ? scrollY / max : 0);
  let active = 1;
  document.querySelectorAll('[data-scene]').forEach(scene => { if (scene.getBoundingClientRect().top < innerHeight * .45) active = Number(scene.dataset.scene); });
  document.querySelector('#progress-label').innerHTML = `0${active}<small>/ 04</small>`;
  scheduled = false;
}
function scheduleUpdate() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }
addEventListener('scroll', scheduleUpdate, { passive: true });
addEventListener('resize', scheduleUpdate);
motionPreference.addEventListener('change', scheduleUpdate);
updateScroll();
