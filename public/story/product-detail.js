const mainImage = document.querySelector('#main-image');
const thumbnails = [...document.querySelectorAll('.thumbnail')];
thumbnails.forEach(button => {
  button.addEventListener('click', () => {
    if (!mainImage || !button.dataset.image) return;
    mainImage.src = button.dataset.image;
    thumbnails.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  });
});
