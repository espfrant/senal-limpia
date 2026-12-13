import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getIsoWeekInfo, pickWeeklyItem } from '../lib/weekly';

export async function GET(context: APIContext) {
  const weekInfo = getIsoWeekInfo();
  const allApps = await getCollection('apps');
  const allGuides = (await getCollection('guias')).sort((a, b) => a.data.order - b.data.order);
  const allRecs = await getCollection('recomendaciones');
  const allReadings = await getCollection('lecturas');

  const featuredApp = pickWeeklyItem(allApps, weekInfo.weekIndex);
  const featuredGuide = pickWeeklyItem(allGuides, weekInfo.weekIndex);
  const featuredRec = pickWeeklyItem(allRecs, weekInfo.weekIndex);
  const featuredReading = pickWeeklyItem(allReadings, weekInfo.weekIndex);

  const site = context.site ?? new URL('https://espfrant.github.io');
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

  return rss({
    title: 'Señal Limpia — Minimalismo digital y privacidad práctica',
    description: 'Edición semanal y guías prácticas en español para reducir ruido digital y proteger tu privacidad.',
    site,
    items: [
      {
        title: `Edición ${weekInfo.editionId}: ${featuredRec.data.challengeTitle}`,
        pubDate: new Date(weekInfo.weekStartIso),
        description: `Reto semanal: ${featuredRec.data.challengeAction} · App destacada: ${featuredApp.data.name} · Guía: ${featuredGuide.data.title} · Lectura: ${featuredReading.data.title}`,
        link: `${base}/`,
      },
      ...allGuides.map((guide) => ({
        title: guide.data.title,
        pubDate: new Date(weekInfo.weekStartIso),
        description: guide.data.summary,
        link: `${base}/guias/${guide.id}/`,
      })),
    ],
    customData: '<language>es-es</language>',
  });
}
