import type { APIRoute } from 'astro';
import { getEntries, getPeriods, getThemes } from '../../lib/data';
import { LANGS, type Lang } from '../../lib/i18n';
export function getStaticPaths() { return LANGS.map((lang) => ({ params: { lang } })); }
const featured = new Set(['roman-empire', 'ancient-egypt', 'world-war-ii', 'leonardo-da-vinci', 'majapahit', 'indonesian-proclamation', 'mesopotamia', 'isaac-newton']);
export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const periods = await getPeriods(lang);
  const pName = (id: string) => periods.find((p) => p.id === id)?.title ?? '';
  const entries = await getEntries(lang);
  const out = [
    ...entries.map((e) => ({ u: e.url, ty: e.type, ti: e.title, al: e.altTitle, d: e.description, kw: [e.location, pName(e.period), e.role ?? ''].join(' '), ...(featured.has(e.id) ? { f: 1 } : {}) })),
    ...periods.map((p) => ({ u: p.url, ty: 'periods', ti: p.title, al: p.altTitle, d: p.description, kw: p.range })),
    ...(await getThemes(lang)).map((t) => ({ u: t.url, ty: 'themes', ti: t.title, al: t.altTitle, d: t.description, kw: '' })),
  ];
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
};
