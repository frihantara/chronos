import { getCollection } from 'astro:content';
import entriesJson from '../data/entries.json';
import timelineJson from '../data/timeline.json';
import themesJson from '../data/themes.json';
import refsJson from '../data/references.json';
import { z } from 'astro/zod';
import { LANGS, type Lang, useT } from './i18n';

export type EntryType = 'civilizations' | 'events' | 'figures';
export const TYPES: EntryType[] = ['civilizations', 'events', 'figures'];

const MetaSchema = z.object({
  id: z.string(),
  type: z.enum(['civilizations', 'events', 'figures']),
  slug: z.object({ en: z.string(), id: z.string() }),
  period: z.string(),
  themes: z.array(z.string()),
  date: z.object({ start: z.number(), end: z.number().nullable(), approx: z.boolean() }),
  coords: z.tuple([z.number(), z.number()]),
  motif: z.string(),
  figureCategory: z.string().optional(),
  related: z.object({ civilizations: z.array(z.string()), events: z.array(z.string()), figures: z.array(z.string()) }),
});
export type Meta = z.infer<typeof MetaSchema>;
export const metas: Meta[] = z.array(MetaSchema).parse(entriesJson);
const metaById = new Map(metas.map((m) => [m.id, m]));

export interface PeriodMeta { id: string; slug: Record<Lang, string>; start: number; end: number | null; approx: boolean; motif: string; extra: { civilizations?: string[] } }
export const periodMetas = timelineJson as PeriodMeta[];
export interface ThemeMeta { id: string; slug: Record<Lang, string>; motif: string }
export const themeMetas = themesJson as ThemeMeta[];

type Item = Record<string, any>;
const cache = new Map<string, Record<Lang, Map<string, Item>>>();
async function load(coll: 'civilizations' | 'events' | 'figures' | 'periods' | 'themes') {
  if (cache.has(coll)) return cache.get(coll)!;
  const docs = await getCollection(coll);
  const out = { en: new Map<string, Item>(), id: new Map<string, Item>() } as Record<Lang, Map<string, Item>>;
  for (const d of docs) for (const it of (d.data as any).items) out[(d.data as any).lang as Lang].set(it.id, it);
  // integrity: every id must exist in both languages
  for (const id of out.en.keys()) if (!out.id.has(id)) throw new Error(`Missing Indonesian translation for ${coll}/${id}`);
  for (const id of out.id.keys()) if (!out.en.has(id)) throw new Error(`Missing English translation for ${coll}/${id}`);
  cache.set(coll, out);
  return out;
}

export const SECTION_ORDER: Record<EntryType, string[]> = {
  civilizations: ['overview', 'location', 'origins', 'development', 'political', 'society', 'religion', 'economy', 'military', 'achievements', 'legacy'],
  events: ['overview', 'background', 'causes', 'developments', 'consequences', 'significance'],
  figures: ['biography', 'birthdeath', 'background', 'achievements', 'contributions', 'controversies', 'legacy'],
};
const LABEL: Record<EntryType, Record<string, string>> = {
  civilizations: { political: 'sec.politics' },
  events: {},
  figures: { background: 'sec.fbackground', legacy: 'sec.flegacy', birthdeath: 'sec.birthdeath' },
};
export const sectionLabelKey = (type: EntryType, key: string) => LABEL[type][key] ?? `sec.${key}`;

export interface Entry extends Meta {
  lang: Lang;
  slugL: string;
  url: string;
  title: string;
  altTitle: string;
  description: string;
  location: string;
  dateLabel: string;
  dateShort: string;
  role?: string;
  born?: string;
  died?: string;
  sections: Record<string, string[]>;
  readMin: number;
}

export const urlFor = (lang: Lang, section: string, slug?: string) => `/${lang}/${section}/${slug ? slug + '/' : ''}`;
export const entryUrl = (lang: Lang, m: Meta) => urlFor(lang, m.type, m.slug[lang]);
export const periodUrl = (lang: Lang, p: PeriodMeta) => urlFor(lang, 'timeline', p.slug[lang]);
export const themeUrl = (lang: Lang, t: ThemeMeta) => urlFor(lang, 'themes', t.slug[lang]);

import { fmtRange } from './i18n';
const wordCount = (s: Record<string, string[]>) => Object.values(s).flat().join(' ').split(/\s+/).length;

export async function getEntries(lang: Lang, type?: EntryType): Promise<Entry[]> {
  const out: Entry[] = [];
  for (const t of TYPES) {
    if (type && t !== type) continue;
    const c = await load(t);
    for (const m of metas.filter((x) => x.type === t)) {
      const it = c[lang].get(m.id)!;
      const other = c[lang === 'en' ? 'id' : 'en'].get(m.id)!;
      out.push({
        ...m, lang, slugL: m.slug[lang], url: entryUrl(lang, m), title: it.title, altTitle: other.title, description: it.description,
        location: it.location ?? '', dateLabel: it.dateLabel ?? fmtRange(m.date.start, m.date.end, lang, m.date.approx), dateShort: fmtRange(m.date.start, m.date.end, lang, m.date.approx),
        role: it.role, born: it.born, died: it.died, sections: it.sections,
        readMin: Math.max(2, Math.round(wordCount(it.sections) / 200)),
      });
    }
  }
  return out;
}
export async function getEntry(lang: Lang, type: EntryType, slug: string) {
  return (await getEntries(lang, type)).find((e) => e.slugL === slug);
}
export async function getEntryById(lang: Lang, id: string) {
  const m = metaById.get(id);
  return m ? (await getEntries(lang, m.type)).find((e) => e.id === id) : undefined;
}

export async function getPeriods(lang: Lang) {
  const c = await load('periods');
  return periodMetas.map((p) => {
    const it = c[lang].get(p.id)!;
    const other = c[lang === 'en' ? 'id' : 'en'].get(p.id)!;
    return { ...p, lang, url: periodUrl(lang, p), title: it.title, altTitle: other.title, description: it.description, range: it.range as string, intro: it.intro as string[], background: it.background as string[], developments: it.developments as string[], milestones: it.milestones as { y: string; t: string }[] };
  });
}
export async function getThemes(lang: Lang) {
  const c = await load('themes');
  return themeMetas.map((t) => {
    const it = c[lang].get(t.id)!;
    const other = c[lang === 'en' ? 'id' : 'en'].get(t.id)!;
    return { ...t, lang, url: themeUrl(lang, t), title: it.title, altTitle: other.title, description: it.description, intro: it.intro as string[] };
  });
}

export interface Ref { a: string; t: string; y: string; p: string }
export const readingFor = (id: string): Ref[] => (refsJson as Record<string, Ref[]>)[id] ?? [];
export function onlineRefs(type: EntryType | 'period', title: string, lang: Lang) {
  const t = useT(lang);
  const base = [
    { n: `Encyclopaedia Britannica — ${title}`, u: 'https://www.britannica.com/' },
    { n: `World History Encyclopedia — ${title}`, u: 'https://www.worldhistory.org/' },
  ];
  if (type === 'civilizations' || type === 'period') base.push({ n: 'UNESCO World Heritage List', u: 'https://whc.unesco.org/en/list/' }, { n: 'The Metropolitan Museum of Art — Heilbrunn Timeline of Art History', u: 'https://www.metmuseum.org/toah/' });
  return base;
}

export const periodOf = (id: string) => periodMetas.find((p) => p.id === id)!;
export const metaOf = (id: string) => metaById.get(id);
export const LANG_LIST = LANGS;

export interface Related { civilizations: Entry[]; events: Entry[]; figures: Entry[] }
export async function getRelated(lang: Lang, e: Meta): Promise<Related> {
  const pick = async (ids: string[]) => (await Promise.all(ids.map((i) => getEntryById(lang, i)))).filter(Boolean) as Entry[];
  return { civilizations: await pick(e.related.civilizations), events: await pick(e.related.events), figures: await pick(e.related.figures) };
}

export async function moreLike(lang: Lang, e: Meta, n = 3): Promise<Entry[]> {
  const all = await getEntries(lang);
  return all
    .filter((x) => x.id !== e.id)
    .map((x) => ({ x, s: x.themes.filter((t) => e.themes.includes(t)).length * 2 + (x.period === e.period ? 1 : 0) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((o) => o.x);
}
