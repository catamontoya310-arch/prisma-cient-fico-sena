import React, { useState } from 'react';
import { BookMarked, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import {
  FosterCategory,
  JACK_FOSTER_BOOK_INFO,
  JACK_FOSTER_FICHAS,
} from '../data/prototypeData';

interface JackFosterDeckProps {
  compact?: boolean;
}

export const JackFosterDeck: React.FC<JackFosterDeckProps> = ({ compact = false }) => {
  const [filter, setFilter] = useState<'Todas' | FosterCategory>('Todas');
  const [expandedChallenge, setExpandedChallenge] = useState<Record<string, boolean>>({});
  const [reviewedIds, setReviewedIds] = useState<Record<string, boolean>>({});

  const visibleFichas =
    filter === 'Todas'
      ? JACK_FOSTER_FICHAS
      : JACK_FOSTER_FICHAS.filter((f) => f.category === filter);

  const reviewedCount = Object.values(reviewedIds).filter(Boolean).length;

  const toggleChallenge = (id: string) => {
    setExpandedChallenge((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Book Reference Header */}
      <div className="bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-700">
              <span>Fichas de lectura · {JACK_FOSTER_BOOK_INFO.author}</span>
              <span aria-hidden="true">·</span>
              <span>{JACK_FOSTER_BOOK_INFO.year}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {reviewedCount}/{JACK_FOSTER_FICHAS.length} fichas revisadas
              </span>
            </div>
            <h2
              className={`font-display font-bold text-slate-900 ${
                compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              Libro: «{JACK_FOSTER_BOOK_INFO.title}» — Fichas con Datos
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {JACK_FOSTER_BOOK_INFO.corePremise}
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
            {(['Todas', 'Mentalidad', 'Método (5 pasos)'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Data Fichas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleFichas.map((ficha) => {
          const isReviewed = Boolean(reviewedIds[ficha.id]);
          const isChallengeOpen = Boolean(expandedChallenge[ficha.id]);

          return (
            <article
              key={ficha.id}
              className={`bg-white/95 backdrop-blur-xs border rounded-xl p-5 flex flex-col justify-between space-y-4 transition-colors ${
                isReviewed ? 'border-emerald-300' : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                {/* Unboxed metadata line */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-500 font-mono">
                    <span className="font-semibold text-blue-700">{ficha.fichaNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ficha.phaseLabel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReviewed(ficha.id)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${
                      isReviewed ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isReviewed ? 'Revisada' : 'Marcar leída'}</span>
                  </button>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900">
                  {ficha.title}
                </h3>

                {/* Key Datum row */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs font-medium text-slate-800 flex items-start gap-2">
                  <BookMarked className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{ficha.keyDatum}</span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{ficha.summary}</p>

                <div className="text-xs text-slate-700 italic border-t border-slate-100 pt-2.5">
                  «{ficha.authorPrinciple}»
                </div>
              </div>

              {/* Interactive Micro-Challenge Toggle */}
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <button
                  type="button"
                  onClick={() => toggleChallenge(ficha.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  {isChallengeOpen ? (
                    <Sparkles className="w-3.5 h-3.5" />
                  ) : (
                    <Lightbulb className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isChallengeOpen ? 'Ocultar ejercicio práctico' : 'Ver ejercicio práctico (2 min)'}
                  </span>
                </button>

                {isChallengeOpen && (
                  <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-xs text-slate-800 leading-relaxed">
                    <strong>Reto de aplicación:</strong> {ficha.practicalChallenge}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
