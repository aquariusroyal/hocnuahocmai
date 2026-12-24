/* English Start – chức năng mở rộng: ôn tập, sổ từ, tra từ, xếp lớp, chính tả, tiến độ */

const SRS_DAYS = [1, 2, 4, 7, 15, 30];                       // khoảng cách ôn theo từng hộp
const dayNum = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
let _wmap;
const wordMap = () => _wmap || (_wmap = new Map(ALL.map(w => [w.en.toLowerCase(), w])));
const findW = en => wordMap().get(String(en).toLowerCase());

/* ---------- Ôn tập ngắt quãng ---------- */
function srsAnswer(w, ok) {
  if (!w || !findW(w.en)) return;
  const k = w.en.toLowerCase(), c = S.srs[k];
  if (!ok) S.srs[k] = { b: 0, d: dayNum() };
  else if (c) { if (c.d <= dayNum()) S.srs[k] = { b: Math.min(c.b + 1, SRS_DAYS.length - 1), d: dayNum() + SRS_DAYS[c.b] }; }
  else S.srs[k] = { b: 1, d: dayNum() + SRS_DAYS[1] };
  save();
}
function srsSeen(w) { const k = w.en.toLowerCase(); if (!S.srs[k]) S.srs[k] = { b: 0, d: dayNum() + 1 }; }
const dueWords = () => Object.entries(S.srs).filter(([, c]) => c.d <= dayNum()).sort((a, b) => a[1].b - b[1].b || a[1].d - b[1].d).map(([k]) => findW(k)).filter(Boolean);

function mixedQs(words) {
  return words.map((w, i) => {
    const kinds = isPhrase(w) ? [qMcq, qListen, qScramble] : [qMcq, qListen, qType, qScramble];
    return kinds[i % kinds.length](w, w.lesson.words);
  });
}

function reviewView() {
  setNav('review');
  const due = dueWords(), total = Object.keys(S.srs).filter(findW).length;
  const master = Object.entries(S.srs).filter(([k, c]) => c.b >= 4 && findW(k)).length;
  app.innerHTML = `<h1>🔁 Ôn tập</h1><p class="sub">Từ bạn làm sai sẽ quay lại ngay. Từ làm đúng được hẹn ôn sau 1, 2, 4, 7, 15, 30 ngày.</p>
    <div class="stats"><div class="stat"><b>${due.length}</b><span>Cần ôn hôm nay</span></div><div class="stat"><b>${total}</b><span>Từ đang theo dõi</span></div><div class="stat"><b>${master}</b><span>Đã nhớ chắc</span></div></div>
    ${due.length ? `<div class="row"><button class="btn green" id="go">Ôn ${Math.min(due.length, 15)} từ</button></div>` : `<p class="tip">🎉 Hôm nay chưa có từ nào cần ôn. ${total ? 'Hẹn gặp lại ngày mai!' : 'Hãy học một bài trước, từ đã học sẽ xuất hiện ở đây.'}</p>`}`;
  const run = () => {
    const ws = shuffle(dueWords().slice(0, 15));
    if (!ws.length) return reviewView();
    session({ title: 'Ôn tập', backHref: '#review', qs: mixedQs(ws), again: run });
  };
  const b = $('#go'); if (b) b.onclick = run;
}

/* ---------- Sổ từ yêu thích ---------- */
const isFav = w => !!S.fav[w.en.toLowerCase()];
const favBtn = w => `<button class="fav ${isFav(w) ? 'on' : ''}" data-fav="${escAttr(w.en.toLowerCase())}" title="Lưu vào sổ từ">${isFav(w) ? '★' : '☆'}</button>`;
const escAttr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
function bindFav(root, after) {
  $$('[data-fav]', root).forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = b.dataset.fav;
    if (S.fav[k]) delete S.fav[k]; else S.fav[k] = 1;
    save(); b.classList.toggle('on', !!S.fav[k]); b.textContent = S.fav[k] ? '★' : '☆';
    if (after) after();
  });
}
const wordRow = w => `<div class="wrow"><em>${w.e}</em><div class="wmain"><b>${w.en}</b> <span class="ipa">${ipa(w)}</span><div>${w.vi}</div><a href="#lesson-${w.lesson.id}">${w.lesson.emoji} ${w.lesson.title}</a></div>
  <button class="spk sm" data-sp="${escAttr(w.en)}">🔊</button>${favBtn(w)}</div>`;
function bindRows(root, after) { $$('[data-sp]', root).forEach(b => b.onclick = () => say(b.dataset.sp)); bindFav(root, after); }

function favsView() {
  setNav('search');
  const ws = Object.keys(S.fav).map(findW).filter(Boolean);
  app.innerHTML = `<a class="crumb" href="#search">← Tra từ</a><h1>⭐ Sổ từ của tôi</h1><p class="sub">${ws.length} từ đã lưu</p>
    ${ws.length >= 4 ? '<div class="row" style="justify-content:flex-start;margin-bottom:14px"><button class="btn green" id="go">Luyện các từ này</button></div>' : ''}
    <div class="wlist">${ws.map(wordRow).join('') || '<p class="tip">Bấm dấu ☆ cạnh một từ để lưu vào đây. Cần ít nhất 4 từ để luyện tập.</p>'}</div>`;
  bindRows(app, favsView);
  const run = () => session({ title: 'Sổ từ của tôi', backHref: '#favs', qs: mixedQs(shuffle(ws).slice(0, 12)), again: run });
  const b = $('#go'); if (b) b.onclick = run;
}

/* ---------- Tra từ ---------- */
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
function searchWords(q) {
  const k = plain(q); if (!k) return [];
  const raw = q.toLowerCase().trim(), accented = raw.normalize('NFD') !== raw || raw.includes('đ');
  const rank = w => {
    const en = w.en.toLowerCase(), vi = accented ? w.vi.toLowerCase() : plain(w.vi), key = accented ? raw : k;
    if (en === k || vi === key) return 0;
    if (en.startsWith(k)) return 1;
    if ((' ' + en).includes(' ' + k)) return 2;
    if ((' ' + vi + ' ').includes(' ' + key + ' ')) return 3;
    return k.length > 2 && (en.includes(k) || vi.includes(key)) ? 4 : 9;
  };
  return ALL.map(w => [rank(w), w]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].en.length - b[1].en.length).map(x => x[1]);
}
function searchView() {
  setNav('search');
  const day = ALL[(dayNum() * 7919) % ALL.length];
  app.innerHTML = `<h1>🔍 Tra từ</h1><p class="sub">Tìm trong ${ALL.length} từ & câu, bằng tiếng Anh hoặc tiếng Việt (có dấu hoặc không).</p>
    <input class="inp" id="q" autocomplete="off" spellcheck="false" placeholder="Ví dụ: apple, quả táo, qua tao…">
    <p><a class="btn light" href="#favs">⭐ Sổ từ của tôi (${Object.keys(S.fav).filter(findW).length})</a></p>
    <p class="sub" id="cnt">📅 Từ của ngày hôm nay</p><div class="wlist" id="res"></div>`;
  const res = $('#res'), cnt = $('#cnt'), q = $('#q');
  const draw = () => {
    const found = searchWords(q.value);
    cnt.textContent = !q.value.trim() ? '📅 Từ của ngày hôm nay' : found.length ? `${found.length} kết quả${found.length > 50 ? ' (hiện 50)' : ''}` : 'Không tìm thấy từ nào.';
    res.innerHTML = (q.value.trim() ? found.slice(0, 50) : [day]).map(wordRow).join('');
    bindRows(res);
  };
  q.oninput = draw; draw(); q.focus();
}

/* ---------- Thi xếp lớp ---------- */
function placementView() {
  setNav('home');
  app.innerHTML = `<div class="sess"><div class="qbox res"><div class="big">🎯</div><h1>Thi xếp lớp</h1>
    <p>Mỗi cấp 5 câu, khó dần. Đúng từ 4/5 thì lên cấp tiếp theo. Mất khoảng 3–8 phút.</p><div class="row"><button class="btn green" id="go">Bắt đầu</button><a class="btn light" href="#home">Để sau</a></div></div></div>`;
  $('#go').onclick = () => {
    let li = 0, n = 0, right = 0, qs;
    const load = () => { const pool = LEVELS[li].lessons.flatMap(l => l.words); qs = shuffle(pool).slice(0, 5).map(w => qMcq(w, pool)); n = 0; right = 0; };
    const done = level => {
      const L = LEVELS[level];
      S.placed = L.id; save(); confetti();
      app.innerHTML = `<div class="sess"><div class="qbox res"><div class="big">${L.emoji}</div><h1>Bạn nên học từ ${L.name}</h1><p class="sub">${L.sub}</p>
        <div class="row"><a class="btn green" href="#level-${L.id}">Vào học</a><a class="btn light" href="#home">Trang chủ</a></div></div></div>`;
    };
    const next = () => {
      if (n >= qs.length) {
        if (right < 4) return done(li);
        if (li === LEVELS.length - 1) return done(li);
        li++; load();
      }
      app.innerHTML = `<div class="sess"><div class="sess-top"><a href="#home">✕</a><div class="bar"><i style="width:${(li * 5 + n) / (LEVELS.length * 5) * 100}%"></i></div><b>Cấp ${LEVELS[li].id} · ${n + 1}/5</b></div><div class="qbox" id="qbox"></div></div>`;
      const box = $('#qbox');
      qs[n].mount(box, ok => { if (ok) right++; beep(ok); n++; setTimeout(() => { if (box.isConnected) next(); }, 800); });
    };
    load(); next();
  };
}

/* ---------- Nghe chép chính tả ---------- */
const dictWords = s => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).map(x => x.replace(/'/g, '')).filter(Boolean);
function lcsMarks(target, got) {                              // đánh dấu từ nào của câu gốc đã gõ đúng
  const m = target.length, n = got.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = target[i] === got[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const hit = new Array(m).fill(false);
  for (let i = 0, j = 0; i < m && j < n;) { if (target[i] === got[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return hit;
}
function sentencesOf(level) {
  return LEVELS[level].lessons.flatMap(l => l.words).map(w => {
    const e = exOf(w);
    return e ? { en: e[0], vi: e[1] } : isPhrase(w) ? { en: w.en, vi: w.vi } : null;
  }).filter(Boolean);
}
function qDict(s) {
  return {
    mount(box, submit) {
      box.innerHTML = `<p class="sub">Nghe và gõ lại cả câu</p><button class="spk huge" data-say>🔊</button>
        <p><button class="btn light" data-slow style="padding:6px 14px;font-size:.9rem">🐢 Nghe chậm</button></p>
        <input class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu bạn nghe được…">
        <div class="row"><button class="btn" data-chk>Kiểm tra</button></div>`;
      const inp = $('.inp', box); inp.focus();
      setTimeout(() => { if (inp.isConnected) say(s.en); }, 300);
      $('[data-say]', box).onclick = () => { say(s.en); inp.focus(); };
      $('[data-slow]', box).onclick = () => { say(s.en, .5); inp.focus(); };
      const check = () => {
        if (inp.disabled || !inp.value.trim()) return;
        inp.disabled = true; $('[data-chk]', box).disabled = true;
        const t = dictWords(s.en), g = dictWords(inp.value), hit = lcsMarks(t, g);
        const ok = hit.every(Boolean) && g.length === t.length;
        let k = 0;
        const marked = s.en.split(' ').map(tok => { const c = dictWords(tok).length; if (!c) return tok; const good = hit.slice(k, k + c).every(Boolean); k += c; return `<span class="${good ? 'dg' : 'db'}">${tok}</span>`; }).join(' ');
        this.note = s.vi;
        submit(ok, marked);
      };
      $('[data-chk]', box).onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } };
    }
  };
}
function dictationView() {
  setNav('dictation');
  app.innerHTML = `<h1>✏️ Nghe chép chính tả</h1><p class="sub">Nghe một câu và gõ lại. Mỗi lượt 8 câu. Không cần dấu câu hay chữ hoa.</p>
    <div class="grid">${LEVELS.map((L, i) => `<button class="card" style="--c:${L.color}" data-l="${i}"><div class="ico">${L.emoji}</div><h3>${L.name}</h3><p>${sentencesOf(i).length} câu</p></button>`).join('')}</div>`;
  $$('[data-l]', app).forEach(b => b.onclick = () => {
    const i = +b.dataset.l;
    const run = () => session({ title: 'Chính tả · ' + LEVELS[i].name, backHref: '#dictation', qs: shuffle(sentencesOf(i)).slice(0, 8).map(qDict), again: run });
    run();
  });
}

/* ---------- Tiến độ, mục tiêu, huy hiệu, sao lưu ---------- */
const todayXP = () => S.daily[dayNum()] || 0;
function badgeList() {
  const done = LESSONS.filter(l => lessonDone(l) >= 4).length, learned = Object.keys(S.learned).length;
  const favs = Object.keys(S.fav).length, master = Object.values(S.srs).filter(c => c.b >= 4).length;
  return [['🌱', 'Bài đầu tiên', done >= 1], ['🏅', '10 bài xong', done >= 10], ['🏆', '50 bài xong', done >= 50], ['🎓', 'Hoàn thành tất cả', done >= LESSONS.length],
    ['📚', 'Biết 50 từ', learned >= 50], ['📖', 'Biết 300 từ', learned >= 300], ['🧠', 'Biết 1000 từ', learned >= 1000],
    ['🔥', 'Chuỗi 3 ngày', S.streak >= 3], ['☄️', 'Chuỗi 7 ngày', S.streak >= 7], ['🌋', 'Chuỗi 30 ngày', S.streak >= 30],
    ['💎', '500 XP', S.xp >= 500], ['👑', '5000 XP', S.xp >= 5000], ['⭐', 'Lưu 20 từ', favs >= 20], ['🔁', 'Nhớ chắc 50 từ', master >= 50], ['🎯', 'Đã thi xếp lớp', !!S.placed]];
}
const badgesHTML = () => `<div class="badges">${badgeList().map(([e, n, ok]) => `<span class="badge ${ok ? '' : 'lock'}">${e} ${n}</span>`).join('')}</div>`;
function goalHTML() {
  const x = todayXP(), g = S.goal, due = dueWords().length;
  return `<div class="goal"><div class="goal-top"><b>🎯 Mục tiêu hôm nay: ${x}/${g} XP</b><span>${x >= g ? 'Hoàn thành! 🎉' : 'Còn ' + (g - x) + ' XP'}</span></div>
    <div class="bar"><i style="width:${Math.min(100, x / g * 100)}%"></i></div></div>
    <div class="row quick"><a class="btn" href="#review">🔁 Ôn tập${due ? ' (' + due + ')' : ''}</a><a class="btn light" href="#placement">🎯 Thi xếp lớp</a><a class="btn light" href="#dictation">✏️ Nghe chép</a><a class="btn light" href="#search">🔍 Tra từ</a></div>`;
}

function cleanSave(d) {                                        // chỉ nhận đúng kiểu dữ liệu từ file sao lưu
  if (!d || typeof d !== 'object' || typeof d.xp !== 'number') return null;
  const num = v => Number.isFinite(+v) ? Math.max(0, Math.floor(+v)) : 0;
  const map = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).map(([k, v]) => [k, f(v)]));
  return Object.assign(fresh(), {
    xp: num(d.xp), streak: num(d.streak), last: String(d.last || ''), mute: !!d.mute, placed: num(d.placed), goal: num(d.goal) || 50,
    done: map(d.done, num), learned: map(d.learned, () => 1), fav: map(d.fav, () => 1), daily: map(d.daily, num),
    srs: map(d.srs, c => ({ b: Math.min(num(c && c.b), SRS_DAYS.length - 1), d: num(c && c.d) })),
  });
}

function statsView() {
  setNav('stats');
  const days = Array.from({ length: 7 }, (_, i) => dayNum() - 6 + i), max = Math.max(S.goal, ...days.map(d => S.daily[d] || 0));
  const name = d => ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(d * 864e5).getUTCDay()];
  app.innerHTML = `<h1>📈 Tiến độ của bạn</h1>
    <div class="stats"><div class="stat"><b>${S.xp}⭐</b><span>Tổng XP</span></div><div class="stat"><b>${S.streak}🔥</b><span>Ngày liên tiếp</span></div><div class="stat"><b>${Object.keys(S.learned).length}</b><span>Từ đã học</span></div><div class="stat"><b>${Object.keys(S.fav).length}</b><span>Từ đã lưu</span></div></div>
    <h2>XP 7 ngày qua</h2><div class="chart">${days.map(d => `<div class="col"><span>${S.daily[d] || 0}</span><i style="height:${(S.daily[d] || 0) / max * 110}px"></i><b>${name(d)}</b></div>`).join('')}</div>
    <h2>Mục tiêu mỗi ngày</h2><select id="goal">${[30, 50, 100, 200].map(g => `<option value="${g}" ${g === S.goal ? 'selected' : ''}>${g} XP</option>`).join('')}</select>
    <h2>Huy hiệu</h2>${badgesHTML()}
    <h2>Sao lưu tiến độ</h2><p class="sub">Tiến độ chỉ nằm trong trình duyệt này. Xuất ra file để giữ lại hoặc chuyển sang máy khác.</p>
    <div class="row" style="justify-content:flex-start"><button class="btn" id="exp">⬇️ Xuất file</button><button class="btn light" id="imp">⬆️ Nhập file</button><input type="file" id="file" accept=".json,application/json" hidden></div>`;
  $('#goal').onchange = e => { S.goal = +e.target.value; save(); statsView(); };
  $('#exp').onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'tieng-anh-cho-moi-nguoi-tien-do.json' });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('#imp').onclick = () => $('#file').click();
  $('#file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    let d = null; try { d = cleanSave(JSON.parse(await f.text())); } catch {}
    if (!d) return alert('File này không phải bản sao lưu của Tiếng Anh Cho Mọi Người.');
    if (!confirm('Thay tiến độ hiện tại bằng dữ liệu trong file?')) { e.target.value = ''; return; }
    S = d; save(); statsView();
  };
}
