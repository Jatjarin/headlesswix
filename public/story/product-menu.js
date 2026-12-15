const menus = document.querySelectorAll('.product-nav details, .contact-nav');

document.addEventListener('click', event => {
  for (const menu of menus) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  }
});

for (const menu of menus) {
  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}

const mobilePanel = document.querySelector('.home-top-nav .home-menu-links, .site-header .header-inner nav');
if (mobilePanel) {
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'mobile-nav-toggle';
  mobilePanel.id = 'main-menu-links';
  toggle.setAttribute('aria-controls', mobilePanel.id);
  toggle.setAttribute('aria-label', 'เมนูหลัก');
  mobilePanel.before(toggle);
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) menus.forEach(menu => menu.open = false);
  };
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target) && (!mobilePanel.contains(event.target) || event.target.closest('a'))) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (event.target !== toggle && !mobilePanel.contains(event.target)) setOpen(false);
  });
  matchMedia('(max-width: 1100px)').addEventListener('change', () => setOpen(false));
}

const groupToggles = document.querySelectorAll('.material-group button');
for (const toggle of groupToggles) {
  toggle.addEventListener('click', () => {
    const expand = toggle.getAttribute('aria-expanded') !== 'true';
    for (const other of groupToggles) {
      other.setAttribute('aria-expanded', String(other === toggle && expand));
    }
  });
}
