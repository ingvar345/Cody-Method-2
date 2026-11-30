(() => {
  const section = document.querySelector('.home-services');
  const track = section.querySelector('.home-service-track');
  const cards = [...track.children];
  const controls = section.querySelector('.service-controls');
  const dots = controls.querySelector('.service-dots');
  const prev = controls.querySelector('.service-prev');
  const next = controls.querySelector('.service-next');
  let stops = [], current = 0;
  function move(index) {
    track.scrollTo({left: stops[index], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }
  function update() {
    current = stops.reduce((best, left, i) => Math.abs(track.scrollLeft-left) < Math.abs(track.scrollLeft-stops[best]) ? i : best, 0);
    prev.disabled = current === 0;
    next.disabled = current === stops.length-1;
    [...dots.children].forEach((dot,i) => dot.setAttribute('aria-current',String(i===current)));
  }
  function layout() {
    const max = track.scrollWidth-track.clientWidth;
    stops = [];
    for (const card of cards) {
      const left = Math.min(max,card.getBoundingClientRect().left-cards[0].getBoundingClientRect().left);
      if (!stops.length || left-stops[stops.length-1]>2) stops.push(left);
    }
    dots.replaceChildren(...stops.map((_,i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label','Show service group '+(i+1));
      dot.onclick = () => move(i);
      return dot;
    }));
    controls.hidden = stops.length < 2;
    update();
  }
  prev.onclick = () => move(Math.max(0,current-1));
  next.onclick = () => move(Math.min(stops.length-1,current+1));
  track.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',layout);
  layout();
})();