import { XMLParser } from 'fast-xml-parser';

export type FeedLanguage = 'es' | 'en';

export interface FeedSource {
  id: string;
  name: string;
  url: string;
  lang: FeedLanguage;
}

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  sourceId: string;
  sourceName: string;
  lang: FeedLanguage;
  publishedAt: string;
  summary: string;
}

export interface WeeklyNewsSnapshot {
  editionId: string;
  updatedAt: string;
  nextRotationAt: string;
  sourcesActive: number;
  sourcesTotal: number;
  items: NewsItem[];
}

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: true,
  parseTagValue: false,
});

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&ndash;': '–',
  '&mdash;': '—',
  '&hellip;': '…',
};

export function sanitizeUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, num: string) => {
      const code = Number(num);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp|ndash|mdash|hellip|#39);/g, (entity) => {
      return HTML_ENTITIES[entity] ?? entity;
    });
}

export function stripHtml(raw: unknown, maxLen = 220): string {
  if (typeof raw !== 'string') {
    return '';
  }
  const withoutTags = raw
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');

  const normalized = decodeEntities(withoutTags).replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLen).replace(/\s+\S*$/, '');
  return `${sliced || normalized.slice(0, maxLen)}…`;
}

function readText(val: unknown): string {
  if (typeof val === 'string') {
    return val;
  }
  if (val && typeof val === 'object') {
    const record = val as Record<string, unknown>;
    if (typeof record['#text'] === 'string') {
      return record['#text'];
    }
  }
  return '';
}

function extractAtomLink(linkField: unknown): string | null {
  if (typeof linkField === 'string') {
    return sanitizeUrl(linkField);
  }
  const candidates = Array.isArray(linkField) ? linkField : [linkField];
  for (const candidate of candidates) {
    if (typeof candidate === 'string') {
      const valid = sanitizeUrl(candidate);
      if (valid) return valid;
    } else if (candidate && typeof candidate === 'object') {
      const record = candidate as Record<string, unknown>;
      const rel = typeof record['@_rel'] === 'string' ? record['@_rel'] : 'alternate';
      if (rel === 'alternate' || !record['@_rel']) {
        const valid = sanitizeUrl(record['@_href']);
        if (valid) return valid;
      }
    }
  }
  for (const candidate of candidates) {
    if (candidate && typeof candidate === 'object') {
      const valid = sanitizeUrl((candidate as Record<string, unknown>)['@_href']);
      if (valid) return valid;
    }
  }
  return null;
}

function normalizeDate(raw: unknown): string | null {
  const text = readText(raw).trim();
  if (!text) return null;
  const parsed = new Date(text);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed.toISOString();
}

function buildItemId(sourceId: string, url: string): string {
  let hash = 0;
  for (let i = 0; i < url.length; i += 1) {
    hash = (hash * 31 + url.charCodeAt(i)) >>> 0;
  }
  return `${sourceId}-${hash.toString(36)}`;
}

function normalizeUrlForDedupe(url: string): string {
  try {
    const u = new URL(url);
    u.hash = '';
    for (const key of [...u.searchParams.keys()]) {
      if (key.startsWith('utm_') || key === 'ref' || key === 'source') {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\/+$/, '').toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

export function parseFeedXml(xml: string, source: FeedSource): NewsItem[] {
  if (!xml || !xml.trim()) {
    return [];
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = xmlParser.parse(xml) as Record<string, unknown>;
  } catch {
    return [];
  }

  const results: NewsItem[] = [];

  // RSS 2.0
  const rss = parsed.rss as Record<string, unknown> | undefined;
  const channel = rss?.channel as Record<string, unknown> | undefined;
  if (channel?.item) {
    const items = Array.isArray(channel.item) ? channel.item : [channel.item];
    for (const rawItem of items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const item = rawItem as Record<string, unknown>;
      const url = sanitizeUrl(readText(item.link) || readText(item.guid));
      const title = stripHtml(readText(item.title), 160);
      if (!url || !title) continue;
      const publishedAt =
        normalizeDate(item.pubDate) ??
        normalizeDate(item['dc:date']) ??
        new Date().toISOString();
      const summary = stripHtml(
        readText(item.description) || readText(item['content:encoded']),
        210,
      );
      results.push({
        id: buildItemId(source.id, url),
        title,
        url,
        sourceId: source.id,
        sourceName: source.name,
        lang: source.lang,
        publishedAt,
        summary,
      });
    }
    return results;
  }

  // Atom
  const feed = parsed.feed as Record<string, unknown> | undefined;
  if (feed?.entry) {
    const entries = Array.isArray(feed.entry) ? feed.entry : [feed.entry];
    for (const rawEntry of entries) {
      if (!rawEntry || typeof rawEntry !== 'object') continue;
      const entry = rawEntry as Record<string, unknown>;
      const url = extractAtomLink(entry.link);
      const title = stripHtml(readText(entry.title), 160);
      if (!url || !title) continue;
      const publishedAt =
        normalizeDate(entry.published) ??
        normalizeDate(entry.updated) ??
        new Date().toISOString();
      const summary = stripHtml(
        readText(entry.summary) || readText(entry.content),
        210,
      );
      results.push({
        id: buildItemId(source.id, url),
        title,
        url,
        sourceId: source.id,
        sourceName: source.name,
        lang: source.lang,
        publishedAt,
        summary,
      });
    }
  }

  return results;
}

export function mergeAndDedupeNews(
  items: readonly NewsItem[],
  maxPerSource = 5,
  maxTotal = 36,
): NewsItem[] {
  const sorted = [...items].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const perSource = new Map<string, number>();
  const output: NewsItem[] = [];

  for (const item of sorted) {
    const cleanUrl = normalizeUrlForDedupe(item.url);
    const cleanTitle = item.title.trim().toLowerCase();
    if (seenUrls.has(cleanUrl) || seenTitles.has(cleanTitle)) {
      continue;
    }
    const currentSourceCount = perSource.get(item.sourceId) ?? 0;
    if (currentSourceCount >= maxPerSource) {
      continue;
    }

    seenUrls.add(cleanUrl);
    seenTitles.add(cleanTitle);
    perSource.set(item.sourceId, currentSourceCount + 1);
    output.push(item);

    if (output.length >= maxTotal) {
      break;
    }
  }

  return output;
}
