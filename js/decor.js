/* Trang trí Tết: hoa đào, hoa mai rơi + dây đèn lồng */
(function () {
  const KEY = 'english-start-snow';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = true; try { const v = localStorage.getItem(KEY); on = v === null ? !reduce : v === '1'; } catch {}

  // dây đèn lồng
  const lights = document.createElement('div'); lights.className = 'lights';
  const ul = document.createElement('ul'); lights.appendChild(ul); document.body.appendChild(lights);
  const hdr = document.querySelector('.top');
  const fitLights = () => {
    lights.style.setProperty('--hh', (hdr ? hdr.offsetHeight : 56) + 'px');
    const n = Math.max(7, Math.round(innerWidth / 75)); ul.innerHTML = '<li></li>'.repeat(n);
  };
  fitLights(); addEventListener('resize', fitLights);

  // cánh hoa rơi
  const cv = document.createElement('canvas'); cv.id = 'snow'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); let W, H, petals = [], raf = 0;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  const make = top => ({ x: Math.random() * W, y: top ? -12 : Math.random() * H, r: 4 + Math.random() * 4, v: .35 + Math.random() * .8, ph: Math.random() * 6.28, sw: .3 + Math.random() * .8, spin: (Math.random() - .5) * .04, a: Math.random() * 6.28, c: Math.random() < .65 ? '#ff8fb1' : '#ffc81f' });
  const count = () => Math.min(45, Math.round(innerWidth / 32));
  const frame = () => {
    ctx.clearRect(0, 0, W, H);
    while (petals.length < count()) petals.push(make(false));
    petals.forEach(p => {
      p.y += p.v; p.ph += .015; p.a += p.spin; p.x += Math.sin(p.ph) * p.sw;
      if (p.y > H + 12) Object.assign(p, make(true));
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, .45 + Math.abs(Math.sin(p.ph * 2)) * .55);
      ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.bezierCurveTo(p.r * 1.3, -p.r, p.r, p.r * .6, 0, p.r); ctx.bezierCurveTo(-p.r, p.r * .6, -p.r * 1.3, -p.r, 0, -p.r);
      ctx.fillStyle = p.c; ctx.globalAlpha = .85; ctx.fill(); ctx.restore();
    });
    raf = requestAnimationFrame(frame);
  };
  const apply = () => { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); cv.style.display = on ? '' : 'none'; if (on) frame(); btn.textContent = on ? '🌸' : '🚫'; btn.title = on ? 'Tắt hoa rơi' : 'Bật hoa rơi'; };

  const btn = document.createElement('button'); btn.className = 'chip btn-ghost'; btn.id = 'snowbtn';
  btn.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {} apply(); };
  const chips = document.querySelector('.chips'); chips.insertBefore(btn, chips.firstChild);
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden && on) frame(); });
  apply();
})();

/* Cành đào, cành mai hai bên trang (chỉ hiện trên màn hình rộng) */
(function () {
  const flower = (x, y, r, petal, core, i) => `<g class="orn" style="animation-delay:${(i % 5) * .4}s">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - r * .65}" rx="${r * .52}" ry="${r * .68}" fill="${petal}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .3}" fill="${core}"/></g>`;
  const lixi = (x, y) => `<g class="swing" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}v14" stroke="#c9952a" stroke-width="1.5"/><rect x="${x - 10}" y="${y + 14}" width="20" height="30" rx="2" fill="#d7261e"/><path d="M${x - 10} ${y + 14}l10 9 10-9" fill="#b51d16"/><circle cx="${x}" cy="${y + 31}" r="6" fill="#ffd23f"/></g>`;
  const blooms = [[100, 36, 11], [82, 62, 9], [118, 70, 12], [56, 96, 11], [76, 112, 8], [142, 104, 11], [160, 122, 8], [104, 112, 9], [34, 150, 10], [62, 162, 12], [90, 150, 8], [128, 158, 11], [170, 168, 10], [148, 186, 8],
    [24, 214, 9], [52, 228, 11], [84, 206, 10], [112, 214, 12], [146, 232, 10], [176, 222, 8], [40, 270, 10], [72, 280, 8], [128, 274, 11], [162, 282, 9], [100, 250, 8], [112, 48, 7], [46, 112, 7], [132, 92, 7]];
  const svg = (petal, core, pot, band) => `
  <svg viewBox="0 0 200 450" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="100" cy="440" rx="95" ry="9" fill="#c9952a" opacity=".22"/>
    <g fill="none" stroke="#6b3f1d" stroke-linecap="round">
      <path d="M102 372C92 320 112 280 100 225S92 110 100 40" stroke-width="10"/>
      <path d="M100 300C70 290 55 260 40 270M102 285C135 275 140 260 162 282M101 235C70 225 55 190 34 150M104 225C140 210 150 175 170 168M100 180C78 160 74 120 56 96M98 160C118 140 120 110 142 104M99 110C88 90 84 75 82 62M99 100C108 90 114 78 118 70M60 225L24 214M146 232L176 222M62 165L46 112" stroke-width="4"/>
    </g>
    ${blooms.map(([x, y, r], i) => flower(x, y, r, petal, core, i)).join('')}
    ${lixi(62, 232)}${lixi(142, 196)}${lixi(80, 292)}
    <path d="M58 366h84l-10 66H68z" fill="${pot}"/><rect x="52" y="356" width="96" height="14" rx="5" fill="${pot}"/><rect x="66" y="388" width="68" height="14" fill="${band}"/>
    <rect x="8" y="402" width="46" height="36" rx="4" fill="#2e6b30"/><path d="M8 420h46M31 402v36" stroke="#d9c07a" stroke-width="3"/>
    <rect x="150" y="396" width="30" height="42" rx="3" fill="#d7261e" transform="rotate(8 165 417)"/><circle cx="165" cy="417" r="8" fill="#ffd23f" />
  </svg>`;
  const mk = (cls, html) => { const d = document.createElement('div'); d.className = 'side ' + cls; d.innerHTML = html; document.body.appendChild(d); };
  mk('left', svg('#ff7fa8', '#c2185b', '#a3201c', '#ffd23f'));
  mk('right', svg('#ffc81f', '#e8720c', '#1f5f8b', '#f4e3b5'));
})();
