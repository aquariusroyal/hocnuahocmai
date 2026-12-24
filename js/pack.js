/* Nạp gói từ vựng dạng gọn: mỗi mục = [từ, nghĩa, emoji, ví dụ, dịch ví dụ] */
window.EX = window.EX || {};
window.PACK = (level, id, title, emoji, tip, rows) => {
  LEVELS.find(l => l.id === level).lessons.push({ id, title, emoji, tip, words: rows.map(r => [r[0], r[1], r[2]]) });
  rows.forEach(r => { const k = r[0].toLowerCase(); if (r[3] && !window.EX[k]) window.EX[k] = [r[3], r[4]]; });
};
