

const badges = document.querySelectorAll<HTMLElement>('.header-cart-count');
async function showCartCount() {
  const { subscribeCart } = await import('../wix/storefront/cart-store');
  subscribeCart(({ cart }) => {
    const count = cart?.itemCount ?? 0;
    for (const badge of badges) {
      badge.hidden = count === 0;
      badge.textContent = count > 99 ? '99+' : String(count);
    }
  });
}

if (badges.length) {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(showCartCount, { timeout: 1500 });
  } else {
    setTimeout(showCartCount, 300);
  }
}
