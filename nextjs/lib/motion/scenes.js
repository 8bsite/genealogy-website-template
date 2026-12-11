// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:reading-window
  motionKit.scene("reading-window", () => {
    const section = document.getElementById('archives');
    const frame = section.querySelector('.archives__frame');
    const lens = document.createElement('div');
    lens.className = 'archives__lens';
    lens.setAttribute('aria-hidden', 'true');
    const zoom = section.querySelector('.archives__ledger').cloneNode(false);
    zoom.className = 'archives__zoom';
    zoom.alt = '';
    zoom.loading = 'eager';
    lens.appendChild(zoom);
    frame.appendChild(lens);
    section.querySelectorAll('.archives__name').forEach(name => motionKit.track(name, 'top 82%', 'top 82%', progress => name.classList.toggle('is-read', progress > 0)));
  });

  // scene-script:thread
  motionKit.scene("thread", () => {
    const list = document.querySelector('#method .method__slips');
    const slips = [...list.children];
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'method__thread');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('pathLength', '1');
    svg.appendChild(path);
    list.prepend(svg);
    motionKit.measure(() => {
      const narrow = innerWidth < 900;
      const points = slips.map(slip => ({ x: narrow ? 10 : slip.offsetLeft + 34, y: slip.offsetTop + (narrow ? 32 : 30) }));
      let d = `M ${points[0].x} ${points[0].y - 40}`;
      points.forEach((point, index) => {
        const from = index ? points[index - 1] : { x: points[0].x, y: points[0].y - 40 };
        const bend = (point.y - from.y) / 2;
        d += ` C ${from.x} ${from.y + bend}, ${point.x} ${point.y - bend}, ${point.x} ${point.y}`;
      });
      const last = points[points.length - 1];
      d += ` L ${last.x} ${last.y + (narrow ? 120 : 160)}`;
      path.setAttribute('d', d);
    });
  });

  // scene-script:fee-slip
  motionKit.scene("fee-slip", () => {
    const section = document.getElementById('fees');
    const body = section.querySelector('.fees__body');
    const items = [...section.querySelectorAll('.fees__item')];
    const column = document.createElement('div');
    column.className = 'fees__slipcol';
    column.setAttribute('aria-hidden', 'true');
    const card = document.createElement('div');
    card.className = 'fees__card';
    const faces = [0, 1].map(() => card.appendChild(document.createElement('div')));
    faces.forEach(face => { face.className = 'fees__face'; });
    column.appendChild(card);
    body.prepend(column);
    const fill = (face, item) => face.replaceChildren(item.querySelector('.fees__name').cloneNode(true), item.querySelector('.fees__amount').cloneNode(true));
    let shown = 0, turns = 0;
    fill(faces[0], items[0]);
    items.forEach((item, index) => motionKit.track(item, 'top 58%', 'bottom 58%', progress => {
      if (progress <= 0 || progress >= 1 || index === shown) return;
      shown = index;
      turns += 1;
      fill(faces[turns % 2], item);
      motionKit.set(card, { '--fees-turn': turns });
    }));
  });
}
