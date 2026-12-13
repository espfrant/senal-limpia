import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  mergeAndDedupeNews,
  parseFeedXml,
  type FeedSource,
  type NewsItem,
  type WeeklyNewsSnapshot,
} from '../src/lib/rss-parser.ts';
import { getIsoWeekInfo } from '../src/lib/weekly.ts';

const SOURCES: readonly FeedSource[] = [
  {
    id: 'eff',
    name: 'EFF Deeplinks',
    url: 'https://www.eff.org/rss/updates.xml',
    lang: 'en',
  },
  {
    id: 'privacy-guides',
    name: 'Privacy Guides',
    url: 'https://www.privacyguides.org/articles/feed_rss_created.xml',
    lang: 'en',
  },
  {
    id: 'proton',
    name: 'Proton Blog',
    url: 'https://proton.me/blog/feed',
    lang: 'en',
  },
  {
    id: 'tor',
    name: 'Tor Project',
    url: 'https://blog.torproject.org/feed.xml',
    lang: 'en',
  },
  {
    id: 'mullvad',
    name: 'Mullvad Blog',
    url: 'https://mullvad.net/en/blog/feed/atom/',
    lang: 'en',
  },
  {
    id: 'derechos-digitales',
    name: 'Derechos Digitales',
    url: 'https://www.derechosdigitales.org/feed/',
    lang: 'es',
  },
  {
    id: 'una-al-dia',
    name: 'Una al Día (Hispasec)',
    url: 'https://unaaldia.hispasec.com/feed',
    lang: 'es',
  },
  {
    id: 'genbeta-privacidad',
    name: 'Genbeta Privacidad',
    url: 'https://www.genbeta.com/tag/privacidad/rss2.xml',
    lang: 'es',
  },
];

async function fetchSource(source: FeedSource): Promise<{ source: FeedSource; items: NewsItem[] }> {
  try {
    const response = await fetch(source.url, {
      signal: AbortSignal.timeout(10_000),
      headers: {
        'User-Agent': 'SenalLimpiaBot/1.0 (+https://espfrant.github.io/senal-limpia/)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
      },
    });
    if (!response.ok) {
      console.warn(`[warn] ${source.name}: HTTP ${response.status}`);
      return { source, items: [] };
    }
    const xml = await response.text();
    const items = parseFeedXml(xml, source);
    console.log(`[ok] ${source.name}: ${items.length} entradas`);
    return { source, items };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[warn] ${source.name}: ${message}`);
    return { source, items: [] };
  }
}

async function main(): Promise<void> {
  const __dirname = dirname(fileURLToPath(import.meta.url));
  const outPath = resolve(__dirname, '../src/data/weekly-news.json');

  const results = await Promise.all(SOURCES.map((source) => fetchSource(source)));
  const activeCount = results.filter((entry) => entry.items.length > 0).length;
  const merged = mergeAndDedupeNews(
    results.flatMap((entry) => entry.items),
    5,
    36,
  );

  if (merged.length === 0) {
    if (existsSync(outPath)) {
      console.warn('[warn] No se pudieron recoger noticias nuevas; se conserva el snapshot existente.');
      return;
    }
    throw new Error('No se pudo obtener ninguna noticia y no existe snapshot previo.');
  }

  const now = new Date();
  const weekInfo = getIsoWeekInfo(now);
  const snapshot: WeeklyNewsSnapshot = {
    editionId: weekInfo.editionId,
    updatedAt: now.toISOString(),
    nextRotationAt: weekInfo.nextRotationIso,
    sourcesActive: activeCount,
    sourcesTotal: SOURCES.length,
    items: merged,
  };

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(
    `[done] ${merged.length} noticias guardadas (${activeCount}/${SOURCES.length} fuentes activas) -> ${weekInfo.editionId}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
