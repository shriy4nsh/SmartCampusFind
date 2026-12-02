/* ═══════════════════════════════════════════════════════════
   CAMPUSFIND — script.js
   No frameworks. No build step. Works via file:// or a server.
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────── */
const STORAGE_KEY = 'campusfind_reports';
const THEME_KEY   = 'campusfind_theme';
const CATEGORIES  = ['Electronics','Documents','Accessories','Books','Clothing','Other'];
const STATUSES    = ['lost','found','claimed','returned'];

/* ─────────────────────────────────────────
   SVG ICON HELPERS
───────────────────────────────────────── */
function svgWrap(paths, size = 16) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}
const ICONS = {
  moon:         svgWrap('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
  sun:          svgWrap('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  heart:        svgWrap('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
  heartFill:    svgWrap('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="currentColor"/>'),
  mapPin:       svgWrap('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  calendar:     svgWrap('<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>'),
  mail:         svgWrap('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  search:       svgWrap('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  checkCircle:  svgWrap('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),
  alertCircle:  svgWrap('<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>'),
  fileWarning:  svgWrap('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 10v4M12 18h.01"/>',18),
  x:            svgWrap('<path d="M18 6 6 18M6 6l12 12"/>'),
  /* Category icons (size 20 for placeholders, 12 for badges) */
  laptop:    (s=16)=>svgWrap('<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',s),
  fileText:  (s=16)=>svgWrap('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',s),
  watch:     (s=16)=>svgWrap('<circle cx="12" cy="12" r="6"/><polyline points="12 10 12 12 13 13"/><path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 3.96"/><path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05"/>',s),
  bookOpen:  (s=16)=>svgWrap('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',s),
  shirt:     (s=16)=>svgWrap('<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/>',s),
  pkg:       (s=16)=>svgWrap('<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',s),
};

function categoryIcon(cat, size = 16) {
  switch (cat) {
    case 'Electronics': return ICONS.laptop(size);
    case 'Documents':   return ICONS.fileText(size);
    case 'Accessories': return ICONS.watch(size);
    case 'Books':       return ICONS.bookOpen(size);
    case 'Clothing':    return ICONS.shirt(size);
    default:            return ICONS.pkg(size);
  }
}
function categoryBgClass(cat) {
  const map = {
    Electronics:'cat-bg-electronics', Documents:'cat-bg-documents',
    Accessories:'cat-bg-accessories', Books:'cat-bg-books',
    Clothing:'cat-bg-clothing', Other:'cat-bg-other',
  };
  return map[cat] || 'cat-bg-other';
}

/* ─────────────────────────────────────────
   DEMO DATA
───────────────────────────────────────── */
function makeDemoData() {
  const ago = (days) => new Date(Date.now() - 86400000 * days).toISOString();
  return [
    { id:'demo1', itemName:'MacBook Pro 14"',    type:'lost',  category:'Electronics', description:'Silver MacBook Pro with a GitHub sticker on the lid. Left on a table while studying.', location:'Main Library, 2nd Floor',   date:ago(2).slice(0,10), contact:'student1@university.edu', imageDataUrl:null, status:'lost',     isFavorite:false, createdAt:ago(2) },
    { id:'demo2', itemName:'Blue Hydroflask',     type:'found', category:'Accessories', description:'Found a blue 32oz water bottle near the engineering building entrance. No name on it.', location:'Engineering Building',       date:ago(1).slice(0,10), contact:'student2@university.edu', imageDataUrl:null, status:'found',    isFavorite:true,  createdAt:ago(1) },
    { id:'demo3', itemName:'Student ID Card',     type:'found', category:'Documents',   description:'Found ID card for a student with last name starting with J. Dropped off at front desk.', location:'Student Center',          date:ago(5).slice(0,10), contact:'Front Desk x4200',         imageDataUrl:null, status:'returned', isFavorite:false, createdAt:ago(5) },
    { id:'demo4', itemName:'Calculus Textbook',   type:'lost',  category:'Books',       description:'Stewart Calculus 9th Edition. Has my name written inside. Need it urgently for midterms.', location:'Science Hall, Room 302', date:ago(3).slice(0,10), contact:'555-0192',                 imageDataUrl:null, status:'returned', isFavorite:false, createdAt:ago(3) },
    { id:'demo5', itemName:'AirPods Pro Case',    type:'lost',  category:'Electronics', description:'White MagSafe-style case with a small scratch on the front. AirPods not inside.', location:'Cafeteria, near window seats', date:ago(0).slice(0,10), contact:'student3@university.edu', imageDataUrl:null, status:'lost',     isFavorite:false, createdAt:ago(0) },
    { id:'demo6', itemName:'Black Winter Jacket', type:'found', category:'Clothing',    description:'North Face puffer jacket left on a chair for two days. Dark navy, size L.', location:'Student Center Lounge',               date:ago(4).slice(0,10), contact:'student4@university.edu', imageDataUrl:null, status:'claimed',  isFavorite:false, createdAt:ago(4) },
    { id:'demo7', itemName:'Campus Bus Pass',     type:'found', category:'Documents',   description:'Found a semester bus pass on a bench. Expires May 2026.', location:'North Quad Bench',                                       date:ago(6).slice(0,10), contact:'lost-found@university.edu',imageDataUrl:null, status:'found',    isFavorite:false, createdAt:ago(6) },
    { id:'demo8', itemName:'Silver Watch',        type:'lost',  category:'Accessories', description:'Analog watch with a silver case and black leather strap. Sentimental value — graduation gift.', location:'Gymnasium, Locker Room', date:ago(1).slice(0,10), contact:'555-0147',         imageDataUrl:null, status:'lost',     isFavorite:false, createdAt:ago(1) },
  ];
}

/* ─────────────────────────────────────────
   APP STATE
───────────────────────────────────────── */
let reports     = [];
let activeTab   = 'all';      // 'all' | 'favorites'
let searchQuery = '';
let typeFilter  = 'all';
let catFilter   = 'all';
let sortOrder   = 'newest';
let currentItem = null;       // item open in details modal
let uploadedImageDataUrl = null;

/* ─────────────────────────────────────────
   STORAGE HELPERS
───────────────────────────────────────── */
function loadReports() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) { reports = JSON.parse(raw); return; }
  } catch(_) {}
  reports = makeDemoData();
  saveReports();
}
function saveReports() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ─────────────────────────────────────────
   THEME
───────────────────────────────────────── */
function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'light';
  applyTheme(saved);
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const btn = document.getElementById('theme-toggle');
  btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
  btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

/* ─────────────────────────────────────────
   FILTERING + SORTING
───────────────────────────────────────── */
function getFiltered() {
  let list = [...reports];
  if (activeTab === 'favorites') list = list.filter(r => r.isFavorite);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(r =>
      r.itemName.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q)
    );
  }
  if (typeFilter !== 'all') list = list.filter(r => r.type === typeFilter);
  if (catFilter  !== 'all') list = list.filter(r => r.category === catFilter);
  list.sort((a, b) => {
    const ta = new Date(a.createdAt).getTime();
    const tb = new Date(b.createdAt).getTime();
    return sortOrder === 'newest' ? tb - ta : ta - tb;
  });
  return list;
}

/* ─────────────────────────────────────────
   SMART MATCHING
───────────────────────────────────────── */
function getMatchScore(a, b) {
  if (a.type === b.type) return 0;
  let score = 0;
  if (a.category === b.category) score += 3;
  const wa = a.itemName.toLowerCase().split(/\W+/).filter(w => w.length > 3);
  const wb = b.itemName.toLowerCase().split(/\W+/).filter(w => w.length > 3);
  wa.forEach(w => { if (wb.includes(w)) score += 2; });
  const la = a.location.toLowerCase();
  const lb = b.location.toLowerCase();
  if ((la.length > 4 && lb.includes(la)) || (lb.length > 4 && la.includes(lb))) score += 2;
  return score;
}
function getMatches(item) {
  return reports
    .filter(r => r.id !== item.id && r.type !== item.type && r.status !== 'returned' && r.status !== 'claimed')
    .map(r => ({ r, score: getMatchScore(item, r) }))
    .filter(m => m.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(m => m.r);
}

/* ─────────────────────────────────────────
   UTILS
───────────────────────────────────────── */
function formatDate(iso) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('en-US', { month:'short', day:'numeric', year:'numeric' }).format(new Date(iso));
}
function escHtml(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function statusLabel(s) {
  if (s === 'returned') return '&#10003; Returned';
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function statusBadgeClass(s) {
  return { lost:'badge-outline-lost', found:'badge-outline-found', claimed:'badge-outline-claimed', returned:'badge-outline-returned' }[s] || '';
}
function typeBadgeClass(t) { return t === 'lost' ? 'badge-lost' : 'badge-found'; }

/* ─────────────────────────────────────────
   RENDER — STAT CARDS
───────────────────────────────────────── */
function renderStatCards() {
  const total    = reports.length;
  const lost     = reports.filter(r => r.type==='lost'  && r.status!=='returned' && r.status!=='claimed').length;
  const found    = reports.filter(r => r.type==='found' && r.status!=='returned' && r.status!=='claimed').length;
  const returned = reports.filter(r => r.status==='returned').length;

  document.getElementById('stat-cards').innerHTML = `
    <div class="stat-card total">
      <div class="stat-icon">${svgWrap('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',22)}</div>
      <div><div class="stat-label">Total Reports</div><div class="stat-value">${total}</div></div>
    </div>
    <div class="stat-card lost">
      <div class="stat-icon">${svgWrap('<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',22)}</div>
      <div><div class="stat-label">Lost Items</div><div class="stat-value">${lost}</div></div>
    </div>
    <div class="stat-card found">
      <div class="stat-icon">${svgWrap('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',22)}</div>
      <div><div class="stat-label">Found Items</div><div class="stat-value">${found}</div></div>
    </div>
    <div class="stat-card returned">
      <div class="stat-icon">${svgWrap('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',22)}</div>
      <div><div class="stat-label">Returned Items</div><div class="stat-value">${returned}</div></div>
    </div>`;
}

/* ─────────────────────────────────────────
   RENDER — SINGLE CARD
───────────────────────────────────────── */
function cardThumbHtml(item) {
  if (item.imageDataUrl) {
    return `<img src="${escHtml(item.imageDataUrl)}" alt="${escHtml(item.itemName)}" loading="lazy">`;
  }
  return `<div class="card-thumb-placeholder ${categoryBgClass(item.category)}">${categoryIcon(item.category, 56)}</div>`;
}
function renderCard(item) {
  const favClass   = item.isFavorite ? 'active' : '';
  const favIcon    = item.isFavorite ? ICONS.heartFill : ICONS.heart;
  const badgeCat   = `<span class="badge-category">${categoryIcon(item.category,11)} ${escHtml(item.category)}</span>`;
  const badgeType  = `<span class="badge ${typeBadgeClass(item.type)}">${item.type.toUpperCase()}</span>`;
  const badgeStat  = `<span class="badge ${statusBadgeClass(item.status)}">${statusLabel(item.status)}</span>`;

  return `
  <article class="item-card" data-id="${escHtml(item.id)}">
    <div class="card-thumb">
      ${cardThumbHtml(item)}
      <div class="card-type-badge">${badgeType}</div>
      <button class="card-fav-btn ${favClass}" data-action="fav" data-id="${escHtml(item.id)}" title="${item.isFavorite ? 'Remove from favorites' : 'Add to favorites'}" aria-label="Toggle favorite">
        ${favIcon}
      </button>
    </div>
    <div class="card-body">
      <div class="card-name" title="${escHtml(item.itemName)}">${escHtml(item.itemName)}</div>
      <div class="card-badges">${badgeStat}${badgeCat}</div>
      <div class="card-meta">
        <div class="card-meta-row">${ICONS.mapPin}<span>${escHtml(item.location)}</span></div>
        <div class="card-meta-row">${ICONS.calendar}<span>${formatDate(item.createdAt)}</span></div>
      </div>
    </div>
    <div class="card-footer">
      <button class="btn btn-outline btn-full btn-sm" data-action="details" data-id="${escHtml(item.id)}">View Details</button>
    </div>
  </article>`;
}

/* ─────────────────────────────────────────
   RENDER — EMPTY STATE
───────────────────────────────────────── */
function renderEmpty(tab, hasFilters) {
  if (tab === 'favorites') {
    return `<div class="empty-state">
      <div class="empty-icon">${svgWrap('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',28)}</div>
      <div class="empty-title">No favorites yet</div>
      <div class="empty-desc">Tap the heart icon on any item card to save it here for quick access.</div>
    </div>`;
  }
  if (hasFilters) {
    return `<div class="empty-state">
      <div class="empty-icon">${ICONS.fileWarning}</div>
      <div class="empty-title">No results found</div>
      <div class="empty-desc">Try adjusting your search terms or clearing the active filters.</div>
      <button class="btn btn-outline" id="clear-filters-btn">Clear Filters</button>
    </div>`;
  }
  return `<div class="empty-state">
    <div class="empty-icon">${svgWrap('<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/>',28)}</div>
    <div class="empty-title">No reports yet</div>
    <div class="empty-desc">Be the first to post a lost or found item. Click "Report Item" to get started.</div>
    <button class="btn btn-primary" id="empty-report-btn">
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>
      Report Item
    </button>
  </div>`;
}

/* ─────────────────────────────────────────
   RENDER — CARDS GRID
───────────────────────────────────────── */
function renderCards() {
  const list = getFiltered();
  const grid = document.getElementById('cards-grid');
  const hasFilters = searchQuery || typeFilter !== 'all' || catFilter !== 'all';

  if (!list.length) {
    grid.innerHTML = renderEmpty(activeTab, hasFilters);
    const clr = document.getElementById('clear-filters-btn');
    const emp = document.getElementById('empty-report-btn');
    if (clr) clr.addEventListener('click', clearFilters);
    if (emp) emp.addEventListener('click', openReportModal);
    return;
  }
  grid.innerHTML = list.map(renderCard).join('');
}

function render() {
  renderStatCards();
  renderCards();
}

/* ─────────────────────────────────────────
   RENDER — DETAILS MODAL
───────────────────────────────────────── */
function renderDetails(item) {
  const matches  = getMatches(item);
  const isRet    = item.status === 'returned';
  const favClass = item.isFavorite ? 'active' : '';
  const favIcon  = item.isFavorite ? ICONS.heartFill : ICONS.heart;

  let thumbHtml;
  if (item.imageDataUrl) {
    thumbHtml = `<img src="${escHtml(item.imageDataUrl)}" alt="${escHtml(item.itemName)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">`;
  } else {
    thumbHtml = `<div class="details-media-placeholder ${categoryBgClass(item.category)}" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">${categoryIcon(item.category, 80)}</div>`;
  }

  let matchesHtml;
  if (matches.length) {
    matchesHtml = matches.map(m => {
      const mt = m.imageDataUrl
        ? `<img src="${escHtml(m.imageDataUrl)}" alt="${escHtml(m.itemName)}">`
        : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;" class="${categoryBgClass(m.category)}">${categoryIcon(m.category,18)}</div>`;
      return `<div class="match-card" data-action="open-match" data-id="${escHtml(m.id)}">
        <div class="match-thumb">${mt}</div>
        <div class="match-info">
          <div class="match-name">${escHtml(m.itemName)}</div>
          <div class="match-loc">${escHtml(m.location)}</div>
        </div>
        <span class="badge ${typeBadgeClass(m.type)}" style="font-size:.7rem;">${m.type.toUpperCase()}</span>
      </div>`;
    }).join('');
  } else {
    matchesHtml = `<div class="no-matches">No potential matches found yet.</div>`;
  }

  const statusOpts = STATUSES.map(s =>
    `<option value="${s}" ${item.status===s?'selected':''}>${s.charAt(0).toUpperCase()+s.slice(1)}</option>`
  ).join('');

  document.getElementById('details-content').innerHTML = `
    <div class="details-layout">
      ${isRet ? `<div class="returned-banner" style="grid-column:1/-1;flex-basis:100%;order:-1;width:100%;">${ICONS.checkCircle} Successfully Returned!</div>` : ''}
      <div class="details-media ${categoryBgClass(item.imageDataUrl ? '' : item.category)}" style="position:relative;min-height:240px;">
        ${thumbHtml}
        <div class="details-media-type-badge"><span class="badge ${typeBadgeClass(item.type)}">${item.type.toUpperCase()}</span></div>
        <button class="details-media-fav-btn ${favClass}" data-action="details-fav" aria-label="Toggle favorite">
          ${favIcon}
        </button>
      </div>
      <div class="details-panel">
        <div class="details-header">
          <h2 class="details-title">${escHtml(item.itemName)}</h2>
          <button class="icon-btn" data-action="close-details" aria-label="Close">${ICONS.x}</button>
        </div>
        <div class="details-body">
          <div class="card-badges" style="margin-bottom:.25rem;">
            <span class="badge ${statusBadgeClass(item.status)}">${statusLabel(item.status)}</span>
            <span class="badge-category">${categoryIcon(item.category,11)} ${escHtml(item.category)}</span>
          </div>
          <div class="divider"></div>
          <div class="detail-row">${ICONS.mapPin}<div><div class="detail-label">Location</div><div class="detail-value">${escHtml(item.location)}</div></div></div>
          <div class="detail-row">${ICONS.calendar}<div><div class="detail-label">Date</div><div class="detail-value">${formatDate(item.date)}</div></div></div>
          <div class="detail-row">${ICONS.mail}<div><div class="detail-label">Contact</div><div class="detail-value">${escHtml(item.contact)}</div></div></div>
          <div class="detail-row" style="align-items:flex-start;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-top:2px;color:var(--fg-muted);flex-shrink:0;"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            <div><div class="detail-label">Description</div><div class="detail-value" style="white-space:pre-wrap;">${escHtml(item.description)}</div></div>
          </div>
          <div class="status-row">
            <div class="detail-label">Update Status</div>
            <select class="status-select" data-action="update-status">
              ${statusOpts}
            </select>
          </div>
        </div>
        <div class="matches-section">
          <div class="matches-title">
            ${ICONS.heart}
            Possible Matches
          </div>
          ${matchesHtml}
        </div>
      </div>
    </div>`;
}

/* ─────────────────────────────────────────
   MODAL OPEN / CLOSE
───────────────────────────────────────── */
function openModal(id) {
  const el = document.getElementById(id);
  el.classList.add('open');
  el.removeAttribute('aria-hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function openReportModal() {
  document.getElementById('report-form').reset();
  clearFormErrors();
  resetImageUpload();
  // default date to today
  document.getElementById('f-date').value = new Date().toISOString().slice(0,10);
  openModal('report-modal');
  setTimeout(() => document.getElementById('f-name').focus(), 50);
}
function closeReportModal() { closeModal('report-modal'); }

function openDetailsModal(item) {
  currentItem = item;
  renderDetails(item);
  openModal('details-modal');
}
function closeDetailsModal() {
  closeModal('details-modal');
  currentItem = null;
}

/* ─────────────────────────────────────────
   FORM VALIDATION & SUBMIT
───────────────────────────────────────── */
function clearFormErrors() {
  ['err-name','err-category','err-desc','err-location','err-date','err-contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  document.querySelectorAll('#report-form .form-input').forEach(el => el.classList.remove('error'));
}

function showError(fieldId, errId, msg) {
  const f = document.getElementById(fieldId);
  const e = document.getElementById(errId);
  if (f) f.classList.add('error');
  if (e) e.textContent = msg;
  return false;
}

function validateForm() {
  clearFormErrors();
  let ok = true;
  const name  = document.getElementById('f-name').value.trim();
  const cat   = document.getElementById('f-category').value;
  const desc  = document.getElementById('f-desc').value.trim();
  const loc   = document.getElementById('f-location').value.trim();
  const date  = document.getElementById('f-date').value;
  const cont  = document.getElementById('f-contact').value.trim();

  if (name.length < 2)  { showError('f-name','err-name','Item name must be at least 2 characters.'); ok=false; }
  if (!cat)             { showError('f-category','err-category','Please select a category.'); ok=false; }
  if (desc.length < 10) { showError('f-desc','err-desc','Description must be at least 10 characters.'); ok=false; }
  if (loc.length < 2)   { showError('f-location','err-location','Location is required.'); ok=false; }
  if (!date)            { showError('f-date','err-date','Please select a date.'); ok=false; }
  if (cont.length < 5)  { showError('f-contact','err-contact','Please enter valid contact information.'); ok=false; }

  return ok;
}

function handleFormSubmit(e) {
  e.preventDefault();
  if (!validateForm()) return;

  const type = document.querySelector('input[name="type"]:checked').value;
  const newReport = {
    id:           generateId(),
    itemName:     document.getElementById('f-name').value.trim(),
    type:         type,
    category:     document.getElementById('f-category').value,
    description:  document.getElementById('f-desc').value.trim(),
    location:     document.getElementById('f-location').value.trim(),
    date:         document.getElementById('f-date').value,
    contact:      document.getElementById('f-contact').value.trim(),
    imageDataUrl: uploadedImageDataUrl,
    status:       type,
    isFavorite:   false,
    createdAt:    new Date().toISOString(),
  };

  reports.unshift(newReport);
  saveReports();
  render();
  closeReportModal();
}

/* ─────────────────────────────────────────
   IMAGE UPLOAD
───────────────────────────────────────── */
function resetImageUpload() {
  uploadedImageDataUrl = null;
  document.getElementById('file-placeholder').classList.remove('hidden');
  const preview = document.getElementById('f-image-preview');
  preview.classList.add('hidden');
  preview.src = '';
  document.getElementById('remove-image-btn').classList.add('hidden');
  document.getElementById('f-image').value = '';
}

function handleImageSelect(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    uploadedImageDataUrl = ev.target.result;
    const preview = document.getElementById('f-image-preview');
    preview.src = uploadedImageDataUrl;
    preview.classList.remove('hidden');
    document.getElementById('file-placeholder').classList.add('hidden');
    document.getElementById('remove-image-btn').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

/* ─────────────────────────────────────────
   CRUD ACTIONS
───────────────────────────────────────── */
function toggleFavorite(id) {
  reports = reports.map(r => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r);
  saveReports();
  // Update currentItem reference if open
  if (currentItem && currentItem.id === id) {
    currentItem = reports.find(r => r.id === id) || currentItem;
    renderDetails(currentItem);
  }
  render();
}

function updateStatus(id, status) {
  reports = reports.map(r => r.id === id ? { ...r, status } : r);
  saveReports();
  if (currentItem && currentItem.id === id) {
    currentItem = reports.find(r => r.id === id) || currentItem;
    renderDetails(currentItem);
  }
  render();
}

/* ─────────────────────────────────────────
   FILTER HELPERS
───────────────────────────────────────── */
function clearFilters() {
  searchQuery = '';
  typeFilter  = 'all';
  catFilter   = 'all';
  document.getElementById('search-input').value   = '';
  document.getElementById('type-filter').value    = 'all';
  document.getElementById('category-filter').value= 'all';
  renderCards();
}

/* ─────────────────────────────────────────
   EVENT WIRING
───────────────────────────────────────── */
function setupEvents() {
  /* Theme */
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  /* Open report modal */
  document.getElementById('open-report-btn').addEventListener('click', openReportModal);

  /* Close report modal */
  document.getElementById('close-report-modal').addEventListener('click', closeReportModal);
  document.getElementById('cancel-report-btn').addEventListener('click', closeReportModal);

  /* Form submit */
  document.getElementById('report-form').addEventListener('submit', handleFormSubmit);

  /* Tabs */
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected','true');
      activeTab = btn.dataset.tab;
      renderCards();
    });
  });

  /* Search */
  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderCards();
  });

  /* Filters */
  document.getElementById('type-filter').addEventListener('change', (e) => { typeFilter = e.target.value; renderCards(); });
  document.getElementById('category-filter').addEventListener('change', (e) => { catFilter = e.target.value; renderCards(); });
  document.getElementById('sort-order').addEventListener('change', (e) => { sortOrder = e.target.value; renderCards(); });

  /* Image upload */
  document.getElementById('f-image').addEventListener('change', (e) => handleImageSelect(e.target.files[0]));
  document.getElementById('remove-image-btn').addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); resetImageUpload(); });

  /* Drag + drop on file zone */
  const dz = document.getElementById('file-drop-zone');
  dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.style.borderColor = 'var(--primary)'; });
  dz.addEventListener('dragleave', () => { dz.style.borderColor = ''; });
  dz.addEventListener('drop', (e) => { e.preventDefault(); dz.style.borderColor = ''; handleImageSelect(e.dataTransfer.files[0]); });

  /* Close modals on backdrop click */
  document.getElementById('report-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeReportModal();
  });
  document.getElementById('details-modal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDetailsModal();
  });

  /* Keyboard: Escape closes modals */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.getElementById('details-modal').classList.contains('open')) closeDetailsModal();
      else if (document.getElementById('report-modal').classList.contains('open')) closeReportModal();
    }
  });

  /* Event delegation — cards grid */
  document.getElementById('cards-grid').addEventListener('click', (e) => {
    const favBtn  = e.target.closest('[data-action="fav"]');
    const detBtn  = e.target.closest('[data-action="details"]');
    if (favBtn)  { e.stopPropagation(); toggleFavorite(favBtn.dataset.id); return; }
    if (detBtn)  { const item = reports.find(r => r.id === detBtn.dataset.id); if (item) openDetailsModal(item); }
  });

  /* Event delegation — details modal */
  document.getElementById('details-content').addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-action="close-details"]');
    const favBtn   = e.target.closest('[data-action="details-fav"]');
    const matchBtn = e.target.closest('[data-action="open-match"]');
    if (closeBtn) { closeDetailsModal(); return; }
    if (favBtn  ) { if (currentItem) toggleFavorite(currentItem.id); return; }
    if (matchBtn) {
      const item = reports.find(r => r.id === matchBtn.dataset.id);
      if (item) openDetailsModal(item);
    }
  });
  document.getElementById('details-content').addEventListener('change', (e) => {
    const sel = e.target.closest('[data-action="update-status"]');
    if (sel && currentItem) updateStatus(currentItem.id, sel.value);
  });
}

/* ─────────────────────────────────────────
   INIT
───────────────────────────────────────── */
function init() {
  loadTheme();
  loadReports();
  render();
  setupEvents();
}

document.addEventListener('DOMContentLoaded', init);
