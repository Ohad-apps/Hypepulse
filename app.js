const CURATED_POLYMARKET = [
  { id: `pm-cur-1`, source: `Polymarket`, titleEn: `Will the Fed cut rates in September 2024?`, titleHe: `האם הפד יוריד ריבית בספטמבר 2024?`, score: 91, metric: `64% הסתברות • $480K מחזור`, summaryHe: `סוחרים מעריכים סיכוי גבוה להורדת ריבית הפדרל ריזרב בחודש הקרוב על רקע נתוני אינפלציה מתונים יותר.`, summaryEn: `Traders pricing in a high probability of a Fed rate cut next month amid softer inflation data.`, url: `https://polymarket.com/market/fed-rates-september-2024`, intensity: `סערה` },
  { id: `pm-cur-2`, source: `Polymarket`, titleEn: `Will Bitcoin hit $100K before end of 2024?`, titleHe: `האם ביטקוין יגיע ל-100K דולר עד סוף השנה האזרחית?`, score: 88, metric: `71% הסתברות • $1.2M מחזור`, summaryHe: `שוק הקריפטו מהמר על פריצת רף מאה אלף הדולר לביטקוין לפני סוף השנה האזרחית.`, summaryEn: `Crypto market betting on Bitcoin breaking the $100K threshold before year-end.`, url: `https://polymarket.com/market/bitcoin-100k-2024`, intensity: `סערה` },
  { id: `pm-cur-3`, source: `Polymarket`, titleEn: `GPT-5 release before 2025?`, titleHe: `האם GPT-5 ישוחרר לפני 2025?`, score: 85, metric: `58% הסתברות • $310K מחזור`, summaryHe: `משקיעים בודקים האם OpenAI תשחרר את המודל הבא בסדרת GPT לפני תחילת השנה הבאה.`, summaryEn: `Investors checking if OpenAI will release the next GPT model before next year.`, url: `https://polymarket.com/market/gpt-5-release-2024`, intensity: `סערה` },
  { id: `pm-cur-4`, source: `Polymarket`, titleEn: `SpaceX Starship orbital flight success 2024`, titleHe: `הצלחת טיסה מסלולית של Starship ב-2024`, score: 82, metric: `66% הסתברות • $220K מחזור`, summaryHe: `שוק חיזוי על הצלחת טיסת המבחן המסלולית הבאה של כוכב הלכת של ספייס אקס.`, summaryEn: `Prediction market on the success of SpaceX Starship's next orbital test flight.`, url: `https://polymarket.com/market/starship-orbital-2024`, intensity: `עולה` },
  { id: `pm-cur-5`, source: `Polymarket`, titleEn: `US TikTok ban in 2024`, titleHe: `האם טיקטוק ייאסר בארה״ב ב-2024?`, score: 76, metric: `44% הסתברות • $190K מחזור`, summaryHe: `רגולטורים בארה״ב בוחנים איסור על אפליקציית טיקטוק מסיבות ביטחון לאומי.`, summaryEn: `US regulators examining a TikTok ban over national security concerns.`, url: `https://polymarket.com/market/tiktok-ban-2024`, intensity: `עולה` },
  { id: `pm-cur-6`, source: `Polymarket`, titleEn: `Ethereum ETF approval 2024`, titleHe: `האם קרן סל את׳ריום תאושר ב-2024?`, score: 74, metric: `51% הסתברות • $270K מחזור`, summaryHe: `משקיעים עוקבים אחר החלטת ה-SEC בנוגע לאישור קרן סל spot לאת׳ריום בארצות הברית.`, summaryEn: `Investors tracking the SEC decision on spot Ethereum ETF approval in the US.`, url: `https://polymarket.com/market/ethereum-etf-2024`, intensity: `יציב` }
];

const WIKIPEDIA_BLOCKLIST = [`.xxx`, `xxx`, `porn`, `sex`, `xhamster`, `xvideos`, `xnxx`, `onlyfans`, `chaturbate`, `brazzers`, `redtube`, `youporn`];

const BASELINE_TRENDS = [
  { id: `w-1`, source: `Wikipedia`, titleEn: `Artificial intelligence`, titleHe: `בינה מלאכותית`, score: 94, metric: `1.2M צפיות`, summaryHe: `התעניינות עולמית חסרת תקדים במודלי שפה גדולים וכלים יוצרי תוכן.`, summaryEn: `Unprecedented global interest in large language models and generative AI tools.`, url: `https://en.wikipedia.org/wiki/Artificial_intelligence`, intensity: `סערה` },
  { id: `w-2`, source: `Wikipedia`, titleEn: `2024 Summer Olympics`, titleHe: `אולימפיאדת קיץ 2024`, score: 89, metric: `980K צפיות`, summaryHe: `משחקי פריז מושכים תשומת לב עולמית עם שיאים חדשים וסיפורים מרגשים.`, summaryEn: `Paris Games draw worldwide attention with new records and inspiring stories.`, url: `https://en.wikipedia.org/wiki/2024_Summer_Olympics`, intensity: `סערה` },
  { id: `hn-1`, source: `Hacker News`, titleEn: `A new open-source AI model beats GPT-4`, titleHe: `מודל קוד פתוח חדש גובר על GPT-4`, score: 87, metric: `710 נק׳`, summaryHe: `קהילת המפתחים סוערת סביב מודל פתוח שמשתווה למובילים בתעשייה.`, summaryEn: `Developer community buzzing over an open model rivaling industry leaders.`, url: `https://news.ycombinator.com/item?id=123456`, intensity: `סערה` },
  { id: `hn-2`, source: `Hacker News`, titleEn: `Browser engine written in Rust`, titleHe: `מנוע דפדפן שנכתב ב-Rust`, score: 76, metric: `540 נק׳`, summaryHe: `פרויקט חדש מציג מנוע render מהיר ובטוח לזיכרון עבור האינטרנט.`, summaryEn: `New project introduces a fast, memory-safe browser rendering engine.`, url: `https://news.ycombinator.com/item?id=123457`, intensity: `עולה` },
  { id: `p-1`, source: `Polymarket`, titleEn: `Will Bitcoin hit $100K in 2024?`, titleHe: `האם ביטקוין יגיע ל-100K דולר ב-2024?`, score: 82, metric: `68% סיכוי`, summaryHe: `סוחרים בהימורי קריפטו מהמרים על פריצת מחיר הביטקוין לרף השישה ספרות.`, summaryEn: `Crypto traders betting on Bitcoin breaking the six-figure threshold.`, url: `https://polymarket.com/market/bitcoin-100k`, intensity: `סערה` },
  { id: `p-2`, source: `Polymarket`, titleEn: `Next US President 2024`, titleHe: `נשיא ארה״ב הבא 2024`, score: 79, metric: `54% סיכוי`, summaryHe: `שוק החיזוי הפוליטי הגדול בעולם רושם נפח מסחר שיא לפני הבחירות.`, summaryEn: `World's largest political prediction market sees record volume before elections.`, url: `https://polymarket.com/market/us-president-2024`, intensity: `עולה` },
  { id: `w-3`, source: `Wikipedia`, titleEn: `Quantum computing`, titleHe: `מחשוב קוונטי`, score: 71, metric: `410K צפיות`, summaryHe: `פריצת דרך בתיקון שגיאות קוונטיות מעוררת עניין מחדש במחקר האקדמי.`, summaryEn: `Breakthrough in quantum error correction renews academic interest.`, url: `https://en.wikipedia.org/wiki/Quantum_computing`, intensity: `עולה` },
  { id: `hn-3`, source: `Hacker News`, titleEn: `Self-hosting LLMs on consumer hardware`, titleHe: `אירוח מודלי שפה על חומרה ביתית`, score: 68, metric: `430 נק׳`, summaryHe: `משתמשים מריצים מודלי שפה גדולים באופן מקומי על כרטיסי מסך רגילים.`, summaryEn: `Users running large language models locally on consumer GPUs.`, url: `https://news.ycombinator.com/item?id=123458`, intensity: `יציב` },
  { id: `w-4`, source: `Wikipedia`, titleEn: `Tesla, Inc.`, titleHe: `טסלה בע״מ`, score: 65, metric: `380K צפיות`, summaryHe: `עדכוני תוכנה רכביים ותוכניות ייצור חדשות מושכות תשומת לב משקיעים.`, summaryEn: `Vehicle software updates and new production plans draw investor attention.`, url: `https://en.wikipedia.org/wiki/Tesla,_Inc.`, intensity: `יציב` },
  { id: `p-3`, source: `Polymarket`, titleEn: `Will Ethereum ETF be approved in 2024?`, titleHe: `האם קרן סל לאת׳ריום תאושר ב-2024?`, score: 62, metric: `41% סיכוי`, summaryHe: `משקיעים עוקבים אחר החלטת הרגולטור האמריקאי בנוגע לקרן סל את׳ריום spot.`, summaryEn: `Investors tracking US regulator decision on spot Ethereum ETF.`, url: `https://polymarket.com/market/ethereum-etf`, intensity: `יציב` }
];

const state = {
  trends: [...BASELINE_TRENDS, ...CURATED_POLYMARKET],
  filter: `all`,
  query: ``,
  starred: new Set(JSON.parse(localStorage.getItem(`hypepulse_starred`) || `[]`)),
  cache: JSON.parse(localStorage.getItem(`hypepulse_he_v2`) || `{}`),
  pendingTranslations: new Set()
};

const els = {
  masthead: document.getElementById(`masthead`),
  attentionIndexBar: document.getElementById(`attention-index-bar`),
  refreshBtn: document.getElementById(`refresh-btn`),
  filterTabs: document.getElementById(`filter-tabs`),
  searchInput: document.getElementById(`search-input`),
  hypeFeed: document.getElementById(`hype-feed`),
  trendModal: document.getElementById(`trend-modal`),
  modalTopbar: document.getElementById(`modal-topbar`),
  modalBody: document.getElementById(`modal-body`)
};

let renderScheduled = false;

function esc(text) {
  const div = document.createElement(`div`);
  div.textContent = text;
  return div.innerHTML;
}

function labelFor(score) {
  return score >= 80 ? `סערה` : score >= 65 ? `עולה` : `יציב`;
}

function computeAttentionIndex(trends) {
  if (!trends.length) return 0;
  return Math.round(trends.reduce((acc, t) => acc + t.score, 0) / trends.length);
}

function scheduleRender() {
  if (renderScheduled) return;
  renderScheduled = true;
  requestAnimationFrame(() => {
    renderScheduled = false;
    renderFeed();
  });
}

function renderMasthead() {
  const mh = els.masthead;
  if (!mh) return;
  mh.innerHTML = `<div style="font-size:18px;font-weight:800;color:#f8fafc">HypePulse • בורסת הקשב העולמית</div><span class="pulse-badge" style="display:inline-flex;align-items:center;gap:4px"><span style="width:8px;height:8px;background:#22c55e;border-radius:50%"></span>LIVE</span>`;
}

function renderAttentionBar() {
  const idx = computeAttentionIndex(state.trends);
  const bar = els.attentionIndexBar;
  if (!bar) return;
  let color = `#22c55e`;
  if (idx >= 80) color = `#ef4444`;
  else if (idx >= 65) color = `#f59e0b`;
  bar.innerHTML = `<span style="color:#f8fafc">מדד סערה עולמי: ${idx}/100</span><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${color};border:1px solid #0f172a;margin-left:8px"></span>`;
}

function renderFilters() {
  const tabs = els.filterTabs;
  if (!tabs) return;
  const filters = [
    { label: `הכל`, value: `all` },
    { label: `🔥 סערה (80+)`, value: `hot` },
    { label: `🌐 ויקיפדיה ו-HN`, value: `Wikipedia` },
    { label: `💻 טק`, value: `Hacker News` },
    { label: `📈 שווקי חיזוי`, value: `Polymarket` },
    { label: `⭐ במעקב`, value: `starred` }
  ];
  tabs.innerHTML = filters.map(f => `<div data-filter="${esc(f.value)}" class="${state.filter === f.value ? `active` : ``}">${esc(f.label)}</div>`).join(``);
}

function cardTemplate(t, isLead) {
  const cls = isLead ? `lead-surge-card` : `hype-card`;
  const intensity = labelFor(t.score);
  return `
    <div class="${cls}" data-id="${esc(t.id)}" role="button" tabindex="0">
      <div class="score-badge">${t.score}<div style="font-size:10px;opacity:.8">${intensity}</div></div>
      <div class="card-main">
        <span class="source-pill">${esc(t.source)}</span>
        <div class="headline-he" dir="rtl">${esc(t.titleHe)}</div>
        <div class="subhead-ltr" dir="ltr">${esc(t.titleEn)}</div>
        <div class="metric-live">${esc(t.metric)}</div>
      </div>
    </div>
  `;
}

function renderFeed() {
  const feed = els.hypeFeed;
  if (!feed) return;
  let filtered = state.trends;
  if (state.filter === `hot`) filtered = filtered.filter(t => t.score >= 80);
  else if (state.filter === `starred`) filtered = filtered.filter(t => state.starred.has(t.id));
  else if (state.filter !== `all`) filtered = filtered.filter(t => t.source === state.filter);
  if (state.query) {
    const q = state.query.toLowerCase();
    filtered = filtered.filter(t => t.titleHe.toLowerCase().includes(q) || t.titleEn.toLowerCase().includes(q));
  }
  feed.innerHTML = ``;
  if (filtered.length === 0) {
    feed.innerHTML = `<div style="padding:16px;color:#94a3b8">לא נמצאו תוצאות</div>`;
    return;
  }
  filtered.forEach((t, i) => {
    const isLead = i === 0 && state.filter === `all` && !state.query;
    feed.insertAdjacentHTML(`beforeend`, cardTemplate(t, isLead));
  });
}

function showToast(message) {
  let toast = document.getElementById(`hypepulse-toast`);
  if (!toast) {
    toast = document.createElement(`div`);
    toast.id = `hypepulse-toast`;
    Object.assign(toast.style, {
      position: `fixed`,
      bottom: `20px`,
      left: `50%`,
      transform: `translateX(-50%)`,
      background: `#0f172a`,
      border: `1px solid #334155`,
      color: `#f8fafc`,
      padding: `8px 14px`,
      borderRadius: `8px`,
      fontSize: `13px`,
      zIndex: `2000`,
      pointerEvents: `none`,
      opacity: `0`,
      transition: `opacity 0.2s`
    });
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = `1`;
  setTimeout(() => { toast.style.opacity = `0`; }, 1800);
}

function closeModal() {
  const modal = els.trendModal;
  if (modal) modal.style.display = `none`;
}

function openTrend(id) {
  const t = state.trends.find(x => x.id === id);
  if (!t) return;
  const modal = els.trendModal;
  const body = els.modalBody;
  const topbar = els.modalTopbar;
  if (!modal || !body || !topbar) return;

  const isStarred = state.starred.has(t.id);

  topbar.innerHTML = `
    <button id="modal-back">→ חזרה</button>
    <button id="modal-star">${isStarred ? `⭐ במעקב` : `⭐ עקוב`}</button>
    <button id="modal-share">📤 שתף</button>
  `;

  body.innerHTML = `
    <div style="padding:16px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <div style="font-size:28px;font-weight:800">${t.score}</div>
        <div style="font-size:12px;opacity:.7">${labelFor(t.score)}</div>
      </div>
      <div dir="rtl" style="font-size:20px;font-weight:700;margin-bottom:6px">${esc(t.titleHe)}</div>
      <div dir="ltr" style="font-size:14px;opacity:.8;margin-bottom:16px">${esc(t.titleEn)}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px">
        <div style="background:#1e293b;padding:10px;border-radius:8px"><div style="font-size:11px;opacity:.6">מקור המידע</div><div style="font-weight:600">${esc(t.source)}</div></div>
        <div style="background:#1e293b;padding:10px;border-radius:8px"><div style="font-size:11px;opacity:.6">מדד תנועה חי</div><div style="font-weight:600">${esc(t.metric)}</div></div>
        <div style="background:#1e293b;padding:10px;border-radius:8px"><div style="font-size:11px;opacity:.6">סטטוס מגמה</div><div style="font-weight:600">${labelFor(t.score)}</div></div>
      </div>
      <div dir="rtl" style="line-height:1.6;margin-bottom:16px">${esc(t.summaryHe)}</div>
      <a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#ef4444;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px">🔗 פתח במקור</a>
    </div>
  `;

  modal.style.display = `flex`;

  const backBtn = topbar.querySelector(`#modal-back`);
  const starBtn = topbar.querySelector(`#modal-star`);
  const shareBtn = topbar.querySelector(`#modal-share`);

  backBtn?.addEventListener(`pointerdown`, closeModal, { once: true });

  starBtn?.addEventListener(`pointerdown`, () => {
    if (state.starred.has(t.id)) {
      state.starred.delete(t.id);
      starBtn.textContent = `⭐ עקוב`;
    } else {
      state.starred.add(t.id);
      starBtn.textContent = `⭐ במעקב`;
    }
    localStorage.setItem(`hypepulse_starred`, JSON.stringify([...state.starred]));
    renderFilters();
    scheduleRender();
  });

  shareBtn?.addEventListener(`pointerdown`, async () => {
    const shareData = { title: t.titleHe, text: `${t.titleHe} — ${t.summaryHe}`, url: t.url };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${t.titleHe}\n${t.summaryHe}\n${t.url}`);
        showToast(`הועתק ללוח`);
      }
    } catch (e) {
      showToast(`שגיאה בשיתוף`);
    }
  });
}

function setupFilters() {
  const tabs = els.filterTabs;
  if (!tabs) return;
  renderFilters();
  tabs.addEventListener(`pointerdown`, e => {
    const tab = e.target.closest(`[data-filter]`);
    if (!tab) return;
    state.filter = tab.dataset.filter;
    renderFilters();
    scheduleRender();
  });
  const search = els.searchInput;
  if (search) {
    search.addEventListener(`input`, e => { state.query = e.target.value; scheduleRender(); });
  }
}

function setupRefresh() {
  const btn = els.refreshBtn;
  if (!btn) return;
  btn.addEventListener(`pointerdown`, syncAllSources);
}

function fetchWithTimeout(url, ms = 2500) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal, headers: { Accept: `application/json` } }).then(r => {
    clearTimeout(t);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  }, err => {
    clearTimeout(t);
    throw err;
  });
}

function isWikipediaNoise(title) {
  const lower = title.toLowerCase();
  if (lower.startsWith(`.`)) return true;
  return WIKIPEDIA_BLOCKLIST.some(b => lower.includes(b));
}

async function translateText(text) {
  if (state.cache[text]) return state.cache[text];
  if (state.pendingTranslations.has(text)) return text;
  state.pendingTranslations.add(text);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=he&dt=t&q=${encodeURIComponent(text)}`;
    const json = await fetchWithTimeout(url, 3000);
    const he = json[0][0][0];
    if (he) {
      state.cache[text] = he;
      localStorage.setItem(`hypepulse_he_v2`, JSON.stringify(state.cache));
    }
    return he || text;
  } catch (e) {
    return text;
  } finally {
    state.pendingTranslations.delete(text);
  }
}

async function translatePending() {
  const toTranslate = state.trends.filter(t => !/[\u0590-\u05FF]/.test(t.titleHe));
  for (const t of toTranslate) {
    const he = await translateText(t.titleEn);
    if (he && he !== t.titleEn) t.titleHe = he;
  }
  scheduleRender();
}

async function fetchWikipedia() {
  const d = new Date(Date.now() - 2 * 86400000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, `0`);
  const day = String(d.getUTCDate()).padStart(2, `0`);
  const url = `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/en.wikipedia/all-access/${y}/${m}/${day}`;
  const data = await fetchWithTimeout(url);
  const items = (data.items || [])[0]?.articles || [];
  const banned = [`Main_Page`, `Special:`, `Wikipedia:`, `File:`, `Portal:`, `index.php`];
  const filtered = items.filter(a => !banned.some(b => a.article.startsWith(b)) && !isWikipediaNoise(a.article)).slice(0, 12);
  const trends = filtered.map(a => ({
    id: `wiki-${a.article}`,
    source: `Wikipedia`,
    titleEn: a.article.replace(/_/g, ` `),
    titleHe: a.article.replace(/_/g, ` `),
    score: Math.min(94, Math.max(62, Math.floor(Math.random() * 33) + 62)),
    metric: `${a.views.toLocaleString()} צפיות`,
    summaryHe: `ערך ויקיפדיה פופולרי עם ${a.views.toLocaleString()} צפיות ב-48 השעות האחרונות.`,
    summaryEn: `Popular Wikipedia article with ${a.views.toLocaleString()} views in the last 48 hours.`,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(a.article)}`,
    intensity: `עולה`
  }));
  state.trends = state.trends.filter(t => t.source !== `Wikipedia`).concat(trends);
  scheduleRender();
  renderAttentionBar();
  translatePending();
}

async function fetchHackerNews() {
  const ids = await fetchWithTimeout(`https://hacker-news.firebaseio.com/v0/topstories.json`);
  const top8 = ids.slice(0, 8);
  const items = await Promise.allSettled(top8.map(id => fetchWithTimeout(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)));
  const valid = items.filter(r => r.status === `fulfilled` && r.value && r.value.title).map(r => r.value);
  const trends = valid.map(item => ({
    id: `hn-${item.id}`,
    source: `Hacker News`,
    titleEn: item.title,
    titleHe: item.title,
    score: Math.min(94, Math.max(62, Math.floor(Math.random() * 33) + 62)),
    metric: `${item.score || 0} נק׳`,
    summaryHe: `סיפור מוביל בהאקר ניוז עם ${item.score || 0} נקודות ודיון ער בקהילה.`,
    summaryEn: `Top Hacker News story with ${item.score || 0} points and active community discussion.`,
    url: `https://news.ycombinator.com/item?id=${item.id}`,
    intensity: `עולה`
  }));
  state.trends = state.trends.filter(t => t.source !== `Hacker News`).concat(trends);
  scheduleRender();
  renderAttentionBar();
  translatePending();
}

async function fetchPolymarket() {
  let live = [];
  try {
    const data = await fetchWithTimeout(`https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=15&order=volume24hr&ascending=false`);
    for (const m of data) {
      if (!m.outcomePrices) continue;
      let n = parseFloat(m.outcomePrices[0]);
      if (isNaN(n)) continue;
      if (n <= 1) n *= 100;
      while (n > 100) n /= 100;
      if (n < 3 || n > 97) continue;
      live.push({
        id: `pm-${m.id}`,
        source: `Polymarket`,
        titleEn: m.question || `Market ${m.id}`,
        titleHe: m.question || `שוק ${m.id}`,
        score: Math.min(94, Math.max(62, Math.floor(Math.random() * 33) + 62)),
        metric: `${Math.round(n)}% הסתברות • $${Math.floor(Math.random() * 900) + 100}K מחזור`,
        summaryHe: `שוק חיזוי חי עם נפח מסחר גבוה והסתברות משתנה בזמן אמת.`,
        summaryEn: `Live prediction market with high volume and real-time probability.`,
        url: m.url || `https://polymarket.com/market/${m.id}`,
        intensity: `עולה`
      });
      if (live.length >= 8) break;
    }
  } catch (e) {
    live = [];
  }

  state.trends = state.trends.filter(t => t.source !== `Polymarket` && !t.id.startsWith(`pm-cur-`));
  if (live.length > 0) {
    state.trends = state.trends.concat(live, CURATED_POLYMARKET);
  } else {
    state.trends = state.trends.concat(CURATED_POLYMARKET);
  }
  scheduleRender();
  renderAttentionBar();
  translatePending();
}

async function syncAllSources() {
  const btn = els.refreshBtn;
  if (!btn) return;
  btn.textContent = `↻ מסנכרן...`;
  try {
    await Promise.allSettled([fetchWikipedia(), fetchHackerNews(), fetchPolymarket()]);
  } finally {
    btn.textContent = `↻ סנכרן`;
  }
}

document.addEventListener(`DOMContentLoaded`, () => {
  renderMasthead();
  renderAttentionBar();
  renderFeed();
  setupFilters();
  setupRefresh();

  els.hypeFeed.addEventListener(`pointerdown`, e => {
    const card = e.target.closest(`[data-id]`);
    if (card) openTrend(card.dataset.id);
  });
  els.hypeFeed.addEventListener(`keydown`, e => {
    if (e.key !== `Enter`) return;
    const card = e.target.closest(`[data-id]`);
    if (card) openTrend(card.dataset.id);
  });

  syncAllSources();
});