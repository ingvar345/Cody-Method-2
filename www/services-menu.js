function closeOtherMenus(inside) {
  document.querySelectorAll('.services-menu[open]').forEach(menu => {
    if (!menu.contains(inside)) menu.open = false;
  });
}
document.addEventListener('click', event => closeOtherMenus(event.target));
document.addEventListener('focusin', event => closeOtherMenus(event.target));
document.addEventListener('keydown', event => {
  const menu = event.target.closest('.services-menu[open]');
  if (menu && event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    menu.open = false;
    menu.querySelector('summary').focus();
  }
}, true);
