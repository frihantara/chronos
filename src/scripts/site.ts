const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const lang = document.body.dataset.lang || 'en';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* safe localStorage */
const store = {
  get<T>(k: string, d: T): T { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } },
  set(k: string, v: unknown) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};

/* toast */
let toastTimer: number;
export function toast(msg: string) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.style.opacity = '1';
  clearTimeout(toastTimer); toastTimer = window.setTimeout(() => (el.style.opacity = '0'), 2200);
}

/* language preference */
$$('a[data-lang-pref]').forEach((a) => a.addEventListener('click', () => store.set('chronos:lang', a.dataset.langPref)));
store.set('chronos:lang', lang);

/* mobile menu */
const btn = $('#menu-btn'), menu = $('#mobile-menu');
function setMenu(open: boolean) {
  if (!btn || !menu) return;
  menu.classList.toggle('hidden', !open);
  btn.setAttribute('aria-expanded', String(open));
  $('.m-open', btn)?.classList.toggle('hidden', open);
  $('.m-close', btn)?.classList.toggle('hidden', !open);
}
btn?.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width:1280px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* back to top */
const top = $('#to-top');
const onScrollTop = () => {
  const on = scrollY > 900;
  if (top) { top.style.opacity = on ? '1' : '0'; top.style.pointerEvents = on ? 'auto' : 'none'; }
};
top?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));
addEventListener('scroll', onScrollTop, { passive: true }); onScrollTop();

/* search dialog */
const sd = $<HTMLDialogElement>('#search-dialog');
function openSearch() {
  if (!sd) return;
  if (!sd.open) sd.showModal();
  document.body.style.overflow = 'hidden';
  import('./search').then(() => sd.dispatchEvent(new Event('open-search'))).catch(() => {});
  setTimeout(() => $<HTMLInputElement>('#search-input')?.focus(), 30);
}
$$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch));
$$('[data-search-close]').forEach((b) => b.addEventListener('click', () => sd?.close()));
sd?.addEventListener('click', (e) => { if ((e.target as HTMLElement).hasAttribute('data-search-backdrop')) sd.close(); });
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); sd?.open ? sd.close() : openSearch(); }
  else if (e.key === '/' && !/input|textarea/i.test((e.target as HTMLElement).tagName) && !sd?.open) { e.preventDefault(); openSearch(); }
});

/* bookmarks */
interface BM { id: string; type: string; lang: string; url: string; title: string }
const BK = 'chronos:bookmarks';
const bmAll = () => store.get<BM[]>(BK, []);
function syncBookmarkButtons() {
  const all = bmAll();
  $$('[data-bookmark]').forEach((b) => {
    const on = all.some((x) => x.id === b.dataset.id && x.lang === lang);
    b.setAttribute('aria-pressed', String(on));
    const label = $('.bm-label', b); if (label) label.textContent = on ? b.dataset.on! : b.dataset.off!;
    $('.bm-off', b)?.classList.toggle('hidden', on); $('.bm-on', b)?.classList.toggle('hidden', !on);
  });
}
$$('[data-bookmark]').forEach((b) => b.addEventListener('click', () => {
  let all = bmAll();
  const has = all.some((x) => x.id === b.dataset.id && x.lang === lang);
  all = has ? all.filter((x) => !(x.id === b.dataset.id && x.lang === lang)) : [...all, { id: b.dataset.id!, type: b.dataset.type!, lang, url: b.dataset.url!, title: b.dataset.title! }];
  if (!store.set(BK, all)) toast('Storage unavailable');
  syncBookmarkButtons();
}));
syncBookmarkButtons();
const bmList = $('[data-bookmarks-list]');
function renderBookmarks() {
  if (!bmList) return;
  const all = bmAll();
  const empty = $('[data-bookmarks-empty]');
  bmList.innerHTML = '';
  empty?.classList.toggle('hidden', all.length > 0);
  for (const b of all) {
    const li = document.createElement('li');
    li.className = 'flex items-center justify-between gap-4 border border-line bg-ink-2 px-4 py-3';
    const a = document.createElement('a');
    a.href = b.url; a.className = 'font-serif text-2xl hover:text-gold';
    a.textContent = b.title;
    const tag = document.createElement('span'); tag.className = 'chip ml-3 align-middle'; tag.textContent = b.lang.toUpperCase();
    a.append(tag);
    const rm = document.createElement('button');
    rm.type = 'button'; rm.className = 'chip'; rm.textContent = bmList.dataset.remove || 'Remove';
    rm.addEventListener('click', () => { store.set(BK, bmAll().filter((x) => !(x.id === b.id && x.lang === b.lang))); renderBookmarks(); });
    li.append(a, rm); bmList.append(li);
  }
}
renderBookmarks();

/* share */
$$('[data-share]').forEach((b) => b.addEventListener('click', async () => {
  const data = { title: document.title, text: b.dataset.text || '', url: location.href.split('#')[0] };
  try {
    if (navigator.share) { await navigator.share(data); return; }
  } catch (e) { if ((e as DOMException).name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(data.url); toast(b.dataset.copied || 'Link copied'); }
  catch {
    const ta = document.createElement('textarea'); ta.value = data.url; document.body.append(ta); ta.select();
    try { document.execCommand('copy'); toast(b.dataset.copied || 'Link copied'); } catch { prompt('URL', data.url); }
    ta.remove();
  }
}));

/* article: progress, resume, toc highlight */
const article = $('[data-article]');
if (article) {
  const bar = $('#read-progress');
  const key = 'chronos:progress';
  const id = article.dataset.article!;
  let tick = false, lastSave = 0;
  const pct = () => {
    const r = article.getBoundingClientRect();
    const total = r.height - innerHeight * 0.6;
    return Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
  };
  const upd = () => {
    tick = false;
    const p = pct();
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (Date.now() - lastSave > 800) { lastSave = Date.now(); const m = store.get<Record<string, number>>(key, {}); if (p > 0.02) { m[id] = Math.round(p * 1000) / 1000; store.set(key, m); } }
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
  const saved = store.get<Record<string, number>>(key, {})[id];
  const resume = $('[data-resume]');
  if (resume && saved && saved > 0.06 && saved < 0.95 && scrollY < 200) {
    resume.classList.remove('hidden');
    resume.addEventListener('click', () => {
      const r = article.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + saved * (r.height - innerHeight * 0.6), behavior: reduced ? 'auto' : 'smooth' });
      resume.classList.add('hidden');
    });
  }
  const links = $$<HTMLAnchorElement>('[data-toc] a');
  const heads = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
  if (heads.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => {
      for (const en of ents) if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.hash === '#' + en.target.id));
      }
    }, { rootMargin: '-20% 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
  }
  $$('[data-toc] a').forEach((a) => a.addEventListener('click', () => { const d = a.closest('details'); if (d && matchMedia('(max-width:1023px)').matches) d.open = false; }));
}

/* random discovery */
$$('[data-random]').forEach((b) => b.addEventListener('click', async () => {
  try {
    const items: { u: string; ty: string }[] = await (await fetch(`/${lang}/search-index.json`)).json();
    const pool = items.filter((i) => ['civilizations', 'events', 'figures'].includes(i.ty) && i.u !== location.pathname);
    location.href = pool[Math.floor(Math.random() * pool.length)].u;
  } catch { toast('…'); }
}));

/* on this day */
const otd = $('[data-otd]');
if (otd) {
  const data: { m: number; d: number; y: number; t: string; u?: string; ti?: string }[] = JSON.parse($('script[type="application/json"]', otd)?.textContent || '[]');
  const out = $('[data-otd-list]', otd)!, note = $('[data-otd-note]', otd)!;
  const now = new Date(); const m = now.getMonth() + 1, d = now.getDate();
  const fmt = (y: number) => y < 0 ? `${Math.abs(y)} ${otd.dataset.bce}` : `${y} ${otd.dataset.ce}`;
  const mon = (mm: number, dd: number) => new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', { month: 'long', day: 'numeric' }).format(new Date(2001, mm - 1, dd));
  let rows = data.filter((x) => x.m === m && x.d === d);
  let upcoming = false;
  if (!rows.length) {
    upcoming = true;
    const doy = (mm: number, dd: number) => (mm - 1) * 31 + dd;
    const today = doy(m, d);
    rows = [...data].sort((a, b) => ((doy(a.m, a.d) - today + 372) % 372) - ((doy(b.m, b.d) - today + 372) % 372)).slice(0, 3);
  }
  note.textContent = upcoming ? otd.dataset.none! : mon(m, d);
  out.innerHTML = '';
  for (const r of rows) {
    const li = document.createElement('li');
    li.className = 'grid gap-1 border-t border-line pt-4 sm:grid-cols-[9rem_1fr] sm:gap-6';
    const date = document.createElement('div'); date.className = 'meta text-gold'; date.textContent = `${mon(r.m, r.d)} · ${fmt(r.y)}`;
    const body = document.createElement('div'); body.append(document.createTextNode(r.t + ' '));
    if (r.u) { const a = document.createElement('a'); a.href = r.u; a.className = 'text-gold border-b border-gold-dim'; a.textContent = r.ti || ''; body.append(a); }
    li.append(date, body); out.append(li);
  }
}

/* timeline interactions */
const tl = $('[data-timeline]');
if (tl) {
  const tabs = $$<HTMLButtonElement>('[data-tl-tab]', tl);
  const panels = $$('[data-tl-panel]', tl);
  const show = (id: string, push = true) => {
    tabs.forEach((t) => { const on = t.dataset.tlTab === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduced ? 'auto' : 'smooth' }); });
    panels.forEach((p) => (p.hidden = p.dataset.tlPanel !== id));
    if (push) history.replaceState(null, '', '#' + id);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.tlTab!));
    t.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (k) { e.preventDefault(); const n = tabs[(i + k + tabs.length) % tabs.length]; n.focus(); show(n.dataset.tlTab!); }
    });
  });
  $$('[data-tl-go]', tl).forEach((b) => b.addEventListener('click', () => { show(b.dataset.tlGo!); tl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); }));
  const h = location.hash.slice(1);
  if (tabs.some((t) => t.dataset.tlTab === h)) show(h, false);
}

/* filters (list pages) */
$$('[data-filter-group]').forEach((g) => {
  const items = $$('[data-filter-item]', g.closest('[data-filter-root]') || document);
  g.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
    if (!b) return;
    $$('[data-filter]', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const v = b.dataset.filter!;
    items.forEach((it) => { it.hidden = !(v === 'all' || (it.dataset.filterItem || '').split(' ').includes(v)); });
  });
});

/* lightbox */
const lb = $<HTMLDialogElement>('#lightbox');
if (lb) {
  const group = $$('[data-lb]');
  let idx = 0;
  const stage = $('[data-lb-stage]', lb)!;
  const set = (i: number) => {
    idx = (i + group.length) % group.length;
    const el = group[idx];
    stage.innerHTML = $('.plate', el)?.innerHTML || '';
    $('[data-lb-title]', lb)!.textContent = el.dataset.title || '';
    $('[data-lb-caption]', lb)!.textContent = el.dataset.caption || '';
    $('[data-lb-meta]', lb)!.textContent = el.dataset.meta || '';
    $('[data-lb-count]', lb)!.textContent = `${idx + 1} / ${group.length}`;
  };
  group.forEach((g, i) => g.addEventListener('click', () => { set(i); lb.showModal(); document.body.style.overflow = 'hidden'; }));
  $('[data-lb-close]', lb)?.addEventListener('click', () => lb.close());
  $('[data-lb-prev]', lb)?.addEventListener('click', () => set(idx - 1));
  $('[data-lb-next]', lb)?.addEventListener('click', () => set(idx + 1));
  lb.addEventListener('close', () => { document.body.style.overflow = ''; group[idx]?.focus(); });
  lb.addEventListener('click', (e) => { if ((e.target as HTMLElement).hasAttribute('data-lb-backdrop')) lb.close(); });
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') set(idx + 1); if (e.key === 'ArrowLeft') set(idx - 1); });
}

/* entrance animation (GSAP, lazy, respects reduced motion) */
const fades = $$('.fade-up');
if (fades.length) {
  const reveal = (els: HTMLElement[]) => els.forEach((e) => { e.style.opacity = '1'; e.style.transform = 'none'; });
  if (reduced) reveal(fades);
  else import('gsap').then(({ gsap }) => {
    const io = new IntersectionObserver((ents) => {
      for (const en of ents) if (en.isIntersecting) {
        io.unobserve(en.target);
        gsap.to(en.target, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: Number((en.target as HTMLElement).dataset.delay || 0) });
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    fades.forEach((e) => io.observe(e));
  }).catch(() => reveal(fades));
}
