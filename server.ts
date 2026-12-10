import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

interface MarketingNewsItem {
  title: string;
  source: string;
  date: string;
  pubTimestamp: number;
  category: string;
  summary: string;
  keyTakeaway: string;
  url: string;
}

interface NewsCacheEntry {
  dateKey: string;
  fetchedAt: string;
  items: MarketingNewsItem[];
  groundingSources: { title: string; uri: string }[];
}

let dailyNewsCache: NewsCacheEntry | null = null;

function getTodayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8230;/g, '…')
    .replace(/&#(\d+);/g, (_m, code) => String.fromCharCode(Number(code)))
    .replace(/&nbsp;/g, ' ');
}

function stripHtmlTags(html: string): string {
  return decodeHtmlEntities(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tagName: string): string {
  const regex = new RegExp(`<${tagName}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = block.match(regex);
  return match ? match[1].trim() : '';
}

function extractAllTags(block: string, tagName: string): string[] {
  const regex = new RegExp(`<${tagName}(?:\\s+[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  const results: string[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(block)) !== null) {
    results.push(stripHtmlTags(match[1]));
  }
  return results;
}

function formatDateEs(dateStr: string): { formatted: string; timestamp: number } {
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) {
    return { formatted: getTodayDateKey(), timestamp: Date.now() };
  }
  const formatted = new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(parsed));
  return { formatted, timestamp: parsed };
}

function buildTakeaway(category: string, title: string): string {
  const catLower = category.toLowerCase();
  if (catLower.includes('seo') || catLower.includes('geo') || catLower.includes('ia')) {
    return 'Observa cómo cambia la visibilidad orgánica y la medición de audiencias con nuevas herramientas digitales.';
  }
  if (catLower.includes('social') || catLower.includes('redes') || catLower.includes('video')) {
    return 'Analiza qué formato y tono narrativo generan mayor atención auténtica sin saturar al usuario.';
  }
  if (catLower.includes('ecommerce') || catLower.includes('comercio') || catLower.includes('consumo')) {
    return 'Evalúa qué fricciones de compra o hábitos de consumo están transformando la relación marca-cliente.';
  }
  if (title.toLowerCase().includes('marca') || catLower.includes('brand')) {
    return 'Identifica cómo la coherencia del propósito de marca construye confianza a mediano y largo plazo.';
  }
  return 'Conecta esta tendencia con la investigación de audiencias antes de definir una táctica comercial.';
}

async function fetchRssFeed(
  feedUrl: string,
  defaultSource: string,
  isGoogleNews = false
): Promise<MarketingNewsItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(feedUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'PrismaCientifico/1.0 (+https://localhost)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
    });
    if (!res.ok) return [];
    const xml = await res.text();

    const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
    const items: MarketingNewsItem[] = [];
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(xml)) !== null && items.length < 8) {
      const block = match[1];
      let rawTitle = stripHtmlTags(extractTag(block, 'title'));
      const rawLink = stripHtmlTags(extractTag(block, 'link'));
      const rawPubDate = stripHtmlTags(extractTag(block, 'pubDate'));
      const rawDesc = stripHtmlTags(extractTag(block, 'description'));
      const categories = extractAllTags(block, 'category').filter(
        (c) => c && !c.toLowerCase().includes('content partner')
      );

      let sourceName = defaultSource;
      if (isGoogleNews) {
        const sourceTag = stripHtmlTags(extractTag(block, 'source'));
        if (sourceTag) {
          sourceName = sourceTag;
        }
        const dashSplit = rawTitle.lastIndexOf(' - ');
        if (dashSplit > 10) {
          rawTitle = rawTitle.slice(0, dashSplit).trim();
        }
      }

      if (!rawTitle || !rawLink) continue;

      const { formatted, timestamp } = formatDateEs(rawPubDate);
      const category = categories[0] || 'Mercadeo y Estrategia';

      let summary = rawDesc
        .replace(/The post .* appeared first on .*\./i, '')
        .replace(/La entrada .* se publicó primero en .*\./i, '')
        .trim();

      if (summary.length > 240) {
        summary = `${summary.slice(0, 237).trimEnd()}…`;
      }
      if (!summary || summary.length < 25 || isGoogleNews) {
        summary = `Cobertura reciente de ${sourceName} sobre tendencias actuales en ${category.toLowerCase()}: ${rawTitle}.`;
      }

      items.push({
        title: rawTitle,
        source: sourceName,
        date: formatted,
        pubTimestamp: timestamp,
        category,
        summary,
        keyTakeaway: buildTakeaway(category, rawTitle),
        url: rawLink,
      });
    }

    return items;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchLiveMarketingNews(): Promise<NewsCacheEntry> {
  const [m4eItems, mdItems, gnewsItems] = await Promise.all([
    fetchRssFeed('https://marketing4ecommerce.net/feed/', 'Marketing4eCommerce'),
    fetchRssFeed('https://www.marketingdirecto.com/feed', 'Marketing Directo'),
    fetchRssFeed(
      'https://news.google.com/rss/search?q=mercadeo+OR+%22marketing+digital%22+when:3d&hl=es-419&gl=US&ceid=US:es-419',
      'Google Noticias',
      true
    ),
  ]);

  // Combine and deduplicate by normalized title
  const seen = new Set<string>();
  const combined: MarketingNewsItem[] = [];

  for (const item of [...m4eItems, ...mdItems, ...gnewsItems]) {
    const key = item.title.toLowerCase().slice(0, 48);
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(item);
    }
  }

  combined.sort((a, b) => b.pubTimestamp - a.pubTimestamp);

  if (combined.length === 0) {
    throw new Error('No fue posible obtener noticias en vivo de las fuentes RSS de mercadeo.');
  }

  // Pick 3 diverse recent items (preferring variety across sources when available)
  const picked: MarketingNewsItem[] = [];
  const sourceCounts = new Map<string, number>();

  for (const item of combined) {
    if (picked.length >= 3) break;
    const count = sourceCounts.get(item.source) || 0;
    if (count < 2) {
      picked.push(item);
      sourceCounts.set(item.source, count + 1);
    }
  }

  for (const item of combined) {
    if (picked.length >= 3) break;
    if (!picked.includes(item)) {
      picked.push(item);
    }
  }

  const groundingSources = [
    { title: 'Marketing4eCommerce', uri: 'https://marketing4ecommerce.net/' },
    { title: 'Marketing Directo', uri: 'https://www.marketingdirecto.com/' },
    {
      title: 'Google Noticias — Mercadeo',
      uri: 'https://news.google.com/search?q=mercadeo+OR+%22marketing+digital%22&hl=es-419',
    },
  ];

  return {
    dateKey: getTodayDateKey(),
    fetchedAt: new Date().toISOString(),
    items: picked.slice(0, 3),
    groundingSources,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/marketing-news', async (req, res) => {
    const forceRefresh = req.query.refresh === 'true';
    const todayKey = getTodayDateKey();

    // Cache for up to 30 minutes unless user clicks "Actualizar noticias"
    const isCacheFresh =
      dailyNewsCache &&
      dailyNewsCache.dateKey === todayKey &&
      Date.now() - Date.parse(dailyNewsCache.fetchedAt) < 30 * 60 * 1000;

    if (!forceRefresh && isCacheFresh) {
      res.json(dailyNewsCache);
      return;
    }

    try {
      const freshData = await fetchLiveMarketingNews();
      dailyNewsCache = freshData;
      res.json(freshData);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Error desconocido al consultar noticias.';
      res.status(502).json({
        error: `No se pudieron actualizar las noticias de mercadeo: ${message}`,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
