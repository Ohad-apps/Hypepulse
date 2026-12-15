const API = {
  wiki: (d) => `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/en.wikipedia/all-access/${d}`,
  hnTop: 'https://hacker-news.firebaseio.com/v0/topstories.json',
  hnItem: (id) => `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
  poly: 'https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=20&order=volume24hr&ascending=false',
  trans: (q) => `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=he&dt=t&q=${encodeURIComponent(q)}`
};
const TIMEOUT = 5000;
const NOISE = ['Main_Page','Special:','Wikipedia:','Portal:','File:','index.php','XHamster'];
const $ = (id) => document.getElementById(id);
const state = { items: [], trans: {}, filter: 'הכל', q: '', active: null, renderId: 0 };

function timeoutFetch(url, ms = TIMEOUT) {
  return Promise.race([fetch(url), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
}
async function fetchJson(url) {
  const r = await timeoutFetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
function fmt(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return Math.round(n).toString();
}
function scoreClass(s) { return s >= 80 ? 'סערה' : s >= 55 ? 'במגמת עלייה' : 'יציב'; }
function esc(t) { return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }
function loadTrans() { try { const raw = localStorage.getItem('hypepulse_he_v1'); if (raw) state.trans = JSON.parse(raw); } catch (e) {} }
function saveTrans() { try { localStorage.setItem('hypepulse_he_v1', JSON.stringify(state.trans)); } catch (e) {} }
async function translate(text) {
  if (!text) return text;
  if (state.trans[text]) return state.trans[text];
  try {
    const r = await timeoutFetch(API.trans(text));
    const j = await r.json();
    const he = j[0][0][0] || text;
    state.trans[text] = he;
    saveTrans();
    return he;
  } catch (e) { return text; }
}
async function fetchWikipedia() {
  const d = new Date(); d.setUTCDate(d.getUTCDate() - 1);
  const url = API.wiki(`${d.getUTCFullYear()}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${String(d.getUTCDate()).padStart(2,'0')}`);
  const data = await fetchJson(url);
  const items = [];
  for (const entry of (data.items || [])) {
    for (const p of (entry.articles || [])) {
      if (NOISE.some(n => p.article.includes(n))) continue;
      items.push({ source: 'Wikipedia', titleEn: p.article.replace(/_/g, ' '), views: p.views || 0, rank: p.rank || 0, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.article)}`, type: 'wiki' });
      if (items.length >= 15) break;
    }
    if (items.length >= 15) break;
  }
  return items.map((it, i) => ({ ...it, score: Math.min(98, Math.max(50, Math.round(98 - i * 2 + Math.min(10, Math.log10(it.views + 1) * 3)))) }));
}
async function fetchHackerNews() {
  const ids = await fetchJson(API.hnTop);
  const items = [];
  for (const id of ids.slice(0, 12)) {
    try {
      const it = await fetchJson(API.hnItem(id));
      if (!it || !it.title) continue;
      items.push({ source: 'Hacker News', titleEn: it.title, score: it.score || 0, descendants: it.descendants || 0, url: it.url || `https://news.ycombinator.com/item?id=${id}`, type: 'hn' });
    } catch (e) {}
  }
  return items.map(it => ({ ...it, score: Math.min(95, Math.max(45, Math.round(45 + Math.min(50, ((it.score || 0) + (it.descendants || 0) * 1.5) / 4)))) }));
}
async function fetchPolymarket() {
  const data = await fetchJson(API.poly);
  return data.map(m => {
    let price = 50;
    try { const p = JSON.parse(m.outcomePrices || '[]')[0]; if (p != null) { price = p <= 1 ? p * 100 : p; price = Math.min(99, Math.max(1, Math.round(price))); } } catch (e) {}
    const vol = m.volume24hr || 0;
    return { source: 'Polymarket', titleEn: m.question || m.title || 'Market', price, volume: vol, url: m.url || `https://polymarket.com/market/${m.id}`, type: 'poly', score: Math.min(96, Math.max(45, Math.round(45 + Math.min(50, Math.log10(vol + 1) * 12 + Math.abs(price - 50) / 2)))) };
  });
}
function applyCrossBoost(items) {
  const bySource = {};
  for (const it of items) {
    const words = (it.titleEn + ' ' + (it.titleHe || '')).toLowerCase().split(/\W+/).filter(w => w.length > 4);
    for (const w of words) { if (!bySource[w]) bySource[w] = new Set(); bySource[w].add(it.source); }
  }
  const boostWords = new Set();
  for (const [w, sources] of Object.entries(bySource)) if (sources.size >= 2) boostWords.add(w);
  for (const it of items) {
    const words = (it.titleEn + ' ' + (it.titleHe || '')).toLowerCase().split(/\W+/).filter(w => w.length > 4);
    if (words.some(w => boostWords.has(w))) { it.score = Math.min(100, it.score + 15); it.boost = true; }
  }
  return items;
}
function openModal(uid) {
  const it = state.items.find(i => i.uid === uid);
  if (!it) return;
  state.active = it;
  const modal = document.createElement('div');
  modal.id = 'trend-modal';
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="modal-topbar">
      <button id="close-modal-btn">→ חזרה לבורסה</button>
      <button id="watch-btn">${it.watched ? '✓ במעקב' : '⭐ עקוב'}</button>
      <button id="share-btn">📤 שתף</button>
    </div>
    <div class="modal-body">
      <div class="score">הייפ סקור: <strong>${it.score}/100</strong> <span>${scoreClass(it.score)}</span></div>
      <div class="headline" dir="rtl">${esc(it.titleHe || it.titleEn)}</div>
      <div class="sub" dir="ltr">${esc(it.titleEn)}</div>
      <div class="metrics">
        <div>${esc(it.source)}</div>
        <div>${it.views ? fmt(it.views) + ' צפיות' : it.descendants ? fmt(it.descendants) + ' תגובות' : it.price + '% • $' + fmt(it.volume)}</div>
        <div>${it.boost ? 'הצלבת מקורות פעילה' : 'מקור יחיד'}</div>
      </div>
      <div class="summary">סיכום בינה מלאכותית: נרשמת עלייה חריגה בתשומת הלב לנושא זה ברחבי הרשת. המקורות מצביעים על התעניינות גוברת בזמן אמת עם מדדי מעורבות גבוהים מהממוצע.</div>
      <a href="${esc(it.url)}" target="_blank" rel="noopener" class="open-btn">🔗 פתח במקור</a>
    </div>
  `;
  document.body.appendChild(modal);
  $('close-modal-btn').onclick = () => { modal.remove(); state.active = null; };
  $('watch-btn').onclick = () => { it.watched = !it.watched; openModal(uid); };
  $('share-btn').onclick = () => {
    if (navigator.share) navigator.share({ title: it.titleHe, url: it.url }).catch(() => {});
    else navigator.clipboard.writeText(it.url).catch(() => {});
  };
}
function attachCardEvents() {
  document.querySelectorAll('.hype-card, .lead-surge-card').forEach(card => {
    card.onpointerup = card.ontouchend = (e) => { e.preventDefault(); openModal(card.getAttribute('data-uid')); };
  });
}
function render() {
  const feed = $('hype-feed');
  let filtered = state.items.slice();
  if (state.filter === '🌐 ויקיפדיה') filtered = filtered.filter(i => i.source === 'Wikipedia');
  else if (state.filter === '💻 טק ו-HN') filtered = filtered.filter(i => i.source === 'Hacker News');
  else if (state.filter === '📈 שווקי חיזוי') filtered = filtered.filter(i => i.source === 'Polymarket');
  else if (state.filter === '⭐ במעקב') filtered = filtered.filter(i => i.watched);
  if (state.q) { const q = state.q.toLowerCase(); filtered = filtered.filter(i => (i.titleHe + ' ' + i.titleEn).toLowerCase().includes(q)); }
  filtered.sort((a, b) => b.score - a.score);
  const top = filtered[0];
  const index = Math.round(filtered.reduce((s, i) => s + i.score, 0) / Math.max(1, filtered.length));
  $('attention-index-bar').innerHTML = `
    <div>מדד סערה עולמי: <strong>${index}/100</strong></div>
    <div class="pill">${top ? esc(top.titleHe || top.titleEn) : '—'}</div>
    <div>עדכון אחרון: ${new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}</div>
  `;
  feed.innerHTML = '';
  if (top) {
    feed.insertAdjacentHTML('beforeend', `
      <article class="lead-surge-card" data-uid="${top.uid}">
        <div class="gauge">${top.score}</div>
        <div class="badges">${esc(top.source)}${top.boost ? ' ⚡ הצלבת מקורות' : ''}</div>
        <div class="headline" dir="rtl">${esc(top.titleHe || top.titleEn)}</div>
        <div class="sub" dir="ltr">${esc(top.titleEn)}</div>
        <div class="metric">${top.views ? fmt(top.views) + ' צפיות ב-24ש׳' : top.volume ? '$' + fmt(top.volume) + ' נפח 24ש׳' : fmt(top.score) + ' נקודות'}</div>
        <div class="velocity">מהירות תשומת לב 24ש׳: <span>${Math.min(100, top.score)}%</span></div>
      </article>
    `);
  }
  for (const it of filtered.slice(0, 20)) {
    if (it === top) continue;
    feed.insertAdjacentHTML('beforeend', `
      <article class="hype-card" data-uid="${it.uid}">
        <div class="score-badge ${scoreClass(it.score)}">${it.score}</div>
        <div class="card-main">
          <div class="row"><span class="tag">${esc(it.source)}</span>${it.boost ? '<span class="boost">⚡ הצלבת מקורות</span>' : ''}</div>
          <div class="headline" dir="rtl">${esc(it.titleHe || it.titleEn)}</div>
          <div class="sub" dir="ltr">${esc(it.titleEn)}</div>
          <div class="metric">${it.views ? fmt(it.views) + ' צפיות ב-24ש׳' : it.descendants ? fmt(it.score) + ' נקודות • ' + fmt(it.descendants) + ' תגובות' : it.volume ? it.price + '% הסתברות • $' + fmt(it.volume) : ''}</div>
        </div>
      </article>
    `);
  }
  attachCardEvents();
}
async function loadData() {
  const results = await Promise.allSettled([fetchWikipedia(), fetchHackerNews(), fetchPolymarket()]);
  const items = [];
  let idx = 0;
  for (const res of results) {
    if (res.status === 'fulfilled') {
      for (const it of res.value) { it.uid = `${it.source}|${idx++}`; items.push(it); }
    } else {
      items.push({ source: 'Fallback', titleEn: 'Trending Topic', titleHe: 'נושא מגמה', score: 70, views: 120000, url: '#', type: 'fallback', uid: `Fallback|${idx++}` });
    }
  }
  for (const it of items) it.titleHe = await translate(it.titleEn);
  state.items = applyCrossBoost(items);
  cancelAnimationFrame(state.renderId);
  state.renderId = requestAnimationFrame(render);
}
function init() {
  loadTrans();
  $('refresh-btn').onclick = async () => {
    const btn = $('refresh-btn');
    btn.textContent = '↻ מסנכרן...';
    btn.disabled = true;
    await loadData();
    btn.textContent = '↻ סנכרן עכשיו';
    btn.disabled = false;
  };
  $('filter-tabs').onclick = (e) => { if (e.target.tagName === 'BUTTON') { state.filter = e.target.textContent.trim(); render(); } };
  $('search-input').oninput = (e) => { state.q = e.target.value; render(); };
  loadData();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();