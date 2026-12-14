/* Trang trí Giáng sinh: tuyết rơi + dây đèn */
(function () {
  const KEY = 'english-start-snow';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = true; try { const v = localStorage.getItem(KEY); on = v === null ? !reduce : v === '1'; } catch {}

  // dây đèn
  const lights = document.createElement('div'); lights.className = 'lights';
  const ul = document.createElement('ul'); lights.appendChild(ul); document.body.appendChild(lights);
  const hdr = document.querySelector('.top');
  const fitLights = () => {
    lights.style.setProperty('--hh', (hdr ? hdr.offsetHeight : 56) + 'px');
    const n = Math.max(12, Math.round(innerWidth / 38)); ul.innerHTML = '<li></li>'.repeat(n);
  };
  fitLights(); addEventListener('resize', fitLights);

  // tuyết
  const cv = document.createElement('canvas'); cv.id = 'snow'; document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); let W, H, flakes = [], raf = 0;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener('resize', size);
  const make = top => ({ x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1.5 + Math.random() * 3.5, v: .4 + Math.random() * 1.1, ph: Math.random() * 6.28, sw: .3 + Math.random() * .8 });
  const count = () => Math.min(110, Math.round(innerWidth / 14));
  const frame = () => {
    ctx.clearRect(0, 0, W, H);
    while (flakes.length < count()) flakes.push(make(false));
    flakes.forEach(f => {
      f.y += f.v; f.ph += .015; f.x += Math.sin(f.ph) * f.sw;
      if (f.y > H + 8) Object.assign(f, make(true));
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.shadowColor = 'rgba(120,160,220,.7)'; ctx.shadowBlur = 4; ctx.fill();
    });
    raf = requestAnimationFrame(frame);
  };
  const apply = () => { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); cv.style.display = on ? '' : 'none'; if (on) frame(); btn.textContent = on ? '❄️' : '🚫'; btn.title = on ? 'Tắt tuyết rơi' : 'Bật tuyết rơi'; };

  const btn = document.createElement('button'); btn.className = 'chip btn-ghost'; btn.id = 'snowbtn';
  btn.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {} apply(); };
  const chips = document.querySelector('.chips'); chips.insertBefore(btn, chips.firstChild);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else if (on) frame(); });
  apply();
})();

/* Cây thông & hộp quà hai bên trang (chỉ hiện trên màn hình rộng) */
(function () {
  const gift = (x, y, w, h, box, rib) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${box}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h * .22}" rx="3" fill="#000" opacity=".12"/>
    <rect x="${x + w / 2 - 4}" y="${y}" width="8" height="${h}" fill="${rib}"/>
    <rect x="${x}" y="${y + h / 2 - 4}" width="${w}" height="8" fill="${rib}"/>
    <ellipse cx="${x + w / 2 - 8}" cy="${y - 4}" rx="9" ry="6" fill="${rib}" transform="rotate(-25 ${x + w / 2 - 8} ${y - 4})"/>
    <ellipse cx="${x + w / 2 + 8}" cy="${y - 4}" rx="9" ry="6" fill="${rib}" transform="rotate(25 ${x + w / 2 + 8} ${y - 4})"/>
    <circle cx="${x + w / 2}" cy="${y - 3}" r="4" fill="${rib}" stroke="#000" stroke-opacity=".15"/>`;
  const orn = [[78, 112, '#ff4d4d'], [120, 100, '#ffd23f'], [62, 178, '#4aa8ff'], [108, 168, '#ff4d4d'], [140, 186, '#ffd23f'], [50, 252, '#ffd23f'], [96, 240, '#3ddc84'],
    [138, 262, '#ff4d4d'], [160, 278, '#4aa8ff'], [38, 318, '#ff4d4d'], [84, 310, '#ffd23f'], [126, 326, '#3ddc84'], [166, 330, '#ffd23f']];
  const svg = (g1, g2, g3, star) => `
  <svg viewBox="0 0 200 450" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e9e57"/><stop offset="1" stop-color="#0f5c2e"/></linearGradient>
      <radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6a8"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="440" rx="95" ry="9" fill="#a9c4e6" opacity=".35"/>
    <rect x="89" y="348" width="22" height="46" fill="#6b3f1d"/>
    <polygon points="100,26 58,122 142,122" fill="url(#gr)"/>
    <polygon points="100,78 44,190 156,190" fill="url(#gr)"/>
    <polygon points="100,138 30,272 170,272" fill="url(#gr)"/>
    <polygon points="100,206 16,356 184,356" fill="url(#gr)"/>
    <path d="M62 114q38 14 76 0M50 180q50 20 100 0M36 262q64 26 128 0M22 344q78 30 156 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <path d="M70 100q30 12 60 0M58 168q42 16 84 0M44 252q56 22 112 0M30 336q70 26 140 0" fill="none" stroke="#ffd23f" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>
    ${orn.map(([x, y, c], i) => `<circle class="orn" style="animation-delay:${(i % 5) * .35}s" cx="${x}" cy="${y}" r="5.5" fill="${c}"/><circle cx="${x - 1.8}" cy="${y - 1.8}" r="1.6" fill="#fff" opacity=".8"/>`).join('')}
    <circle class="star-glow" cx="100" cy="24" r="26" fill="url(#gl)"/>
    <polygon class="star" points="100,4 106,18 121,19 110,29 113,44 100,36 87,44 90,29 79,19 94,18" fill="${star}" stroke="#d69a00" stroke-width="1.2"/>
    ${gift(14, 392, 66, 48, g1[0], g1[1])}
    ${gift(30, 356, 34, 36, g3[0], g3[1])}
    ${gift(92, 408, 52, 32, g2[0], g2[1])}
    ${gift(150, 418, 38, 22, g1[1], g1[0])}
  </svg>`;
  const mk = (cls, html) => { const d = document.createElement('div'); d.className = 'side ' + cls; d.innerHTML = html; document.body.appendChild(d); };
  mk('left', svg(['#d32f2f', '#fff'], ['#ffc107', '#2e7d32'], ['#1e88e5', '#ffeb3b'], '#ffd23f'));
  mk('right', svg(['#2e7d32', '#ffd23f'], ['#8e24aa', '#fff'], ['#d32f2f', '#fff'], '#ffe066'));
})();
