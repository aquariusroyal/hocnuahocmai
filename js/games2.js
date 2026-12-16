/* Trò chơi mở rộng: Nối cặp, Bắn bóng bay, Mưa chữ, Tìm từ ẩn, Đua tuần lộc, Đúng/Sai tốc độ
   (dùng các hàm chung của app.js: scopePool, say, beep, gameOver, onLeave, gBack...) */
const wordsOnly = (scope, f) => scopePool(scope).filter(w => !isPhrase(w) && (!f || f(w)));
const rnd = n => Math.random() * n | 0;

/* ---------- 🔗 Nối cặp ---------- */
function gMatch(scope) {
  const run = () => {
    const pool = wordsOnly(scope), ROUNDS = 3, N = Math.min(5, pool.length);
    let r = 0, mistakes = 0, sec = 0;
    const timer = setInterval(() => { const t = $('#tm'); if (t) t.textContent = ++sec; }, 1000); onLeave(() => clearInterval(timer));
    const round = () => {
      if (r >= ROUNDS) {
        clearInterval(timer); const st = mistakes <= 2 ? 3 : mistakes <= 6 ? 2 : 1;
        return gameOver({ title: 'Nối xong rồi!', emoji: '🔗', good: true, stars: '⭐'.repeat(st), lines: [`${ROUNDS * N} cặp · ${mistakes} lần nối sai · ${sec} giây`], xp: ROUNDS * N * 4 + st * 10, again: run, msg: '' });
      }
      const ws = shuffle(pool).slice(0, N); let L = null, R = null, left = N;
      app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🔗 Nối cặp · Vòng ${r + 1}/${ROUNDS}</b></div>
        <div class="hud"><span>Sai: ${mistakes}</span><span>⏱ <span id="tm">${sec}</span>s</span></div><p class="sub" style="text-align:center">Nối từ tiếng Anh với nghĩa tiếng Việt</p>
        <div class="cols2"><div>${shuffle(ws).map(w => `<button class="mt" data-s="L" data-k="${w.en}">${w.en}</button>`).join('')}</div>
        <div>${shuffle(ws).map(w => `<button class="mt" data-s="R" data-k="${w.en}">${w.e} ${w.vi}</button>`).join('')}</div></div></div>`;
      $$('.mt').forEach(b => b.onclick = () => {
        if (b.classList.contains('ok')) return;
        const side = b.dataset.s; if (side === 'L') say(b.dataset.k);
        const cur = side === 'L' ? L : R; if (cur) cur.classList.remove('sel');
        if (side === 'L') L = b; else R = b; b.classList.add('sel');
        if (L && R) {
          if (L.dataset.k === R.dataset.k) {
            [L, R].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); }); beep(true); L = R = null;
            if (--left === 0) { r++; setTimeout(round, 700); }
          } else {
            mistakes++; beep(false); const a = L, c = R; L = R = null;
            [a, c].forEach(x => x.classList.add('bad')); setTimeout(() => [a, c].forEach(x => x.classList.remove('bad', 'sel')), 450);
          }
        }
      });
    };
    round();
  };
  run();
}

/* ---------- 🎈 Bắn bóng bay ---------- */
function gBalloon(scope) {
  const run = () => {
    const pool = wordsOnly(scope); let lives = 3, score = 0, dur = 9, target = null, over = false;
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🎈 Bắn bóng bay</b><b id="lv" style="margin-left:auto"></b></div>
      <div class="qbox" style="min-height:0;padding:10px"><p class="sub" style="margin:0">Bấm vào quả bóng có từ tiếng Anh của:</p><div class="prompt" id="tg"></div><div class="hud" style="justify-content:center"><span>Điểm: <span id="sc">0</span></span></div></div>
      <div class="sky" id="sky"></div></div>`;
    const sky = $('#sky'), COL = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    const hearts = () => $('#lv').textContent = '❤️'.repeat(Math.max(lives, 0)) + '🖤'.repeat(3 - Math.max(lives, 0));
    const end = () => { if (over) return; over = true; clearInterval(spawnT); gameOver({ title: 'Hết bóng rồi!', emoji: '🎈', good: score >= 8, stars: score >= 15 ? '⭐⭐⭐' : score >= 8 ? '⭐⭐' : score >= 3 ? '⭐' : '', lines: [`Bạn bắn trúng ${score} quả`], xp: score * 6, again: run, msg: '' }); };
    const lose = () => { lives--; beep(false); hearts(); if (lives <= 0) end(); };
    const setTarget = () => { target = pick(pool); $('#tg').innerHTML = `${target.e} ${target.vi} <button class="spk sm" id="tsp">🔊</button>`; $('#tsp').onclick = () => say(target.en); say(target.en); spawn(target); };
    function spawn(w) {
      if (over) return; const b = document.createElement('div'); b.className = 'balloon'; b.textContent = w.en; b.dataset.en = w.en;
      b.style.left = (3 + Math.random() * 72) + '%'; b.style.background = pick(COL); b.style.animationDuration = dur + 's';
      b.onpointerdown = () => {
        if (over || b.classList.contains('pop')) return;
        if (w === target) { b.classList.add('pop'); beep(true); score++; $('#sc').textContent = score; dur = Math.max(4.5, dur - .25); setTimeout(() => b.remove(), 200); setTarget(); }
        else { b.classList.add('pop'); setTimeout(() => b.remove(), 200); lose(); }
      };
      b.onanimationend = () => { const was = !b.classList.contains('pop'); b.remove(); if (was && w === target && !over) { lose(); if (!over) setTarget(); } };
      sky.appendChild(b);
    }
    const spawnT = setInterval(() => {
      if (over) return; const hasT = $$('.balloon', sky).some(x => x.dataset.en === target.en && !x.classList.contains('pop'));
      spawn(hasT ? pick(pool.filter(x => x !== target)) || pick(pool) : target);
    }, 1200);
    onLeave(() => { over = true; clearInterval(spawnT); });
    hearts(); setTarget();
  };
  run();
}

/* ---------- 🌧️ Mưa chữ (gõ từ trước khi chạm đất) ---------- */
function gRain(scope) {
  const run = () => {
    const pool = wordsOnly(scope, w => /^[A-Za-z]+$/.test(w.en) && w.en.length <= 9); let lives = 5, score = 0, over = false, last = 0, since = 0, drops = [];
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🌧️ Mưa chữ</b><b id="lv" style="margin-left:auto"></b></div>
      <div class="hud"><span>Điểm: <span id="sc">0</span></span><span>Gõ từ tiếng Anh của hình rơi xuống, rồi nhấn Enter hoặc đợi tự nhận</span></div>
      <div class="rain" id="rain"></div><div style="text-align:center"><input class="inp" id="rin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ tại đây…"></div></div>`;
    const field = $('#rain'), inp = $('#rin'); inp.focus();
    const hearts = () => $('#lv').textContent = '❤️'.repeat(Math.max(lives, 0));
    const spawn = () => {
      const w = pick(pool.filter(x => !drops.some(d => d.w === x))) || pick(pool); const el = document.createElement('div'); el.className = 'drop';
      el.innerHTML = `<span class="e">${w.e}</span><span>${w.vi}</span>`; el.style.left = (2 + Math.random() * 62) + '%'; field.appendChild(el); drops.push({ w, el, y: -50 });
    };
    const kill = (d, ok) => { d.el.classList.add(ok ? 'hit' : 'miss'); setTimeout(() => d.el.remove(), 250); drops = drops.filter(x => x !== d); };
    const tryHit = () => {
      const v = norm(inp.value); if (!v) return; const d = drops.find(x => norm(x.w.en) === v);
      if (d) { kill(d, true); say(d.w.en); beep(true); score++; $('#sc').textContent = score; inp.value = ''; }
    };
    inp.oninput = tryHit; inp.onkeydown = e => { if (e.key === 'Enter') { if (!drops.some(x => norm(x.w.en) === norm(inp.value))) { inp.value = ''; beep(false); } } };
    let raf;
    const loop = t => {
      if (over) return; const dt = Math.min(50, t - (last || t)); last = t; since += dt;
      const H = field.clientHeight, v = (.045 + Math.min(score, 30) * .0025) * dt;
      if (since > Math.max(1100, 2600 - score * 55)) { since = 0; spawn(); }
      drops.slice().forEach(d => { d.y += v; d.el.style.transform = `translateY(${d.y}px)`; if (d.y > H - 44) { kill(d, false); lives--; beep(false); hearts(); } });
      if (lives <= 0) { over = true; return gameOver({ title: 'Mưa ngập rồi!', emoji: '🌧️', good: score >= 10, stars: score >= 20 ? '⭐⭐⭐' : score >= 10 ? '⭐⭐' : score >= 4 ? '⭐' : '', lines: [`Bạn gõ đúng ${score} từ`], xp: score * 5, again: run, msg: '' }); }
      raf = requestAnimationFrame(loop);
    };
    onLeave(() => { over = true; cancelAnimationFrame(raf); });
    hearts(); spawn(); raf = requestAnimationFrame(loop);
  };
  run();
}

/* ---------- 🔍 Tìm từ ẩn ---------- */
function gSearch(scope) {
  const run = () => {
    const pool = wordsOnly(scope, w => /^[A-Za-z]{3,8}$/.test(w.en)), SZ = 10, ws = shuffle(pool).slice(0, Math.min(6, pool.length));
    const grid = Array.from({ length: SZ }, () => Array(SZ).fill('')), placed = [], dirs = [[0, 1], [1, 0], [1, 1]];
    ws.forEach(w => {
      const word = w.en.toUpperCase();
      for (let t = 0; t < 300; t++) {
        const [dr, dc] = pick(dirs), r = rnd(SZ), c = rnd(SZ), er = r + dr * (word.length - 1), ec = c + dc * (word.length - 1);
        if (er >= SZ || ec >= SZ) continue;
        let fit = true; for (let k = 0; k < word.length; k++) { const ch = grid[r + dr * k][c + dc * k]; if (ch && ch !== word[k]) { fit = false; break; } }
        if (!fit) continue;
        for (let k = 0; k < word.length; k++) grid[r + dr * k][c + dc * k] = word[k];
        placed.push({ w, word, r, c, dr, dc, found: false }); break;
      }
    });
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (let r = 0; r < SZ; r++) for (let c = 0; c < SZ; c++) if (!grid[r][c]) grid[r][c] = A[rnd(26)];
    let sec = 0, start = null, mistakes = 0;
    const timer = setInterval(() => { const t = $('#tm'); if (t) t.textContent = ++sec; }, 1000); onLeave(() => clearInterval(timer));
    app.innerHTML = `<div class="sess" style="max-width:760px"><div class="sess-top"><a href="${gBack}">✕</a><b>🔍 Tìm từ ẩn</b><b style="margin-left:auto">⏱ <span id="tm">0</span>s</b></div>
      <p class="sub" style="text-align:center">Bấm chữ đầu rồi bấm chữ cuối của từ tiếng Anh (ngang, dọc hoặc chéo xuống).</p>
      <div class="wsbox"><div class="wsgrid" style="grid-template-columns:repeat(${SZ},1fr)">${grid.map((row, r) => row.map((ch, c) => `<button class="wc" data-r="${r}" data-c="${c}">${ch}</button>`).join('')).join('')}</div>
      <ul class="wslist">${placed.map((p, i) => `<li id="wl${i}">${p.w.e} ${p.w.vi} <small>(${p.word.length} chữ)</small></li>`).join('')}</ul></div></div>`;
    const cell = (r, c) => $(`.wc[data-r="${r}"][data-c="${c}"]`);
    const clear = () => { $$('.wc.st').forEach(x => x.classList.remove('st')); start = null; };
    $$('.wc').forEach(b => b.onclick = () => {
      const r = +b.dataset.r, c = +b.dataset.c;
      if (!start) { start = { r, c }; b.classList.add('st'); return; }
      const dr = Math.sign(r - start.r), dc = Math.sign(c - start.c), lr = Math.abs(r - start.r), lc = Math.abs(c - start.c);
      if ((lr && lc && lr !== lc) || (!lr && !lc)) { clear(); start = { r, c }; b.classList.add('st'); return; }
      const len = Math.max(lr, lc) + 1, cells = Array.from({ length: len }, (_, k) => [start.r + dr * k, start.c + dc * k]);
      const str = cells.map(([y, x]) => grid[y][x]).join(''), rev = [...str].reverse().join('');
      const hit = placed.find(p => !p.found && (p.word === str || p.word === rev));
      clear();
      if (hit) {
        hit.found = true; cells.forEach(([y, x]) => cell(y, x).classList.add('found')); beep(true); say(hit.w.en);
        $('#wl' + placed.indexOf(hit)).classList.add('done'); $('#wl' + placed.indexOf(hit)).innerHTML += ` — <b>${hit.w.en}</b>`;
        if (placed.every(p => p.found)) { clearInterval(timer); const st = mistakes <= 2 ? 3 : mistakes <= 5 ? 2 : 1; setTimeout(() => gameOver({ title: 'Tìm đủ rồi!', emoji: '🔍', good: true, stars: '⭐'.repeat(st), lines: [`${placed.length} từ · ${sec} giây · ${mistakes} lần chọn sai`], xp: placed.length * 10 + st * 10, again: run, msg: '' }), 700); }
      } else { mistakes++; beep(false); }
    });
  };
  run();
}

/* ---------- 🛷 Đua tuần lộc ---------- */
function gRace(scope) {
  const run = () => {
    const pool = wordsOnly(scope), GOAL = 10; let me = 0, bot = 0, over = false, wrong = 0, bt;
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🛷 Đua tuần lộc · về đích trước nhé!</b></div>
      <div class="track"><div class="lane"><span class="runner" id="me">🛷</span><span class="flag">🏁</span></div><div class="lane"><span class="runner" id="bt">🦌</span><span class="flag">🏁</span></div></div>
      <div class="qbox" id="qbox"></div></div>`;
    const pos = () => { $('#me').style.left = Math.min(me / GOAL, 1) * 84 + '%'; $('#bt').style.left = Math.min(bot / GOAL, 1) * 84 + '%'; };
    const end = win => { if (over) return; over = true; clearTimeout(bt); gameOver({ title: win ? 'Bạn thắng! 🎉' : 'Tuần lộc về nhất!', emoji: win ? '🏆' : '🦌', good: win, stars: win ? (wrong <= 2 ? '⭐⭐⭐' : '⭐⭐') : '', lines: [`Bạn đi ${me}/${GOAL} · Tuần lộc ${bot}/${GOAL}`, `${wrong} câu sai`], xp: win ? 50 + (GOAL - wrong) * 2 : 12 + me * 2, again: run, msg: win ? '' : 'Thử lại, lần này bạn sẽ nhanh hơn!' }); };
    const botStep = () => { if (over) return; bot++; pos(); if (bot >= GOAL) return end(false); bt = setTimeout(botStep, 4200 + Math.random() * 2400); };
    bt = setTimeout(botStep, 5000); onLeave(() => { over = true; clearTimeout(bt); });
    const next = () => {
      if (over) return;
      qMcq(pick(pool), pool).mount($('#qbox'), ok => {
        beep(ok); if (ok) { me++; pos(); if (me >= GOAL) return end(true); } else wrong++;
        setTimeout(next, 450);
      });
    };
    pos(); next();
  };
  run();
}

/* ---------- ✅❌ Đúng hay Sai tốc độ ---------- */
function gTF(scope) {
  const run = () => {
    const pool = wordsOnly(scope), D = 45; let score = 0, lives = 3, left = D, over = false, cur = null, streak = 0, best = 0;
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><div class="bar tbar"><i id="tb" style="width:100%"></i></div><b id="tl">${D}</b></div>
      <div class="hud"><span>Điểm: <span id="sc">0</span></span><span id="lv"></span><span>Chuỗi: <span id="cb">0</span>🔥</span></div>
      <div class="qbox" id="qbox"></div><p class="sub" style="text-align:center">Phím tắt: ← Sai · → Đúng</p></div>`;
    const hearts = () => $('#lv').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
    const end = () => { if (over) return; over = true; clearInterval(tm); gameOver({ title: 'Hết lượt!', emoji: '✅', good: score >= 12, stars: score >= 25 ? '⭐⭐⭐' : score >= 15 ? '⭐⭐' : score >= 7 ? '⭐' : '', lines: [`Đúng ${score} câu`, `Chuỗi dài nhất: ${best}`], xp: score * 3 + best, again: run, msg: '' }); };
    const tm = setInterval(() => { left--; $('#tl').textContent = left; $('#tb').style.width = left / D * 100 + '%'; if (left <= 0) end(); }, 1000);
    onLeave(() => { over = true; clearInterval(tm); });
    const answer = said => {
      if (over || !cur) return; const ok = said === cur.truth; cur = null; beep(ok);
      if (ok) { score++; streak++; best = Math.max(best, streak); } else { lives--; streak = 0; hearts(); }
      $('#sc').textContent = score; $('#cb').textContent = streak;
      const q = $('#qbox'); q.classList.add(ok ? 'flash-ok' : 'flash-bad'); setTimeout(() => { q.classList.remove('flash-ok', 'flash-bad'); }, 250);
      if (lives <= 0) return end(); setTimeout(next, 220);
    };
    const next = () => {
      if (over) return; const w = pick(pool), truth = Math.random() < .5, other = pick(distract(w, pool, 3)) || w; cur = { w, truth: truth || other === w };
      const vi = cur.truth ? w.vi : other.vi;
      $('#qbox').innerHTML = `<div class="prompt" style="font-size:2.4rem">${w.en} <button class="spk" id="sp">🔊</button></div><div class="ipa">${ipa(w)}</div>
        <div style="font-size:1.4rem;margin:10px 0 4px">có nghĩa là</div><div class="prompt" style="color:var(--pri)">“${vi}”</div>
        <div class="row" style="margin-top:18px"><button class="btn" style="background:var(--bad);box-shadow:0 4px 0 var(--bad-d);min-width:130px" id="no">✖ Sai</button><button class="btn green" style="min-width:130px" id="yes">✔ Đúng</button></div>`;
      $('#sp').onclick = () => say(w.en); $('#yes').onclick = () => answer(true); $('#no').onclick = () => answer(false); say(w.en);
    };
    document.onkeydown = e => { if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false); };
    hearts(); next();
  };
  run();
}
