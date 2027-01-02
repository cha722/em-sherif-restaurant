/* A garden like the one on the restaurant's walls grows around the logo, and the house bird flies in. */
(() => {
  document.querySelectorAll('.plates button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
  const { $, all, calm, clamp, mix, ease, phone } = M, stage = $('.stage');
  if (calm || !stage) return;
  const [left, right] = all('canvas', stage), pic = $('.pic', stage), pen = $('.pen', stage), hint = $('.hint', stage), bird = $('.bird'), face = $('img', bird);
  let W, H, clock = 0, trees, perches;
  const plant = (canvas, side, seed) => {
    const d = Math.min(devicePixelRatio || 1, 2), g = canvas.getContext('2d'), items = [];
    canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = 'round';
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, u = Math.min(1, H / 820) * (phone ? .8 : 1);
    const cx = W / 2, cy = H * .47, rx = phone ? W * .4 : Math.min(W * .3, 400), ry = phone ? H * .15 : H * .3;
    const leaf = (x, y, a, s, t) => items.push([t, () => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = rnd() < .3 ? '#fffff7' : '#92b5df'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * .5, -s * .42, s, 0); g.quadraticCurveTo(s * .5, s * .42, 0, 0); g.fill(); g.restore(); }]);
    const bloom = (x, y, a, s, t) => items.push([t, () => {
      g.save(); g.translate(x, y); g.rotate(a + 1.57);
      if (rnd() < .42) { g.fillStyle = '#c69a74'; g.beginPath(); g.arc(0, -s, s, 0, 7); g.fill(); g.beginPath(); g.moveTo(-s * .4, -s * 1.8); g.lineTo(-s * .55, -s * 2.5); g.lineTo(0, -s * 2.1); g.lineTo(s * .55, -s * 2.5); g.lineTo(s * .4, -s * 1.8); g.fill(); }
      else { g.fillStyle = '#fffff7'; for (const k of [-.5, .5, 0]) { g.save(); g.rotate(k); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-s * .75, -s * 1.2, 0, -s * 2.5); g.quadraticCurveTo(s * .75, -s * 1.2, 0, 0); g.fill(); g.fillStyle = k === .5 ? '#92b5df' : '#fffff7'; g.restore(); } }
      g.restore();
    }]);
    const tips = [];
    const branch = (x, y, a, len, w, t, depth) => {
      const n = Math.round(len / (7 * u)), bend = (rnd() - .5) * .05; let away = 0;
      for (let i = 0; i < n; i++) {
        const nx = x + Math.cos(a) * 7 * u, ny = y + Math.sin(a) * 7 * u, inside = ((nx - cx) / rx) ** 2 + ((ny - cy) / ry) ** 2;
        if (inside < 1.25) { away = away || side; a += (Math.cos(a) * side > 0 ? -side : 0) * .22; } else a += bend + (rnd() - .5) * .12;
        if (inside < 1 || (nx - cx) * side > -W * .03 || (Math.abs(nx - cx) < 70 && ny > H - 130)) break;
        const x0 = x, y0 = y, lw = w * (1 - i / n * .5) * clamp(Math.min((inside - 1) * ry * .7, -(nx - cx) * side - W * .03) / 90, .16, 1); t += 5;
        items.push([t, () => { g.strokeStyle = '#fffff7'; g.lineWidth = lw; g.beginPath(); g.moveTo(x0, y0); g.lineTo(nx, ny); g.stroke(); }]);
        x = nx; y = ny;
        if (depth && i % 3 === 1 && inside > 1.05) leaf(x, y, a + (i % 2 ? 1 : -1) * (.7 + rnd() * .5), (12 + rnd() * 11) * u, t + 40);
        if (i && depth < 4 && i % Math.max(5, Math.round(n / (depth ? 3 : 7))) === 0) branch(x, y, a + (rnd() < .5 ? -1 : 1) * (.5 + rnd() * .55), len * (depth ? .52 : .5) * (.8 + rnd() * .4), lw * .62, t, depth + 1);
      }
      tips.push([x, y]); if (depth && ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1.05) bloom(x, y, a, (5 + rnd() * 3.5) * u, t + 70);
    };
    const rootX = cx - side * (phone ? W * .47 : W * .4);
    branch(rootX, H + 10, -1.57 - side * .02, H * .98, 9 * u, 0, 0); branch(rootX, H * .98, -1.57 + side * .75, H * .42, 5 * u, 60, 1); branch(rootX, H * .98, -1.57 - side * .6, H * .34, 5 * u, 60, 1);
    items.sort((a, b) => a[0] - b[0]);
    const max = items[items.length - 1][0];
    return { items, tips, i: 0, max, grow(k) { while (this.i < items.length && items[this.i][0] <= k * max) items[this.i++][1](); } };
  };
  const start = () => {
    if (W === stage.clientWidth && H === stage.clientHeight) return;
    W = stage.clientWidth; H = stage.clientHeight; trees = [plant(left, 1, 7), plant(right, -1, 23)];
    const tall = phone && H > W, near = (tips, x, y) => (tips.length ? tips : [[x, y]]).reduce((a, b) => Math.hypot(b[0] - x, b[1] - y) < Math.hypot(a[0] - x, a[1] - y) ? b : a);
    perches = [near(tall ? trees[1].tips.filter(t => t[1] > H * .45 + W * .19 + 92 && t[0] < W) : trees[1].tips, W * .8, H * (tall ? .7 : .3)), near(tall ? trees[0].tips.filter(t => t[1] < H * .45 - W * .19 - 6 && t[0] > 0) : trees[0].tips, W * .2, H * (tall ? .22 : .36))];
    if (clock >= 1) trees.forEach(t => t.grow(1));
  };
  M.resize.push(start); start();
  // The bird: [from, control, to]
  let trip = null, spot = null, at = 0, hop = 0;
  const size = phone ? 84 : 118, sit = p => [clamp(p[0], size * .5, W - size * .6) - size * .35, p[1] - size * .82];
  const send = (from, to, ms) => { trip = { from, to, mid: [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - H * .28], ms, t: 0 }; };
  bird.style.visibility = 'hidden';
  stage.addEventListener('click', e => { if (spot && !trip && !e.target.closest('a')) { at = 1 - at; send(spot, sit(perches[at]), 1500); } });
  const fly = (now, dt, p) => {
    if (!spot && clock > .55 && !trip && p < .05) { bird.style.visibility = 'visible'; send([W + 80, H * .1], sit(perches[0]), 2200); }
    if (p > .06 && spot && spot[1] > -200) { if (!trip || trip.to[1] > -200) send(trip ? trip.now : spot, [W * .5, -260], 1100); }
    if (p < .03 && spot && spot[1] < -200 && !trip) send([W + 80, H * .1], sit(perches[0]), 1800);
    let x, y, r = 0, flap = 1;
    if (trip) {
      trip.t = Math.min(1, trip.t + dt / trip.ms); const k = ease(trip.t), q = 1 - k, { from: a, mid: b, to: c } = trip;
      x = q * q * a[0] + 2 * q * k * b[0] + k * k * c[0]; y = q * q * a[1] + 2 * q * k * b[1] + k * k * c[1]; trip.now = [x, y];
      const air = Math.sin(trip.t * Math.PI); flap = 1 - air * .34 * Math.abs(Math.sin(now / 55)); r = air * 34; bird.dir = c[0] < a[0] ? -1 : 1;
      if (trip.t === 1) { spot = c; trip = null; hop = now; }
    } else if (spot) { [x, y] = spot; const h = ((now - hop) % 4200) / 420; if (h < 1) { y -= Math.sin(h * Math.PI) * 9; r = Math.sin(h * 6.3) * 7; } } else return;
    bird.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${bird.dir || -1})`; face.style.transform = `rotate(${r}deg) scaleY(${flap})`;
  };
  M.each((now, dt) => {
    if (!M.near(M.$('.open'))) return;
    const p = M.p;
    if (clock < 1) { clock = Math.min(1, clock + dt / 3900 * (p > .01 ? 5 : 1)); trees.forEach(t => t.grow(1 - (1 - clock) ** 1.7)); }
    fly(now, dt, p);
    const part = ease(clamp((p - .06) / .62)), grow = ease(clamp((p - .1) / .56));
    left.style.transform = `translate3d(${-part * W * .5 + M.mouse.x * -14}px, 0, 0) scale(${1.04 + part * .5})`; right.style.transform = `translate3d(${part * W * .5 + M.mouse.x * 14}px, 0, 0) scale(${1.04 + part * .5})`;
    left.style.opacity = right.style.opacity = 1 - clamp((p - .5) / .2);
    pen.style.opacity = 1 - clamp((p - .04) / .14); pen.style.transform = `translateY(${-p * H * .5}px) scale(${1 - p * .3})`; hint.style.opacity = 1 - clamp(p * 12);
    // a pointed arch opens into the dining room
    const aw = mix(0, W * 1.02, grow), ah = mix(0, H * 1.02, Math.min(1, grow * 1.35)), l = (W - aw) / 2, r = Math.min(aw / 2, ah) * (1 - clamp((grow - .7) / .3));
    pic.style.clipPath = `inset(${Math.max(0, H - ah)}px ${Math.max(0, l)}px 0 ${Math.max(0, l)}px round ${r}px ${r}px 0 0)`;
    pic.firstElementChild.style.transform = `scale(${1.22 - grow * .18})`;
  });
})();
