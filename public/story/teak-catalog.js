function openTargetCollection() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target instanceof HTMLDetailsElement && target.classList.contains('teak-collection')) target.open = true;
}
addEventListener('hashchange', openTargetCollection);
openTargetCollection();
