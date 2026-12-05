const header = document.querySelector('.nh-header');
const toggle = header.querySelector('.nh-menu-btn');
const menu = document.getElementById(toggle.getAttribute('aria-controls'));

function setMenuOpen(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Stäng meny' : 'Öppna meny');
}

toggle.addEventListener('click', () => setMenuOpen(menu.hidden));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenuOpen(false);
    toggle.focus();
  }
});
header.classList.add('nh-menu-ready');

if ('IntersectionObserver' in window) {
  const visibleScenes = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.dataset.entered = 'true';
        visibleScenes.add(target);
      } else {
        visibleScenes.delete(target);
      }
      target.dataset.active = String(isIntersecting && !document.hidden);
    }
  }, { threshold: 0.08 });

  for (const scene of document.querySelectorAll('.nh-scene')) observer.observe(scene);
  document.addEventListener('visibilitychange', () => {
    for (const scene of visibleScenes) scene.dataset.active = String(!document.hidden);
  });
}
