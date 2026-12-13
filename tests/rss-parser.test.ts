import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  mergeAndDedupeNews,
  parseFeedXml,
  sanitizeUrl,
  stripHtml,
  type FeedSource,
} from '../src/lib/rss-parser.ts';

const SAMPLE_SOURCE: FeedSource = {
  id: 'eff',
  name: 'EFF Deeplinks',
  url: 'https://www.eff.org/rss/updates.xml',
  lang: 'en',
};

describe('rss-parser', () => {
  it('sanitizes dangerous schemes and preserves http/https', () => {
    assert.equal(sanitizeUrl('javascript:alert(1)'), null);
    assert.equal(sanitizeUrl('data:text/html,hi'), null);
    assert.equal(sanitizeUrl('/relative/path'), null);
    assert.equal(sanitizeUrl('https://eff.org/post'), 'https://eff.org/post');
  });

  it('strips HTML tags and decodes common entities', () => {
    const clean = stripHtml('<p>Hola &amp; <strong>privacidad</strong> &mdash; test</p>');
    assert.equal(clean, 'Hola & privacidad — test');
  });

  it('parses RSS 2.0 feeds and rejects unsafe links', () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0">
        <channel>
          <title>EFF</title>
          <item>
            <title>Protege tu &amp;quot;metadata&amp;quot;</title>
            <link>https://www.eff.org/deeplinks/2026/12/test</link>
            <pubDate>Fri, 11 Dec 2026 12:00:00 GMT</pubDate>
            <description><![CDATA[<p>Resumen <em>limpio</em> de prueba.</p>]]></description>
          </item>
          <item>
            <title>Malicioso</title>
            <link>javascript:evil()</link>
          </item>
        </channel>
      </rss>`;
    const items = parseFeedXml(xml, SAMPLE_SOURCE);
    assert.equal(items.length, 1);
    assert.equal(items[0].url, 'https://www.eff.org/deeplinks/2026/12/test');
    assert.equal(items[0].summary, 'Resumen limpio de prueba.');
  });

  it('parses Atom feeds and deduplicates merged items', () => {
    const atom = `<?xml version="1.0" encoding="UTF-8"?>
      <feed xmlns="http://www.w3.org/2005/Atom">
        <entry>
          <title>Entrada Atom</title>
          <link rel="alternate" href="https://mullvad.net/en/blog/post-1?utm_source=rss" />
          <updated>2026-12-12T08:00:00Z</updated>
          <summary>Contenido Atom</summary>
        </entry>
      </feed>`;
    const items = parseFeedXml(atom, {
      id: 'mullvad',
      name: 'Mullvad',
      url: 'https://mullvad.net/en/blog/feed/atom/',
      lang: 'en',
    });
    assert.equal(items.length, 1);

    const duped = mergeAndDedupeNews([
      ...items,
      { ...items[0], id: 'dup-1', url: 'https://mullvad.net/en/blog/post-1/' },
    ]);
    assert.equal(duped.length, 1);
  });
});
