/* English Start – logic ứng dụng */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');

/* ---------- Dữ liệu ---------- */
const seenWords = new Set();                       // mỗi từ chỉ xuất hiện 1 lần trong toàn bộ web
LEVELS.forEach(lv => {
  lv.lessons.forEach(ls => {
    ls.level = lv;
    ls.words = ls.words.filter(w => { const k = w[0].toLowerCase(); if (seenWords.has(k)) return false; seenWords.add(k); return true; })
      .map(([en, vi, e]) => ({ en, vi, e, lesson: ls }));
  });
  lv.lessons = lv.lessons.filter(ls => ls.words.length >= 6);   // bỏ bài quá ít từ sau khi khử trùng
});
const LESSONS = LEVELS.flatMap(l => l.lessons);
const ALL = (() => { const seen = new Set(); return LESSONS.flatMap(l => l.words).filter(w => !seen.has(w.en.toLowerCase()) && seen.add(w.en.toLowerCase())); })();
const getLesson = id => LESSONS.find(l => l.id === id);

const ACTS = [
  { k: 'learn', name: 'Học từ', ico: '🃏', desc: 'Thẻ ghi nhớ' },
  { k: 'mcq', name: 'Trắc nghiệm', ico: '✅', desc: 'Chọn nghĩa đúng' },
  { k: 'listen', name: 'Nghe & chọn', ico: '🎧', desc: 'Luyện nghe' },
  { k: 'type', name: 'Gõ từ', ico: '⌨️', desc: 'Luyện viết' },
  { k: 'scramble', name: 'Xếp chữ', ico: '🧩', desc: 'Sắp xếp lại' },
  { k: 'speak', name: 'Luyện nói', ico: '🎤', desc: 'Nói & chấm phát âm' },
];

/* ---------- Lưu trữ ---------- */
const SAVE = 'english-start-v1';
const fresh = () => ({ xp: 0, streak: 0, last: '', done: {}, learned: {}, mute: false, srs: {}, fav: {}, daily: {}, goal: 50, placed: 0 });
let S = (() => { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(SAVE) || '{}')); } catch { return fresh(); } })();
const save = () => { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch {} updateChips(); };
const dayStr = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
function touchDay() {
  const now = new Date(), t = dayStr(now);
  if (S.last === t) return;
  const y = new Date(now); y.setDate(y.getDate() - 1);
  S.streak = S.last === dayStr(y) ? S.streak + 1 : 1;
  S.last = t; save();
}
function updateChips() { $('#xp').textContent = S.xp; $('#streak').textContent = S.streak; $('#mute').textContent = S.mute ? '🔕' : '🔔'; }
function addXP(n) { S.xp += n; S.daily[dayNum()] = todayXP() + n; save(); }
const bestOf = (lid, k) => S.done[lid + ':' + k] || 0;
function record(lid, k, pct) { const key = lid + ':' + k; if (pct > (S.done[key] || 0)) S.done[key] = pct; save(); }
const lessonDone = l => ACTS.filter(a => bestOf(l.id, a.k) >= 60).length;
const starsOf = p => p >= 90 ? '⭐⭐⭐' : p >= 70 ? '⭐⭐' : p >= 50 ? '⭐' : '';

/* ---------- Tiện ích ---------- */
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const isPhrase = w => w.en.split(' ').length > 2;
const ipa = w => { const v = (window.IPA || {})[w.en.toLowerCase()]; return v ? '/' + v + '/' : ''; };
const exOf = w => (window.EX || {})[w.en.toLowerCase()];
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hl = (s, p) => s.replace(new RegExp(escRe(p), 'i'), m => `<mark>${m}</mark>`);
const exHTML = (w, say) => { const e = exOf(w); return e ? `<div class="exs"><b>Ví dụ:</b> ${hl(e[0], w.en)} ${say ? '<button class="spk sm" data-sx>🔊</button>' : ''}<br><i>${e[1]}</i></div>` : ''; };
function bindSx(root, w) { $('[data-sx]', root)?.addEventListener('click', e => { e.stopPropagation(); const x = exOf(w); if (x) say(x[0]); }); }
const PRAISE = ['Tuyệt vời! 🎉', 'Chính xác! 👏', 'Giỏi lắm! 💪', 'Quá đỉnh! 🌟', 'Đúng rồi! ✨'];
let cleanups = [];
const onLeave = f => cleanups.push(f);

/* ---------- Âm thanh ---------- */
let voice = null;
function pickVoice() { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /en-US/i.test(v.lang) && /(aria|jenny|google|samantha|zira)/i.test(v.name)) || vs.find(v => /^en-US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null; }
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(t, rate = .85) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate; if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
let ac;
function beep(ok) {
  if (S.mute) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const seq = ok ? [[660, 0], [880, .09]] : [[220, 0], [160, .12]];
    seq.forEach(([f, t]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ok ? 'sine' : 'sawtooth'; o.frequency.value = f; g.gain.value = .06; o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + .16); });
  } catch {}
}
function confetti() {
  const d = document.createElement('div'); d.className = 'confetti';
  d.innerHTML = Array.from({ length: 34 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .8}s">${pick(['🌸', '🌼', '🧧', '🎆', '🏮', '⭐'])}</i>`).join('');
  document.body.appendChild(d); setTimeout(() => d.remove(), 3800);
}

/* ---------- Phạm vi từ vựng ---------- */
function scopePool(s) {
  if (s === 'all') return ALL;
  if (/^L\d$/.test(s)) return LEVELS.find(l => l.id === +s[1]).lessons.flatMap(l => l.words);
  return getLesson(s)?.words || ALL;
}
function scopeName(s) {
  if (s === 'all') return 'Tất cả các bài';
  if (/^L\d$/.test(s)) return LEVELS.find(l => l.id === +s[1]).name;
  const l = getLesson(s); return l ? l.title : 'Tất cả';
}
function distract(w, pool, n) {
  const ph = isPhrase(w), ok = x => x.en !== w.en && x.vi !== w.vi && isPhrase(x) === ph;
  let c = shuffle(pool.filter(ok)).slice(0, n);
  if (c.length < n) c = c.concat(shuffle(ALL.filter(x => ok(x) && !c.includes(x))).slice(0, n - c.length));
  return c;
}

/* ---------- Các dạng câu hỏi ---------- */
function qMcq(w, pool) {
  const dir = Math.random() < .5 ? 'ev' : 've', opts = shuffle([w, ...distract(w, pool, 3)]);
  return {
    w,
    mount(box, submit) {
      box.innerHTML = `<div class="big-emoji">${w.e}</div><div class="prompt">${dir === 'ev' ? w.en + ' <button class="spk" data-say>🔊</button>' : w.vi}</div>${dir === 'ev' ? '<div class="ipa">' + ipa(w) + '</div>' : ''}
        <p class="sub">${dir === 'ev' ? 'Nghĩa tiếng Việt là gì?' : 'Chọn từ tiếng Anh đúng'}</p>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${dir === 'ev' ? o.vi : o.en}</button>`).join('')}</div>`;
      if (dir === 'ev') say(w.en);
      $('[data-say]', box)?.addEventListener('click', () => say(w.en));
      const btns = $$('.opt', box);
      btns.forEach(b => b.onclick = () => {
        const ok = opts[+b.dataset.i] === w;
        b.classList.add(ok ? 'right' : 'wrong'); btns[opts.indexOf(w)].classList.add('right'); btns.forEach(x => x.disabled = true);
        submit(ok, dir === 'ev' ? w.vi : w.en);
      });
    }
  };
}
function qListen(w, pool) {
  const opts = shuffle([w, ...distract(w, pool, 3)]);
  return {
    w,
    mount(box, submit) {
      box.innerHTML = `<p class="sub">Nghe và chọn từ bạn nghe được</p><button class="spk huge" data-say>🔊</button>
        <p><button class="btn light" data-slow style="padding:6px 14px;font-size:.9rem">🐢 Nghe chậm</button></p>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${o.en}</button>`).join('')}</div>`;
      setTimeout(() => say(w.en), 250);
      $('[data-say]', box).onclick = () => say(w.en);
      $('[data-slow]', box).onclick = () => say(w.en, .5);
      const btns = $$('.opt', box);
      btns.forEach(b => b.onclick = () => {
        const ok = opts[+b.dataset.i] === w;
        b.classList.add(ok ? 'right' : 'wrong'); btns[opts.indexOf(w)].classList.add('right'); btns.forEach(x => x.disabled = true);
        submit(ok, w.en + ' = ' + w.vi);
      });
    }
  };
}
function qType(w) {
  const hint = w.en.split(' ').map(x => x[0] + '_'.repeat(x.length - 1)).join('  ');
  return {
    w,
    mount(box, submit) {
      box.innerHTML = `<div class="big-emoji">${w.e}</div><div class="prompt">${w.vi}</div><p class="sub">Gõ bằng tiếng Anh</p>
        <div class="hint">${hint}</div><input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Nhập đáp án…">
        <div class="row"><button class="btn light" data-say>🔊 Gợi ý âm</button><button class="btn" data-chk>Kiểm tra</button></div>`;
      const inp = $('.inp', box); inp.focus();
      $('[data-say]', box).onclick = () => { say(w.en); inp.focus(); };
      const check = () => { if (!inp.value.trim()) return; inp.disabled = true; $('[data-chk]', box).disabled = true; const ok = norm(inp.value) === norm(w.en); inp.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; say(w.en); submit(ok, w.en); };
      $('[data-chk]', box).onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    }
  };
}
function qScramble(w) {
  const letters = !isPhrase(w);
  const orig = letters ? w.en.replace(/[^A-Za-z]/g, '').toUpperCase().split('') : w.en.split(' ');
  let t = shuffle(orig), n = 0; while (t.join('|') === orig.join('|') && n++ < 8) t = shuffle(orig);
  let tiles = t.map((x, i) => ({ x, id: i })), placed = [];
  return {
    w,
    mount(box, submit) {
      let locked = false;
      const draw = () => {
        box.innerHTML = `<div class="big-emoji">${w.e}</div><div class="prompt" style="font-size:1.5rem">${w.vi}</div>
          <p class="sub">${letters ? 'Sắp xếp các chữ cái thành từ đúng' : 'Sắp xếp các từ thành câu đúng'} <button class="spk" data-say>🔊</button></p>
          <div class="slots">${placed.map(p => `<button class="tile" data-p="${p.id}">${p.x}</button>`).join('')}</div>
          <div class="bank">${tiles.filter(x => !placed.includes(x)).map(p => `<button class="tile" data-b="${p.id}">${p.x}</button>`).join('')}</div>
          <button class="btn" data-chk ${placed.length === tiles.length && !locked ? '' : 'disabled'}>Kiểm tra</button>`;
        $('[data-say]', box).onclick = () => say(w.en);
        if (locked) return;
        $$('[data-b]', box).forEach(b => b.onclick = () => { placed.push(tiles.find(x => x.id == b.dataset.b)); draw(); });
        $$('[data-p]', box).forEach(b => b.onclick = () => { placed = placed.filter(x => x.id != b.dataset.p); draw(); });
        $('[data-chk]', box).onclick = () => {
          locked = true; const ans = placed.map(p => p.x).join(letters ? '' : ' ');
          const ok = norm(ans) === norm(w.en); draw(); say(w.en); submit(ok, w.en);
        };
      };
      draw();
    }
  };
}
const MAKERS = { mcq: qMcq, listen: qListen, type: qType, scramble: qScramble, speak: qSpeak };

/* ---------- Phiên làm bài ---------- */
function session({ title, backHref, qs, lessonId, kind, again }) {
  let i = 0, correct = 0, locked = false;
  app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${backHref}" title="Thoát">✕</a><div class="bar"><i id="pb" style="width:0"></i></div><b id="pc"></b></div>
    <div class="qbox" id="qbox"></div><div class="fb" id="fb"></div></div>`;
  const box = $('#qbox'), fb = $('#fb');
  const next = () => {
    if (i >= qs.length) return finish();
    locked = false; fb.className = 'fb'; fb.innerHTML = '';
    $('#pb').style.width = (i / qs.length * 100) + '%'; $('#pc').textContent = `${i + 1}/${qs.length}`;
    qs[i].mount(box, submit);
  };
  function submit(ok, ans, instant) {
    if (locked) return; locked = true;
    if (ok) { correct++; addXP(10); } beep(ok); srsAnswer(qs[i].w, ok);
    if (instant) { i++; next(); return; }
    const w = qs[i].w;
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<div><b>${ok ? pick(PRAISE) : 'Chưa đúng. Đáp án:'}</b>${ok ? '' : '<div>' + ans + '</div>'}
      ${w ? `<div class="fbx"><span class="ipa">${w.en} ${ipa(w)}</span>${exHTML(w, true)}</div>` : ''}${qs[i].note ? `<div class="fbx">💡 ${qs[i].note}</div>` : ''}</div><button class="btn" id="nx">${i === qs.length - 1 ? 'Xem kết quả' : 'Tiếp tục'}</button>`;
    if (w) bindSx(fb, w);
    const nx = $('#nx'); nx.onclick = () => { i++; next(); }; nx.focus();
  }
  function finish() {
    const pct = Math.round(correct / qs.length * 100);
    if (lessonId) record(lessonId, kind, pct);
    addXP(correct >= qs.length / 2 ? 20 : 5);
    if (pct >= 70) { confetti(); beep(true); }
    result({ title, emoji: pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪', stars: starsOf(pct),
      lines: [`Đúng ${correct}/${qs.length} câu (${pct}%)`, `+${correct * 10 + (correct >= qs.length / 2 ? 20 : 5)} XP`], again, back: backHref, msg: pct >= 70 ? 'Bạn học rất tốt!' : 'Hãy ôn lại và thử lần nữa nhé!' });
  }
  next();
}
function result({ title, emoji, stars, lines, again, back, msg }) {
  app.innerHTML = `<div class="sess"><div class="qbox res"><div class="big">${emoji}</div><h1>${title}</h1><div class="stars">${stars || ''}</div>
    ${lines.map(l => `<p>${l}</p>`).join('')}<p class="sub">${msg || ''}</p>
    <div class="row"><button class="btn green" id="again">Chơi lại</button><a class="btn light" href="${back}">Quay lại</a></div></div></div>`;
  $('#again').onclick = again;
}

/* ---------- Trang chủ ---------- */
function home() {
  setNav('home');
  const totalDone = LESSONS.reduce((s, l) => s + (lessonDone(l) >= 4 ? 1 : 0), 0);
  const nextL = LESSONS.find(l => lessonDone(l) < 4) || LESSONS[0];
  const learned = Object.keys(S.learned).length;
  app.innerHTML = `
    <div class="hero"><div class="owl">🐐</div><div style="flex:1;min-width:220px"><h1>Chúc Mừng Năm Mới! Khai xuân học tiếng Anh 🌸</h1>
      <p>${LESSONS.length} bài học · ${ALL.length} từ & câu · 6 kiểu học · ${GAMES.length} trò chơi · Viết lại câu. Mỗi ngày chỉ cần 10 phút!</p>
      <a class="btn" href="#lesson-${nextL.id}">${totalDone ? 'Tiếp tục: ' : 'Bắt đầu: '}${nextL.emoji} ${nextL.title}</a></div></div>
    <div class="stats"><div class="stat"><b>${S.streak}🔥</b><span>Ngày liên tiếp</span></div><div class="stat"><b>${S.xp}⭐</b><span>Điểm XP</span></div>
      <div class="stat"><b>${learned}</b><span>Từ đã học</span></div><div class="stat"><b>${totalDone}/${LESSONS.length}</b><span>Bài hoàn thành</span></div></div>
    ${goalHTML()}
    <h2>Chọn cấp độ</h2><div class="grid">${LEVELS.map(lv => {
      const d = lv.lessons.filter(l => lessonDone(l) >= 4).length;
      return `<a class="card" style="--c:${lv.color}" href="#level-${lv.id}"><div class="ico">${lv.emoji}</div><h3>${lv.name}</h3><p>${lv.sub}</p>
        <div class="bar"><i style="width:${d / lv.lessons.length * 100}%"></i></div><p style="margin:.4em 0 0">${d}/${lv.lessons.length} bài</p></a>`;
    }).join('')}</div>
    <h2>Huy hiệu</h2>${badgesHTML()}
    <h2>Luyện thêm</h2><div class="row" style="justify-content:flex-start"><a class="btn light" href="#rewrite">✍️ Viết lại câu</a><a class="btn light" href="#games">🎮 Vào khu trò chơi (${GAMES.length} trò)</a></div>`;
}

function levelView(id) {
  setNav('home');
  const lv = LEVELS.find(l => l.id === id); if (!lv) return home();
  app.innerHTML = `<a class="crumb" href="#home">← Tất cả cấp độ</a><h1>${lv.emoji} ${lv.name}</h1><p class="sub">${lv.sub}</p>
    <input class="inp" id="lf" autocomplete="off" placeholder="🔍 Lọc ${lv.lessons.length} bài theo tên…" style="width:100%;max-width:100%;margin-bottom:14px">
    <div class="grid">${lv.lessons.map((l, i) => {
      const d = lessonDone(l), best = Math.max(0, ...ACTS.slice(1).map(a => bestOf(l.id, a.k)));
      return `<a class="card" style="--c:${lv.color}" href="#lesson-${l.id}"><div class="ico">${l.emoji}</div><h3>Bài ${i + 1}: ${l.title}</h3>
        <p>${l.words.length} từ · ${d}/${ACTS.length} hoạt động ${d >= 4 ? '✅' : ''}</p><div class="bar"><i style="width:${d / ACTS.length * 100}%"></i></div>
        <p class="stars" style="margin:.4em 0 0">${starsOf(best) || '&nbsp;'}</p></a>`;
    }).join('')}</div>`;
  $('#lf').oninput = e => {
    const k = plain(e.target.value);
    $$('.grid .card', app).forEach(c => c.style.display = plain($('h3', c).textContent).includes(k) ? '' : 'none');
  };
}

function lessonView(id) {
  setNav('home');
  const l = getLesson(id); if (!l) return home();
  const idx = l.level.lessons.indexOf(l);
  app.innerHTML = `<a class="crumb" href="#level-${l.level.id}">← ${l.level.name}</a><h1>${l.emoji} ${l.title}</h1>
    <div class="tip">💡 <b>Mẹo:</b> ${l.tip}</div>
    <h2>Từ vựng <small style="font-weight:400;color:var(--mut)">(bấm vào từ để nghe, xem ví dụ và luyện nói)</small></h2>
    <div class="words">${l.words.map((w, i) => `<button class="word" data-i="${i}"><em>${w.e}</em><span><b>${w.en}</b><small class="ipa">${ipa(w)}</small><small>${w.vi}</small></span></button>`).join('')}</div>
    <div class="exbox" id="exbox" hidden></div>
    <h2>Hoạt động</h2><div class="acts">${ACTS.map(a => {
      const b = bestOf(l.id, a.k);
      return `<a class="act ${b >= 60 ? 'done' : ''}" href="#${a.k === 'learn' ? 'learn' : 'quiz'}-${l.id}${a.k === 'learn' ? '' : '-' + a.k}"><span class="ico">${a.ico}</span><span><b>${a.name}</b><small>${b ? 'Tốt nhất: ' + b + '% ' + starsOf(b) : a.desc}</small></span></a>`;
    }).join('')}</div>
    <h2>Chơi game với bài này</h2><div class="acts">
      ${GAMES.map(g => `<a class="act" href="#game-${g.k}-${l.id}"><span class="ico">${g.ico}</span><span><b>${g.name}</b><small>${g.short}</small></span></a>`).join('')}</div>
    <p style="margin-top:20px">${idx < l.level.lessons.length - 1 ? `<a class="btn light" href="#lesson-${l.level.lessons[idx + 1].id}">Bài tiếp theo →</a>` : ''}</p>`;
  let pw = null; onLeave(() => pw && pw.destroy());
  $$('.word', app).forEach(b => b.onclick = () => {
    const w = l.words[+b.dataset.i], eb = $('#exbox'); say(w.en);
    $$('.word', app).forEach(x => x.classList.toggle('sel', x === b));
    eb.hidden = false;
    eb.innerHTML = `<div class="exhead"><span class="big-emoji" style="font-size:2.6rem">${w.e}</span><div><b class="prompt" style="font-size:1.5rem">${w.en}</b> <button class="spk sm" data-w>🔊</button> ${favBtn(w)}<div class="ipa">${ipa(w)}</div><div>${w.vi}</div></div></div>
      ${exHTML(w, true) || ''}<details class="mic-d"><summary>🎤 Luyện nói từ này</summary><div id="pwl"></div></details>`;
    $('[data-w]', eb).onclick = () => say(w.en); bindSx(eb, w); bindFav(eb);
    if (pw) { pw.destroy(); pw = null; }
    $('.mic-d', eb).ontoggle = e => { if (e.target.open && !pw) pw = pronWidget($('#pwl', eb), w); };
    eb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}

/* ---------- Thẻ ghi nhớ ---------- */
function learn(id) {
  setNav('home');
  const l = getLesson(id); if (!l) return home();
  let deck = l.words, i = 0, fpw = null; onLeave(() => fpw && fpw.destroy());
  const draw = () => {
    if (fpw) { fpw.destroy(); fpw = null; }
    const w = deck[i]; S.learned[w.en] = 1; srsSeen(w); save();
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="#lesson-${l.id}">✕</a><div class="bar"><i style="width:${(i + 1) / deck.length * 100}%"></i></div><b>${i + 1}/${deck.length}</b></div>
      <p class="sub" style="text-align:center">Bấm vào thẻ để lật · 🔊 để nghe</p>
      <div class="flash" id="fl"><div class="flash-in"><div class="face"><div class="big-emoji">${w.e}</div><div class="t">${w.en}</div><div class="ipa">${ipa(w)}</div><div><button class="spk" id="sp">🔊</button> ${favBtn(w)}</div></div>
        <div class="face back"><div class="t">${w.vi}</div><div class="ipa">${w.en} ${ipa(w)}</div>${exHTML(w, true)}</div></div></div>
      <div class="row" style="margin-bottom:12px"><button class="btn light" id="mc">🎤 Luyện nói từ này</button></div>
      <div id="pwf" class="pwf" hidden></div>
      <div class="row"><button class="btn light" id="pv" ${i ? '' : 'disabled'}>← Trước</button><button class="btn light" id="sh">🔀 Trộn</button>
      <button class="btn" id="nx">${i === deck.length - 1 ? 'Hoàn thành ✓' : 'Tiếp →'}</button></div></div>`;
    $('#fl').onclick = e => { if (!e.target.closest('button')) $('#fl').classList.toggle('flip'); };
    $('#sp').onclick = () => say(w.en);
    bindSx($('#fl'), w); bindFav($('#fl'));
    $('#mc').onclick = () => { const p = $('#pwf'); p.hidden = !p.hidden; if (!p.hidden && !p.firstChild) { fpw = pronWidget(p, w); } };
    $('#pv').onclick = () => { i--; draw(); };
    $('#sh').onclick = () => { deck = shuffle(deck); i = 0; draw(); };
    $('#nx').onclick = () => {
      if (i === deck.length - 1) { record(l.id, 'learn', 100); addXP(15); confetti(); location.hash = '#lesson-' + l.id; } else { i++; draw(); }
    };
    say(w.en);
  };
  draw();
}

/* ---------- Bài tập trong bài học ---------- */
function quiz(id, kind) {
  setNav('home');
  const l = getLesson(id); if (!l || !MAKERS[kind]) return home();
  const act = ACTS.find(a => a.k === kind);
  const run = () => {
    const N = kind === 'speak' ? 6 : 10, base = shuffle(l.words); let ws = base.slice(0, N);
    if (ws.length < Math.min(N, 8)) ws = ws.concat(shuffle(base).slice(0, Math.min(N, 8) - ws.length));
    session({ title: l.title + ' · ' + act.name, backHref: '#lesson-' + l.id, qs: ws.map(w => MAKERS[kind](w, l.words)), lessonId: l.id, kind, again: run });
  };
  run();
}

/* ---------- Khu trò chơi ---------- */
const GAMES = [
  { k: 'memory', ico: '🧠', name: 'Lật thẻ trí nhớ', short: 'Tìm cặp giống nhau', desc: 'Ghép từ tiếng Anh với nghĩa của nó.' },
  { k: 'match', ico: '🔗', name: 'Nối cặp', short: 'Nối Anh – Việt', desc: 'Nối từ tiếng Anh với nghĩa tiếng Việt qua 3 vòng.' },
  { k: 'balloon', ico: '🎈', name: 'Bắn bóng bay', short: 'Bấm đúng quả bóng', desc: 'Nghe và đọc nghĩa, bấm đúng bóng bay trước khi bay mất.' },
  { k: 'rain', ico: '🌧️', name: 'Mưa chữ', short: 'Gõ trước khi rơi', desc: 'Gõ từ tiếng Anh của hình đang rơi trước khi chạm đất.' },
  { k: 'search', ico: '🔍', name: 'Tìm từ ẩn', short: 'Ô chữ tiếng Anh', desc: 'Tìm các từ tiếng Anh giấu trong bảng chữ cái.' },
  { k: 'race', ico: '🐎', name: 'Đua xuân', short: 'Đua với dê vàng', desc: 'Trả lời đúng để ngựa của bạn về đích trước dê vàng.' },
  { k: 'tf', ico: '✅', name: 'Đúng hay Sai', short: 'Đúng/Sai tốc độ', desc: 'Từ này có đúng nghĩa không? Quyết định thật nhanh.' },
  { k: 'hangman', ico: '🪢', name: 'Đoán chữ', short: 'Đoán từng chữ cái', desc: 'Đoán từng chữ cái, tối đa sai 6 lần.' },
  { k: 'speed', ico: '⚡', name: 'Siêu tốc 60 giây', short: 'Trả lời thật nhanh', desc: 'Trả lời đúng càng nhiều càng tốt.' },
  { k: 'reflex', ico: '🎯', name: 'Phản xạ nhanh', short: 'Nghe và bấm đúng thẻ', desc: 'Nghe + đọc nghĩa, bấm đúng thẻ trước khi hết giờ.' },
];
function gamesHub() {
  setNav('games');
  const opt = (v, t) => `<option value="${v}">${t}</option>`;
  app.innerHTML = `<h1>🎮 Khu trò chơi</h1><p class="sub">Chọn phạm vi từ vựng, rồi chọn một trò chơi.</p>
    <p><select id="scope">${opt('all', '🌍 Tất cả các bài')}${LEVELS.map(lv => `<optgroup label="${lv.name}">${opt('L' + lv.id, 'Cả ' + lv.name)}${lv.lessons.map(l => opt(l.id, l.emoji + ' ' + l.title)).join('')}</optgroup>`).join('')}</select></p>
    <div class="grid">${GAMES.map(g => `<a class="card gcard" data-g="${g.k}" href="#game-${g.k}-all"><div class="ico">${g.ico}</div><h3>${g.name}</h3><p>${g.desc}</p></a>`).join('')}</div>`;
  const sel = $('#scope'), upd = () => $$('[data-g]').forEach(a => a.href = `#game-${a.dataset.g}-${sel.value}`);
  sel.onchange = upd; upd();
}
function game(kind, scope) {
  setNav('games');
  const f = { memory: gMemory, hangman: gHangman, speed: gSpeed, reflex: gReflex, match: gMatch, balloon: gBalloon, rain: gRain, search: gSearch, race: gRace, tf: gTF }[kind];
  if (!f) return gamesHub();
  f(scope || 'all');
}
const gBack = '#games';
function gameOver(o) {
  addXP(o.xp); if (o.good) { confetti(); beep(true); }
  result({ title: o.title, emoji: o.emoji, stars: o.stars, lines: [...o.lines, `+${o.xp} XP`], again: o.again, back: gBack, msg: o.msg });
}

function gMemory(scope) {
  const run = () => {
    const pool = scopePool(scope).filter(w => !isPhrase(w)), n = Math.min(pool.length >= 8 ? 6 : pool.length, 6);
    const ws = shuffle(pool).slice(0, n);
    const cards = shuffle(ws.flatMap(w => [{ w, k: 'en' }, { w, k: 'vi' }]));
    let first = null, busy = false, moves = 0, matched = 0, sec = 0;
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🧠 Lật thẻ · ${scopeName(scope)}</b></div>
      <div class="hud"><span>Lượt: <span id="mv">0</span></span><span>⏱ <span id="tm">0</span>s</span><span>Cặp: <span id="mt">0</span>/${n}</span></div>
      <div class="memgrid">${cards.map((c, i) => `<button class="mem" data-i="${i}">❓</button>`).join('')}</div></div>`;
    const timer = setInterval(() => $('#tm').textContent = ++sec, 1000); onLeave(() => clearInterval(timer));
    $$('.mem').forEach(b => b.onclick = () => {
      const c = cards[+b.dataset.i]; if (busy || b.classList.contains('up') || b.classList.contains('ok')) return;
      b.classList.add('up'); b.innerHTML = c.k === 'en' ? `<b>${c.w.en}</b><small class="ipa">${ipa(c.w)}</small>` : `<span class="e">${c.w.e}</span><b>${c.w.vi}</b>`;
      if (c.k === 'en') say(c.w.en);
      if (!first) { first = { b, c }; return; }
      moves++; $('#mv').textContent = moves;
      if (first.c.w === c.w && first.c.k !== c.k) {
        [first.b, b].forEach(x => x.classList.add('ok')); beep(true); matched++; $('#mt').textContent = matched; first = null;
        if (matched === n) { clearInterval(timer); setTimeout(() => { const st = moves <= n + 2 ? 3 : moves <= n * 2 ? 2 : 1; gameOver({ title: 'Hoàn thành!', emoji: '🧠', good: true, stars: '⭐'.repeat(st), lines: [`${moves} lượt · ${sec} giây`], xp: 10 * n + st * 10, again: run, msg: 'Trí nhớ tuyệt vời!' }); }, 600); }
      } else {
        busy = true; beep(false); const a = first; first = null;
        setTimeout(() => { [a.b, b].forEach(x => { x.classList.remove('up'); x.textContent = '❓'; }); busy = false; }, 900);
      }
    });
  };
  run();
}

function gHangman(scope) {
  const run = () => {
    const pool = scopePool(scope).filter(w => !isPhrase(w) && /^[A-Za-z ]+$/.test(w.en)), words = shuffle(pool).slice(0, 5);
    let r = 0, score = 0;
    const round = () => {
      if (r >= words.length) return gameOver({ title: 'Kết thúc!', emoji: score >= 4 ? '🏆' : '👍', good: score >= 3, stars: starsOf(score / words.length * 100), lines: [`Đoán đúng ${score}/${words.length} từ`], xp: score * 15 + 5, again: run, msg: '' });
      const w = words[r], target = w.en.toUpperCase(); let guessed = new Set(), lives = 6;
      const draw = () => {
        const won = [...target].every(ch => ch === ' ' || guessed.has(ch)), lost = lives <= 0;
        app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><b>🪢 Đoán chữ · Từ ${r + 1}/${words.length}</b></div>
          <div class="qbox"><div class="big-emoji">${w.e}</div><div class="prompt" style="font-size:1.4rem">${w.vi}</div>
          <div class="hud" style="justify-content:center">${'❤️'.repeat(lives)}${'🖤'.repeat(6 - lives)}</div>
          <div class="blanks">${[...target].map(ch => ch === ' ' ? '&nbsp;&nbsp;' : (guessed.has(ch) || lost ? ch : '_')).join(' ')}</div>
          ${won || lost ? `<p><b>${won ? 'Đúng rồi! 🎉' : 'Hết lượt! Đáp án: ' + w.en}</b></p><button class="btn" id="nx">Tiếp tục</button>` :
            `<div class="keys">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(k => `<button class="key ${guessed.has(k) ? (target.includes(k) ? 'hit' : 'miss') : ''}" data-k="${k}" ${guessed.has(k) ? 'disabled' : ''}>${k}</button>`).join('')}</div>`}</div></div>`;
        if (won || lost) { if (won) { score++; beep(true); } else beep(false); say(w.en); $('#nx').onclick = () => { r++; round(); }; $('#nx').focus(); document.onkeydown = null; return; }
        $$('.key').forEach(b => b.onclick = () => guess(b.dataset.k));
      };
      const guess = k => { if (guessed.has(k)) return; guessed.add(k); if (!target.includes(k)) { lives--; beep(false); } draw(); };
      document.onkeydown = e => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) guess(e.key.toUpperCase()); };
      draw();
    };
    onLeave(() => document.onkeydown = null);
    round();
  };
  run();
}

function gSpeed(scope) {
  const run = () => {
    const pool = scopePool(scope), D = 60; let score = 0, combo = 0, bestCombo = 0, left = D, over = false;
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><div class="bar tbar"><i id="tb" style="width:100%"></i></div><b id="tl">${D}</b></div>
      <div class="hud"><span>Điểm: <span id="sc">0</span></span><span>Chuỗi: <span id="cb">0</span>🔥</span></div><div class="qbox" id="qbox"></div></div>`;
    const finish = () => {
      if (over) return; over = true;
      gameOver({ title: 'Hết giờ!', emoji: score >= 20 ? '🚀' : '⚡', good: score >= 10, stars: score >= 25 ? '⭐⭐⭐' : score >= 15 ? '⭐⭐' : score >= 8 ? '⭐' : '', lines: [`Đúng ${score} câu`, `Chuỗi dài nhất: ${bestCombo}`], xp: score * 4, again: run, msg: '' });
    };
    const timer = setInterval(() => { left--; $('#tl').textContent = left; $('#tb').style.width = (left / D * 100) + '%'; if (left <= 0) { clearInterval(timer); finish(); } }, 1000);
    onLeave(() => clearInterval(timer));
    const nextQ = () => {
      if (over) return; const w = pick(pool);
      qMcq(w, pool).mount($('#qbox'), ok => {
        if (ok) { score++; combo++; bestCombo = Math.max(bestCombo, combo); } else combo = 0; beep(ok);
        $('#sc').textContent = score; $('#cb').textContent = combo; setTimeout(nextQ, 450);
      });
    };
    nextQ();
  };
  run();
}

function gReflex(scope) {
  const run = () => {
    const pool = scopePool(scope).filter(w => !isPhrase(w)); let lives = 3, score = 0, dur = 6, timer;
    const round = () => {
      if (lives <= 0) return gameOver({ title: 'Game over!', emoji: score >= 12 ? '🎯' : '😅', good: score >= 8, stars: score >= 15 ? '⭐⭐⭐' : score >= 10 ? '⭐⭐' : score >= 5 ? '⭐' : '', lines: [`Trúng ${score} thẻ`], xp: score * 5, again: run, msg: '' });
      const w = pick(pool), opts = shuffle([w, ...distract(w, pool, 5)]); let done = false, t0 = Date.now();
      app.innerHTML = `<div class="sess"><div class="sess-top"><a href="${gBack}">✕</a><div class="bar tbar"><i id="tb" style="width:100%"></i></div><b>${'❤️'.repeat(lives)}</b></div>
        <div class="hud"><span>Điểm: ${score}</span><span>Tốc độ: ${dur.toFixed(1)}s</span></div>
        <div class="qbox"><p class="sub">Nghe & bấm đúng từ có nghĩa:</p><div class="prompt">${w.vi} <button class="spk" id="sp">🔊</button></div>
        <div class="cards3">${opts.map((o, i) => `<button class="rcard" data-i="${i}"><span class="e">${o.e}</span>${o.en}</button>`).join('')}</div></div></div>`;
      $('#sp').onclick = () => say(w.en); say(w.en);
      const fin = (ok, btn) => {
        if (done) return; done = true; clearInterval(timer); beep(ok);
        if (ok) { score++; dur = Math.max(2.5, dur - .25); btn?.classList.add('right'); } else { lives--; btn?.classList.add('wrong'); }
        $$('.rcard')[opts.indexOf(w)].classList.add('right'); setTimeout(round, 800);
      };
      $$('.rcard').forEach(b => b.onclick = () => fin(opts[+b.dataset.i] === w, b));
      timer = setInterval(() => { const p = (Date.now() - t0) / 1000 / dur; const tb = $('#tb'); if (tb) tb.style.width = Math.max(0, 100 - p * 100) + '%'; if (p >= 1) fin(false); }, 80);
    };
    onLeave(() => clearInterval(timer));
    round();
  };
  run();
}

/* ---------- Router ---------- */
function setNav(k) { $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === k)); }
function route() {
  cleanups.forEach(f => { try { f(); } catch {} }); cleanups = [];
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  document.onkeydown = null;
  const [a, b, c] = location.hash.slice(1).split('-');
  window.scrollTo(0, 0); touchDay();
  switch (a) {
    case 'level': return levelView(+b);
    case 'lesson': return lessonView(b);
    case 'learn': return learn(b);
    case 'quiz': return quiz(b, c);
    case 'rewrite': return b ? rewriteRun(b) : rewriteHub();
    case 'games': return gamesHub();
    case 'review': return reviewView();
    case 'search': return searchView();
    case 'favs': return favsView();
    case 'placement': return placementView();
    case 'dictation': return dictationView();
    case 'stats': return statsView();
    case 'game': return game(b, c);
    default: return home();
  }
}
$('#mute').onclick = () => { S.mute = !S.mute; save(); };
$('#reset').onclick = e => { e.preventDefault(); if (confirm('Xóa toàn bộ tiến độ học?')) { S = fresh(); save(); location.hash = '#home'; route(); } };
window.addEventListener('hashchange', route);
updateChips(); route();
