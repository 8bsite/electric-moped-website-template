// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:details
  motionKit.scene('details', () => {
    const section = document.getElementById('details');
    const box = section.querySelector('.de__strips');
    const strips = [...box.children];
    const photos = strips.map(strip => strip.querySelector('img'));
    const captions = strips.map(strip => strip.querySelector('.de__cap'));
    const clamp = value => Math.min(1, Math.max(0, value));
    const gap = 12;
    motionKit.track(section.querySelector('.de__stage'), 'top top', 'bottom bottom', progress => {
      const wide = innerWidth > 860;
      const length = wide ? box.offsetWidth : box.offsetHeight;
      const radius = parseFloat(getComputedStyle(captions[0]).borderRadius) + 10;
      const t = progress * (strips.length - 1);
      const weights = strips.map((_, i) => .32 + 2.1 * Math.max(0, 1 - Math.abs(t - i)));
      const total = weights.reduce((sum, weight) => sum + weight, 0);
      const free = length - gap * (strips.length - 1);
      let start = 0;
      strips.forEach((strip, i) => {
        const size = free * weights[i] / total;
        const end = length - start - size;
        const middle = start + size / 2 - length / 2;
        motionKit.set(strip, { 'clip-path': wide ? `inset(0px ${end}px 0px ${start}px round ${radius}px)` : `inset(${start}px 0px ${end}px 0px round ${radius}px)` });
        motionKit.set(photos[i], { translate: wide ? `${middle}px 0px` : `0px ${middle}px` });
        motionKit.set(captions[i], wide
          ? { translate: `${start}px 0px`, opacity: clamp((size - 330) / 120) }
          : { translate: `0px ${start + size - length}px`, opacity: clamp((size - 240) / 80) });
        start += size + gap;
      });
    });
  });

  // scene-script:routes
  motionKit.scene('routes', () => {
    const section = document.getElementById('routes');
    const map = section.querySelector('.ro__map');
    const route = section.querySelector('.ro__route');
    const rider = section.querySelector('.ro__rider');
    const dots = section.querySelectorAll('.ro__dot');
    const length = route.getTotalLength();
    const samples = Array.from({ length: 241 }, (_, i) => route.getPointAtLength(length * i / 240));
    motionKit.set(route, { '--routes-length': `${length}px` });
    section.querySelectorAll('.ro__stop').forEach((stop, i) => {
      const x = +stop.getAttribute('cx'), y = +stop.getAttribute('cy');
      let best = 0, distance = Infinity;
      samples.forEach((point, n) => {
        const d = (point.x - x) ** 2 + (point.y - y) ** 2;
        if (d < distance) { distance = d; best = n / 240; }
      });
      motionKit.set(stop, { '--routes-at': best });
      motionKit.set(dots[i], { '--routes-at': best });
    });
    motionKit.track(section.querySelector('.ro__stage'), 'top top', 'bottom bottom', progress => {
      const point = route.getPointAtLength(length * progress);
      const matrix = route.getScreenCTM(), frame = map.getBoundingClientRect();
      const x = matrix.a * point.x + matrix.e - frame.left - rider.offsetLeft - rider.offsetWidth / 2;
      const y = matrix.d * point.y + matrix.f - frame.top - rider.offsetTop - rider.offsetHeight / 2;
      motionKit.set(rider, { translate: `${x}px ${y}px` });
    });
  });

  // scene-script:reviews
  motionKit.scene('reviews', () => {
    const grid = document.querySelector('#reviews .rv__grid');
    motionKit.measure(() => {
      const reach = innerWidth > 860 ? Infinity : 140;
      [...grid.children].forEach(card => motionKit.set(card, {
        '--reviews-x': `${grid.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px`,
        '--reviews-y': `${Math.min(reach, Math.max(-reach, grid.offsetHeight / 2 - (card.offsetTop + card.offsetHeight / 2)))}px`
      }));
    });
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const mark = document.querySelector('#footer .ft__mark');
    const place = () => mark.querySelectorAll('.c').forEach(char => motionKit.set(char, { '--footer-x': `${(mark.offsetWidth / 2 - (char.offsetLeft + char.offsetWidth / 2)) * .55}px` }));
    let placed = false;
    motionKit.measure(place);
    motionKit.track(mark, 'top 300%', 'top 200%', () => {
      if (placed || !mark.querySelector('.c')) return;
      placed = true;
      place();
    });
  });
}
