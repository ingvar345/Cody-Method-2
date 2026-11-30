const navigationMenu = 'nav details';
const openNavigationMenu = `${navigationMenu}[open]`;
const hoverOpenedMenus = new WeakSet();

function closeMenu(menu) {
  hoverOpenedMenus.delete(menu);
  menu.open = false;
}

function closeOtherMenus(inside) {
  document.querySelectorAll(openNavigationMenu).forEach(menu => {
    if (!menu.contains(inside)) closeMenu(menu);
  });
}

// Capture enter and leave so this also works for menus rendered after page load.
document.addEventListener('pointerenter', event => {
  const menu = event.target;
  if (event.pointerType !== 'mouse' || !menu.matches?.(navigationMenu) || menu.open) return;

  hoverOpenedMenus.add(menu);
  menu.open = true;
}, true);

document.addEventListener('pointerleave', event => {
  const menu = event.target;
  if (event.pointerType !== 'mouse' || !hoverOpenedMenus.has(menu)) return;

  const focus = document.activeElement;
  if (!menu.contains(focus) || focus === menu.firstElementChild) closeMenu(menu);
}, true);

document.addEventListener('click', event => {
  const summary = event.target.closest?.('summary');
  const menu = summary?.parentElement;
  if (menu?.matches(navigationMenu)) hoverOpenedMenus.delete(menu);
});

document.addEventListener('pointerdown', event => closeOtherMenus(event.target));
document.addEventListener('focusin', event => closeOtherMenus(event.target));

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;

  const focusedMenu = event.target.closest?.(openNavigationMenu);
  const hoveredMenu = Array.from(document.querySelectorAll(openNavigationMenu))
    .find(menu => hoverOpenedMenus.has(menu));
  const menu = focusedMenu || hoveredMenu;
  if (!menu) return;

  event.preventDefault();
  event.stopPropagation();
  closeMenu(menu);
  if (focusedMenu) menu.firstElementChild.focus();
}, true);
