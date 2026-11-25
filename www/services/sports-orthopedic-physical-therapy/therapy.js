const header = document.querySelector('header');
const toggle = header.querySelector('.menu-trigger');
const drawer = document.getElementById('mobile-menu');

toggle.addEventListener('click', () => {
  drawer.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});
drawer.querySelector('.menu-close').addEventListener('click', () => drawer.close());
drawer.addEventListener('click', event => {
  if (event.target !== drawer) return;
  const bounds = drawer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right) drawer.close();
});
drawer.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
  drawer.querySelector('details').open = false;
});
window.matchMedia('(min-width:1100px)').addEventListener('change', event => {
  if (event.matches && drawer.open) drawer.close();
});
function syncHeader() {
  header.classList.toggle('scrolled', window.scrollY > window.innerHeight * .85);
}
window.addEventListener('scroll', syncHeader, {passive:true});
syncHeader();
