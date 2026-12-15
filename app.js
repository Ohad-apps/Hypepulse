const CACHE_KEY = 'hypepulse_he_v1';
const TIMEOUT_MS = 3500;
const NOISE = ['Main_Page','Special:','Wikipedia:','Portal:','File:','index.php','XHamster'];
let items = [];
let transCache = {};

function $(id){return document.getElementById(id);}

function timeoutMs(ms){return new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms));}

function fetchJson(url,ms=TIMEOUT_MS){
  return Promise.race([fetch(url),timeoutMs(ms)]).then(r=>{
    if(!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  });
}

function wikiDate(){
  const d=new Date(Date.now()-2*86400000);
  return `${d.getUTCFullYear()}/${String(d.getUTCMonth()+1).padStart(2,'0')}/${String(d.getUTCDate()).padStart(2,'0')}`;
}

function fmtViews(n){
  if(n>=1000000) return `${(n/1000000).toFixed(1)}M`;
  if(n>=1000) return `${(n/1000).toFixed(0)}K`;
  return String(n);
}

async function fetchWikipedia(){
  const data=await fetchJson(`https://wikimedia.org/api/rest_v1/metrics/pageviews/top/en.wikipedia/all-access/${wikiDate()}`);
  const arts=((data.items||[])[0]?.articles||[]).filter(a=>!NOISE.some(n=>a.article.includes(n))).slice(0,15);
  return arts.map((a,i)=>({
    id:`wiki-${a.article}`,
    source:'Wikipedia',
    titleEn:a.article.replace(/_/g,' '),
    score:Math.min(98,Math.max(50,98-i*3+Math.min(10,Math.floor(Math.log10(a.views+1)*2)))),
    metrics:`${fmtViews(a.views)} צפיות ב-24ש׳`,
    url:`https://en.wikipedia.org/wiki/${encodeURIComponent(a.article)}`
  }));
}

async function fetchHN(){
  const ids=await fetchJson('https://hacker-news.firebaseio.com/v0/topstories.json');
  const settled=await Promise.allSettled(ids.slice(0,12).map(id=>fetchJson(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)));
  return settled
    .filter(r=>r.status==='fulfilled'&&r.value&&r.value.title)
    .map(r=>{
      const s=r.value;
      const raw=(s.score||0)+(s.descendants||0)*1.5;
      return {
        id:`hn-${s.id}`,
        source:'Hacker News',
        titleEn:s.title,
        score:Math.min(95,Math.max(45,45+Math.floor(Math.log10(raw+1)*12))),
        metrics:`${s.score||0} נקודות • ${s.descendants||0} תגובות`,
        url:s.url||`https://news.ycombinator.com/item?id=${s.id}`
      };
    });
}

async function fetchPolymarket(){
  const data=await fetchJson('https://gamma-api.polymarket.com/markets?active=true&closed=false&limit=20&order=volume24hr&ascending=false');
  return data
    .filter(m=>{
      try{
        const p=JSON.parse(m.outcomePrices||'[]').map(Number);
        if(!p.length) return false;
        const mx=Math.max(...p);
        return mx>0.03&&mx<0.97;
      }catch(e){return false;}
    })
    .slice(0,12)
    .map(m=>{
      try{
        const p=JSON.parse(m.outcomePrices||'[]').map(Number);
        const mx=Math.max(...p);
        const prob=Math.min(99,Math.max(1,Math.round(mx*100)));
        const vol=Number(m.volume24hr||0);
        return {
          id:`pm-${m.id}`,
          source:'Polymarket',
          titleEn:m.question,
          score:Math.min(96,Math.max(45,45+Math.floor(Math.log10(vol+1)*8+Math.abs(50-prob)*0.4))),
          metrics:`${prob}% הסתברות • $${(vol/1000).toFixed(0)}K`,
          url:m.url||`https://polymarket.com/market/${m.id}`
        };
      }catch(e){return null;}
    }).filter(Boolean);
}

function keywords(title){
  return (title||'').toLowerCase().split(/[^a-zא-ת0-9]+/).filter(w=>w.length>3);
}

function applyCrossBoost(list){
  const map={};
  list.forEach(it=>{
    keywords(it.titleEn).forEach(kw=>{
      if(!map[kw]) map[kw]=new Set();
      map[kw].add(it.source);
    });
  });
  list.forEach(it=>{
    const srcs=new Set();
    keywords(it.titleEn).forEach(kw=>{
      const s=map[kw];
      if(s&&s.size>1) s.forEach(x=>srcs.add(x));
    });
    if(srcs.size>1){
      it.score=Math.min(100,it.score+15);
      it.cross=true;
    }
  });
}

async function translateHe(text){
  if(!text) return text;
  if(transCache[text]) return transCache[text];
  try{
    const res=await fetchJson(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=he&dt=t&q=${encodeURIComponent(text)}`,3000);
    let he='';
    for(const part of res[0]) if(part[0]) he+=part[0];
    transCache[text]=he||text;
    localStorage.setItem(CACHE_KEY,JSON.stringify(transCache));
    return transCache[text];
  }catch(e){
    return text;
  }
}

function scoreColor(s){return s>=80?'#ef4444':s>=55?'#f59e0b':'#22d3ee';}

function renderCard(it,lead){
  const c=scoreColor(it.score);
  return `<article class="${lead?'lead-surge-card':'hype-card'}" data-id="${it.id}" data-source="${it.source}">
  <div class="score-badge" style="background:${c}">${it.score}${it.cross?' ⚡':''}</div>
  <div class="card-main" dir="rtl">
    <div class="source-tag">${it.source}</div>
    <div class="headline" dir="rtl">${it.titleHe||it.titleEn}</div>
    <div class="subhead" dir="ltr">${it.titleEn}</div>
    <div class="metrics">${it.metrics||''}</div>
  </div>
</article>`;
}

function renderFeed(list){
  const feed=$('hype-feed');
  if(!feed) return;
  feed.innerHTML='';
  if(!list.length){feed.innerHTML='<div class="empty">אין נתונים זמינים כרגע</div>';return;}
  const parts=[renderCard(list[0],true)];
  list.slice(1).forEach(it=>parts.push(renderCard(it)));
  feed.innerHTML=parts.join('');
}

function updateIndex(list){
  const bar=$('attention-index-bar');
  if(!bar) return;
  const avg=list.length?Math.floor(list.reduce((s,i)=>s+i.score,0)/list.length):0;
  bar.innerHTML=`מדד סערה עולמי: ${avg}/100 • נושא מוביל: ${list[0]?.titleHe||'-'} • עודכן: ${new Date().toLocaleTimeString('he-IL')}`;
}

function openModal(it){
  const modal=$('trend-modal');
  const body=document.querySelector('.modal-body');
  if(!modal||!body) return;
  body.innerHTML=`
    <div class="score-meter">ציון הייפ: ${it.score}</div>
    <div class="headline" dir="rtl">${it.titleHe||it.titleEn}</div>
    <div class="subhead" dir="ltr">${it.titleEn}</div>
    <div class="source-metrics">${it.source} • ${it.metrics||''}</div>
    <div class="intelligence-summary">תשומת לב עולמית גואה לנושא זה בשל עלייה חדה בצפיות ובשיח ברשתות בזמן אמת.</div>
    <button class="external-link" onclick="window.open('${it.url}','_blank')">🔗 פתח במקור</button>
  `;
  modal.style.display='flex';
}

function closeModal(){
  const modal=$('trend-modal');
  if(modal) modal.style.display='none';
}

function init(){
  renderFeed([]);
  $('refresh-btn')?.addEventListener('click',()=>init());
  $('close-modal-btn')?.addEventListener('click',closeModal);
  $('share-btn')?.addEventListener('click',()=>{
    if(navigator.share) navigator.share({title:'HypePulse',text:'בדוק את גל ההתעניינות העולמי',url:location.href});
  });
  $('watch-btn')?.addEventListener('click',e=>{
    const b=e.currentTarget;
    b.textContent=b.textContent==='⭐ עקוב'?'✅ במעקב':'⭐ עקוב';
  });
  $('hype-feed')?.addEventListener('click',e=>{
    const card=e.target.closest('.hype-card,.lead-surge-card');
    if(card){
      const it=items.find(x=>x.id===card.dataset.id);
      if(it) openModal(it);
    }
  });
  $('search-input')?.addEventListener('input',e=>{
    const q=e.target.value.toLowerCase();
    const filtered=items.filter(it=>(it.titleHe+' '+it.titleEn).toLowerCase().includes(q));
    renderFeed(filtered);
    updateIndex(filtered);
  });

  (async()=>{
    transCache=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');
    const results=await Promise.allSettled([fetchWikipedia(),fetchHN(),fetchPolymarket()]);
    items=[];
    results.forEach(r=>{if(r.status==='fulfilled') items=items.concat(r.value);});
    applyCrossBoost(items);
    items.sort((a,b)=>b.score-a.score);
    for(const it of items) it.titleHe=await translateHe(it.titleEn);
    renderFeed(items);
    updateIndex(items);
  })();
}

init();