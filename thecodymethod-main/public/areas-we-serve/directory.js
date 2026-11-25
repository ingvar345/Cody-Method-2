const box = document.querySelector('.town-search');
const query = document.getElementById('town-query');
const status = document.getElementById('town-result');
const groups = Array.from(document.querySelectorAll('.county-group'));
function filterTowns() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  for (const group of groups) {
    let visible = 0;
    for (const link of group.querySelectorAll('[data-town]')) {
      link.hidden = !terms.every(term => link.dataset.town.includes(term));
      if (!link.hidden) visible++;
    }
    group.hidden = visible === 0;
    count += visible;
  }
  document.querySelector('.county-nav').hidden = Boolean(query.value.trim());
  status.textContent = count ? count + (count === 1 ? ' town' : ' towns') + ' shown' : 'No towns match. Try your municipality or county name.';
}
box.hidden = false;
query.addEventListener('input', filterTowns);
filterTowns();
