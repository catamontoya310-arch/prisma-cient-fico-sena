import React, { useEffect, useState } from 'react';
import { ExternalLink, Newspaper, RefreshCw, AlertCircle } from 'lucide-react';

interface MarketingNewsItem {
  title: string;
  source: string;
  date: string;
  category: string;
  summary: string;
  keyTakeaway: string;
  url: string;
}

interface MarketingNewsResponse {
  dateKey: string;
  fetchedAt: string;
  items: MarketingNewsItem[];
  groundingSources?: { title: string; uri: string }[];
}

export const MarketingNewsTab: React.FC = () => {
  const [data, setData] = useState<MarketingNewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNews = async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await fetch(
        forceRefresh ? '/api/marketing-news?refresh=true' : '/api/marketing-news'
      );
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload?.error || 'No se pudieron obtener las noticias.');
      }
      setData(payload);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Error de conexión al consultar noticias diarias de mercadeo.';
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadNews(false);
  }, []);

  const formattedDate = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const fetchedTimeLabel = data?.fetchedAt
    ? new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(data.fetchedAt))
    : null;

  return (
    <section className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header Bar */}
      <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-mono text-blue-700 capitalize">
            Actualización diaria · {formattedDate}
            {fetchedTimeLabel ? ` · Consultado ${fetchedTimeLabel}` : ''}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Tres Noticias Actualizadas de Mercadeo
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Resumen diario con las novedades más relevantes sobre estrategia comercial, comportamiento del consumidor, marcas y marketing digital para conectar teoría y actualidad.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadNews(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Actualizando...' : 'Actualizar noticias'}</span>
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="bg-white/95 border border-slate-200 rounded-xl p-6 space-y-4 animate-pulse"
            >
              <div className="h-3 w-28 bg-slate-200 rounded" />
              <div className="h-6 w-full bg-slate-200 rounded" />
              <div className="h-6 w-3/4 bg-slate-200 rounded" />
              <div className="space-y-2 pt-2">
                <div className="h-3 w-full bg-slate-100 rounded" />
                <div className="h-3 w-full bg-slate-100 rounded" />
                <div className="h-3 w-2/3 bg-slate-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="bg-white/95 border border-red-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-900">
                No fue posible cargar las noticias del día
              </div>
              <p className="text-xs text-slate-600">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => loadNews(true)}
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* 3 Daily News Cards */}
      {!loading && !error && data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {data.items.slice(0, 3).map((item, idx) => (
              <article
                key={`${item.title}-${idx}`}
                className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.source}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  {item.keyTakeaway && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Clave de mercadeo: </span>
                      {item.keyTakeaway}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Newspaper className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900"
                      >
                        <span>Ver fuente</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Grounding Sources Footer */}
          {data.groundingSources && data.groundingSources.length > 0 && (
            <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                Fuentes consultadas hoy ({data.dateKey})
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                {data.groundingSources.map((src, i) => (
                  <a
                    key={`${src.uri}-${i}`}
                    href={src.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline truncate max-w-xs"
                  >
                    {src.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
};
