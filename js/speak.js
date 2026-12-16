/* Luyện nói: thu giọng người dùng, nhận dạng (Web Speech API), chấm điểm và phát lại.
   Cần Chrome / Edge, có Internet, và cho phép micro. */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------- Chấm điểm (hàm thuần, có thể test bằng node) ---------- */
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const nz = s => String(s).toLowerCase().replace(/\b(\d+)\b/g, (m, d) => NUMW[+d] || m).replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const wsim = (a, b) => { const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; };
function alignWords(T, A) {
  const n = T.length, m = A.length;
  const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), P = Array.from({ length: n + 1 }, () => Array(m + 1).fill(''));
  for (let i = 1; i <= n; i++) { D[i][0] = i; P[i][0] = 'u'; }
  for (let j = 1; j <= m; j++) { D[0][j] = j; P[0][j] = 'i'; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const s = D[i - 1][j - 1] + (1 - wsim(T[i - 1], A[j - 1])), u = D[i - 1][j] + 1, ins = D[i][j - 1] + 1, best = Math.min(s, u, ins);
    D[i][j] = best; P[i][j] = best === s ? 's' : best === u ? 'u' : 'i';
  }
  const res = Array(n).fill(null); let i = n, j = m, extras = 0;
  while (i > 0 || j > 0) {
    const p = P[i][j];
    if (p === 's') { res[i - 1] = { heard: A[j - 1], sim: wsim(T[i - 1], A[j - 1]) }; i--; j--; }
    else if (p === 'u') i--; else { extras++; j--; }
  }
  return { res, extras };
}
/* target: câu cần đọc. alts: [{t, c}] các cách nhận dạng (xếp theo độ tin cậy giảm dần) */
function scorePron(target, alts) {
  const shown = target.split(/\s+/), T = shown.map(nz);
  let best = null;
  (alts || []).forEach((alt, rank) => {
    const variants = [nz(alt.t)];
    if (T.length === 1) variants.push(nz(alt.t).replace(/ /g, ''));
    variants.forEach(v => {
      const A = v.split(' ').filter(Boolean); if (!A.length) return;
      let { res, extras } = alignWords(T, A);
      let words = shown.map((w, k) => ({ w, sim: res[k] ? res[k].sim : 0, heard: res[k] ? res[k].heard : '' }));
      const fs = wsim(T.join(''), A.join(''));   // “icecream” ≈ “ice cream”
      if (A.length !== T.length && fs > .92) { words = shown.map(w => ({ w, sim: fs, heard: A.join(' ') })); extras = 0; }
      const avg = words.reduce((s, x) => s + x.sim, 0) / words.length;
      const exact = avg > .999 && extras === 0;
      const conf = alt.c > 0 ? alt.c : .85;
      let score = exact ? 75 + 25 * conf : Math.min(89, 85 * Math.max(0, avg - .05 * extras));
      score = Math.max(0, Math.min(100, Math.round(score - rank * 2)));
      if (!best || score > best.score) best = { score, words, extras, heard: alt.t, exact };
    });
  });
  return best || { score: 0, words: shown.map(w => ({ w, sim: 0, heard: '' })), extras: 0, heard: '', exact: false };
}
function pronTips(r) {
  const tips = [];
  r.words.forEach(x => {
    if (x.sim >= .85) return;
    const t = nz(x.w), h = x.heard;
    if (!h) tips.push(`Chưa nghe thấy từ “${x.w}” — hãy đọc rõ và tách từng từ.`);
    else if (h.length < t.length && t.startsWith(h)) tips.push(`“${x.w}”: bạn bị thiếu âm cuối (nghe thành “${h}”). Hãy bật rõ âm cuối.`);
    else if (h.length > t.length && h.startsWith(t)) tips.push(`“${x.w}”: bạn đọc thừa âm cuối (nghe thành “${h}”).`);
    else tips.push(`“${x.w}” nghe giống “${h}”. Nghe lại mẫu và so sánh với phiên âm.`);
  });
  return tips;
}
if (typeof module !== 'undefined') module.exports = { scorePron, pronTips, nz };

/* ---------- Thu âm + nhận dạng ---------- */
let stopListening = () => { };
function listenOnce() {
  return new Promise(async resolve => {
    if (!SR) return resolve({ error: 'unsupported' });
    let stream, mr = null, chunks = [], alts = [], err = null, ended = false, tm;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return resolve({ error: 'denied' }); }
    try { mr = new MediaRecorder(stream); mr.ondataavailable = e => e.data.size && chunks.push(e.data); mr.start(); } catch { mr = null; }
    const rec = new SR(); rec.lang = 'en-US'; rec.maxAlternatives = 5; rec.interimResults = false; rec.continuous = false;
    const finish = () => {
      if (ended) return; ended = true; clearTimeout(tm);
      const done = () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = chunks.length ? new Blob(chunks, { type: (mr && mr.mimeType) || 'audio/webm' }) : null;
        resolve({ alts, blob, error: alts.length ? null : (err || 'nospeech') });
      };
      if (mr && mr.state !== 'inactive') { mr.onstop = done; try { mr.stop(); } catch { done(); } } else done();
    };
    rec.onresult = e => { const r = e.results[0]; for (let i = 0; i < r.length; i++) alts.push({ t: r[i].transcript, c: r[i].confidence }); };
    rec.onerror = e => { err = e.error; };
    rec.onend = finish;
    tm = setTimeout(() => { try { rec.stop(); } catch { } setTimeout(finish, 900); }, 9000);
    stopListening = () => { try { rec.stop(); } catch { finish(); } };
    try { rec.start(); } catch { finish(); }
  });
}

const PRON_ERR = {
  unsupported: 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy mở web bằng Google Chrome hoặc Microsoft Edge.',
  denied: 'Bạn chưa cho phép dùng micro. Bấm biểu tượng ổ khóa cạnh thanh địa chỉ → cho phép Micro, rồi thử lại.',
  nospeech: 'Chưa nghe thấy giọng nói. Hãy đọc to hơn, đến gần micro và thử lại.',
  'no-speech': 'Chưa nghe thấy giọng nói. Hãy đọc to hơn, đến gần micro và thử lại.',
  network: 'Nhận dạng giọng nói cần kết nối Internet. Hãy kiểm tra mạng rồi thử lại.',
  'not-allowed': 'Bạn chưa cho phép dùng micro (hoặc trang đang chạy ở chế độ không cho dùng micro). Hãy mở web trực tiếp bằng Chrome/Edge và cho phép micro.',
  'service-not-allowed': 'Trình duyệt không cho phép nhận dạng giọng nói ở trang này. Hãy mở web trực tiếp bằng Chrome/Edge.',
  'audio-capture': 'Không tìm thấy micro. Hãy cắm micro hoặc kiểm tra thiết bị ghi âm.',
};

/* ---------- Giao diện luyện nói ---------- */
function sayThen(text, cb, rate = .85) {
  if (!('speechSynthesis' in window)) return cb && cb();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = rate;
  try { if (voice) u.voice = voice; } catch { }
  u.onend = () => cb && cb(); u.onerror = () => cb && cb();
  speechSynthesis.speak(u);
}
function pronWidget(box, w, onResult) {
  let url = null, busy = false, audio = null, best = 0;
  box.innerHTML = `<div class="pw">
    <div class="row"><button class="btn light" data-m>🔊 Nghe mẫu</button><button class="btn light" data-ms>🐢 Mẫu chậm</button></div>
    <button class="mic" data-mic title="Bấm để nói">🎤</button>
    <div class="pw-st">Bấm micro rồi đọc: <b>${w.en}</b></div>
    <div class="pw-res"></div></div>`;
  const mic = $('[data-mic]', box), st = $('.pw-st', box), out = $('.pw-res', box);
  $('[data-m]', box).onclick = () => say(w.en);
  $('[data-ms]', box).onclick = () => say(w.en, .5);
  const stopAudio = () => { if (audio) { audio.pause(); audio = null; } };
  const playMine = cb => { if (!url) return; stopAudio(); audio = new Audio(url); audio.onended = () => cb && cb(); audio.play().catch(() => { }); };
  mic.onclick = async () => {
    if (busy) { stopListening(); return; }
    busy = true; stopAudio(); speechSynthesis.cancel();
    mic.classList.add('rec'); mic.textContent = '⏹'; st.innerHTML = 'Đang nghe… hãy đọc <b>' + w.en + '</b> (bấm ⏹ khi xong)'; out.innerHTML = '';
    const r = await listenOnce();
    busy = false; mic.classList.remove('rec'); mic.textContent = '🎤';
    if (r.error) { st.innerHTML = '<span class="bad-t">' + (PRON_ERR[r.error] || ('Lỗi: ' + r.error)) + '</span>'; return; }
    if (url) URL.revokeObjectURL(url); url = r.blob ? URL.createObjectURL(r.blob) : null;
    const s = scorePron(w.en, r.alts), cls = s.score >= 80 ? 'good' : s.score >= 55 ? 'mid' : 'low';
    best = Math.max(best, s.score);
    const verdict = s.score >= 90 ? 'Phát âm rất chuẩn! 🎉' : s.score >= 80 ? 'Tốt lắm! Gần như chuẩn 👏' : s.score >= 55 ? 'Khá ổn, còn vài chỗ cần sửa 💪' : 'Chưa rõ, hãy nghe mẫu rồi thử chậm hơn 🐢';
    const tips = pronTips(s);
    st.textContent = 'Kết quả lần này:';
    out.innerHTML = `<div class="score ${cls}"><b>${s.score}</b><span>/100</span></div><p class="verdict">${verdict}</p>
      <div class="pchips">${s.words.map(x => `<span class="pc ${x.sim >= .85 ? 'good' : x.sim >= .55 ? 'mid' : 'low'}">${x.w}${x.sim < .85 && x.heard ? `<small>nghe: ${x.heard}</small>` : ''}</span>`).join('')}</div>
      <p class="heard">Hệ thống nghe thấy: <b>“${s.heard || '…'}”</b></p>
      ${typeof ipa === 'function' && ipa(w) ? `<p class="heard">Phiên âm chuẩn: <b>${ipa(w)}</b></p>` : ''}
      ${tips.length ? `<ul class="ptips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
      <div class="row">${url ? '<button class="btn light" data-mine>▶ Nghe lại giọng bạn</button><button class="btn light" data-cmp>🔁 So sánh: mẫu → bạn</button>' : ''}</div>`;
    $('[data-mine]', out)?.addEventListener('click', () => playMine());
    $('[data-cmp]', out)?.addEventListener('click', () => sayThen(w.en, () => playMine()));
    if (s.score >= 80) beep(true);
    onResult && onResult(s.score, best);
  };
  return { destroy() { stopListening(); stopAudio(); if (url) URL.revokeObjectURL(url); } };
}

/* câu hỏi dạng nói cho phiên bài tập */
function qSpeak(w) {
  return {
    w,
    mount(box, submit) {
      box.innerHTML = `<div class="big-emoji">${w.e}</div><div class="prompt">${w.en}</div><div class="ipa">${ipa(w)}</div><p class="sub">${w.vi}</p>
        <div id="pwbox"></div><div class="row" style="margin-top:14px"><button class="btn light" data-skip>Bỏ qua</button><button class="btn" data-go disabled>Từ tiếp theo →</button></div>`;
      let best = 0;
      const pw = pronWidget($('#pwbox', box), w, (_, b) => { best = b; $('[data-go]', box).disabled = false; });
      if (typeof onLeave === 'function') onLeave(() => pw.destroy());
      $('[data-go]', box).onclick = () => { pw.destroy(); submit(best >= 70, w.en, true); };
      $('[data-skip]', box).onclick = () => { pw.destroy(); submit(false, w.en, true); };
      setTimeout(() => say(w.en), 200);
    }
  };
}
