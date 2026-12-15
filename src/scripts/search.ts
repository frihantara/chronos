import Fuse from 'fuse.js';

interface Item { u: string; ty: string; ti: string; al: string; d: string; kw: string; f?: number }

const dlg = document.getElementById('search-dialog') as HTMLDialogElement;
const input = document.getElementById('search-input') as HTMLInputElement;
const list = document.getElementById('search-results') as HTMLUListElement;
const catsEl = document.getElementById('search-cats') as HTMLElement;
const lang = dlg.dataset.lang || 'en';
const i18n = JSON.parse(dlg.dataset.i18n || '{}');
let fuse: Fuse<Item> | null = null;
let items: Item[] = [];
let cat = 'all';
let active = -1;
let state: 'idle' | 'loading' | 'ready' | 'error' = 'idle';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

async function ensure() {
  if (state === 'ready' || state === 'loading') return;
  state = 'loading';
  render();
  try {
    const res = await fetch(`/${lang}/search-index.json`);
    if (!res.ok) throw new Error(String(res.status));
    items = await res.json();
    fuse = new Fuse(items, {
      keys: [{ name: 'ti', weight: 3 }, { name: 'al', weight: 2 }, { name: 'kw', weight: 1.2 }, { name: 'd', weight: 1 }],
      threshold: 0.34, ignoreLocation: true, minMatchCharLength: 2, includeScore: true,
    });
    state = 'ready';
  } catch {
    state = 'error';
  }
  render();
}

function results(): { head?: string; rows: Item[] } {
  const q = input.value.trim();
  let rows: Item[];
  if (!q) {
    rows = items.filter((i) => i.f);
    if (cat !== 'all') rows = items.filter((i) => i.ty === cat).slice(0, 8);
    return { head: i18n.suggest, rows: rows.slice(0, 8) };
  }
  rows = fuse!.search(q, { limit: 40 }).map((r) => r.item);
  if (cat !== 'all') rows = rows.filter((i) => i.ty === cat);
  return { rows: rows.slice(0, 12) };
}

function render() {
  active = -1;
  if (state === 'loading' || state === 'idle') { list.innerHTML = `<li class="px-4 py-6 text-mute">${esc(i18n.loading)}</li>`; return; }
  if (state === 'error') { list.innerHTML = `<li class="px-4 py-6 text-mute">${esc(i18n.error)}</li>`; return; }
  const { head, rows } = results();
  if (!rows.length) { list.innerHTML = `<li class="px-4 py-6 text-mute">${esc(i18n.none)}</li>`; return; }
  list.innerHTML = (head ? `<li class="px-4 pt-2 pb-1 label" role="presentation">${esc(head)}</li>` : '') +
    rows.map((r, i) => `<li role="option" id="sr-${i}" aria-selected="false"><a href="${r.u}" class="grid gap-0.5 px-4 py-3 border-l-2 border-transparent hover:bg-surface focus:bg-surface" data-i="${i}">
      <span class="flex items-baseline gap-3 flex-wrap"><span class="font-serif text-xl text-paper">${esc(r.ti)}</span><span class="meta">${esc(i18n.cat[r.ty] || r.ty)}</span></span>
      <span class="text-sm text-mute line-clamp-2">${esc(r.d)}</span></a></li>`).join('');
}

function setActive(n: number) {
  const links = [...list.querySelectorAll<HTMLAnchorElement>('a[data-i]')];
  if (!links.length) return;
  active = (n + links.length) % links.length;
  links.forEach((a, i) => {
    const on = i === active;
    a.classList.toggle('bg-surface', on);
    a.classList.toggle('!border-gold', on);
    a.parentElement!.setAttribute('aria-selected', String(on));
    if (on) { input.setAttribute('aria-activedescendant', a.parentElement!.id); a.scrollIntoView({ block: 'nearest' }); }
  });
}

input.addEventListener('input', () => { if (state === 'ready') render(); });
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
  else if (e.key === 'Home' && list.querySelector('a')) { e.preventDefault(); setActive(0); }
  else if (e.key === 'End') { e.preventDefault(); setActive(-2); }
  else if (e.key === 'Enter') {
    const links = list.querySelectorAll<HTMLAnchorElement>('a[data-i]');
    const target = links[active >= 0 ? active : 0];
    if (target) { e.preventDefault(); location.href = target.href; }
  }
});
catsEl.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-cat]');
  if (!b) return;
  cat = b.dataset.cat!;
  catsEl.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  if (state === 'ready') render();
  input.focus();
});
dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
dlg.addEventListener('open-search', () => { ensure(); render(); });
ensure();
