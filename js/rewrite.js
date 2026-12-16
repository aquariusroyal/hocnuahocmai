/* ✍️ Viết lại câu: đề cho câu gốc + yêu cầu, người học gõ câu mới, hệ thống so khớp đáp án chấp nhận */
const RW_CONTR = [[/\bwon't\b/g, 'will not'], [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/n't\b/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/'ve\b/g, ' have']];
function rwNorm(s) {
  s = String(s).toLowerCase().replace(/[’‘`]/g, "'");
  RW_CONTR.forEach(([r, t]) => s = s.replace(r, t));
  return s.replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
const rwOk = (inp, item) => { const n = rwNorm(inp); return !!n && item.a.some(a => rwNorm(a) === n); };
if (typeof module !== 'undefined') module.exports = { rwNorm, rwOk };

function qRewrite(it) {
  return {
    note: it.note,
    mount(box, submit) {
      const toks = shuffle(it.a[0].replace(/[.?!]+$/, '').split(/\s+/));
      box.innerHTML = `<p class="sub" style="margin:0 0 6px">📝 ${it.task}</p>
        <div class="rw-src">“${it.s}” <button class="spk sm" data-say title="Nghe câu gốc">🔊</button></div><div style="font-size:1.4rem">⬇️</div>
        <textarea class="inp rw-in" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu viết lại của bạn…"></textarea>
        <div class="bank" id="wb" hidden>${toks.map(t => `<button class="tile" data-t="${t}">${t}</button>`).join('')}</div>
        <div class="row"><button class="btn light" data-hint>💡 Gợi ý từ</button><button class="btn light" data-clr>🧹 Xóa</button><button class="btn" data-chk>Kiểm tra</button></div>`;
      const inp = $('.rw-in', box); inp.focus();
      $('[data-say]', box).onclick = () => say(it.s);
      $('[data-hint]', box).onclick = () => { $('#wb', box).hidden = false; inp.focus(); };
      $('[data-clr]', box).onclick = () => { inp.value = ''; inp.focus(); };
      $$('.tile', box).forEach(t => t.onclick = () => { inp.value = (inp.value.trim() + ' ' + t.dataset.t).trim() + ' '; t.disabled = true; t.style.opacity = .4; inp.focus(); });
      const check = () => {
        if (!inp.value.trim()) return; const ok = rwOk(inp.value, it);
        inp.disabled = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; $('[data-chk]', box).disabled = true;
        say(ok ? inp.value : it.a[0]); submit(ok, it.a.join('  /  '));
      };
      $('[data-chk]', box).onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); check(); } };
    }
  };
}

function rewriteHub() {
  setNav('rewrite');
  const sets = window.REWRITE || [];
  if (!sets.length) { app.innerHTML = '<h1>✍️ Viết lại câu</h1><p class="sub">Chưa có dữ liệu bài tập.</p>'; return; }
  const total = sets.reduce((n, s) => n + s.items.length, 0);
  app.innerHTML = `<h1>✍️ Viết lại câu</h1><p class="sub">${sets.length} bộ · ${total} câu. Đọc câu gốc và yêu cầu, rồi gõ lại câu mới (phủ định, nghi vấn, quá khứ, bị động, điều kiện, tường thuật…). Dùng viết tắt như don't hay I'm đều được.</p>
    ${LEVELS.map(L => {
      const ss = sets.filter(s => s.level === L.id); if (!ss.length) return '';
      return `<h2>${L.emoji} ${L.name}</h2><div class="grid">${ss.map(s => {
        const b = bestOf('rw-' + s.id, 'rewrite');
        return `<a class="card" style="--c:${L.color}" href="#rewrite-${s.id}"><div class="ico">${s.emoji}</div><h3>${s.title}</h3>
          <p>${s.items.length} câu</p><div class="bar"><i style="width:${b}%"></i></div><p class="stars" style="margin:.4em 0 0">${b ? b + '% ' + starsOf(b) : '&nbsp;'}</p></a>`;
      }).join('')}</div>`;
    }).join('')}`;
}

function rewriteRun(id) {
  setNav('rewrite');
  const s = (window.REWRITE || []).find(x => x.id === id); if (!s) return rewriteHub();
  const run = () => {
    app.innerHTML = `<div class="sess"><div class="sess-top"><a href="#rewrite">✕</a><b>${s.emoji} ${s.title}</b></div><div class="tip" style="margin:0 0 14px">💡 ${s.tip}</div><div id="go"></div></div>`;
    const go = document.createElement('div');
    $('#go').innerHTML = `<div class="row"><button class="btn green" id="st">Bắt đầu (${s.items.length} câu)</button></div>`;
    $('#st').onclick = () => session({ title: s.title, backHref: '#rewrite', qs: shuffle(s.items).map(qRewrite), lessonId: 'rw-' + s.id, kind: 'rewrite', again: run });
  };
  run();
}
