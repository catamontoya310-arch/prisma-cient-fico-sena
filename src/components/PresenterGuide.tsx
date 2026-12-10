import React, { useState } from 'react';
import { ArrowRight, Check, MessageSquare, Mic } from 'lucide-react';
import { PRESENTER_CARDS, PresenterCard } from '../data/prototypeData';
import { AppSection } from './OverviewHome';

interface PresenterGuideProps {
  onLaunchModule: (tab: AppSection, missionIndex?: number) => void;
}

export const PresenterGuide: React.FC<PresenterGuideProps> = ({ onLaunchModule }) => {
  const [coveredIds, setCoveredIds] = useState<Record<string, boolean>>({});

  const toggleCovered = (id: string) => {
    setCoveredIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(coveredIds).filter(Boolean).length;

  return (
    <section className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Presenter Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-mono text-blue-700 tabular-nums">
            Guía de Exposición · Sesión recomendada: 18 min · {completedCount}/{PRESENTER_CARDS.length} bloques cubiertos
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Tarjetas de Charla para Presentar en Vivo
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Usa esta secuencia si estás exponiendo ante estudiantes, colegas o público general. Cada tarjeta incluye una idea fuerza, un guion breve, una pregunta detonadora y un salto directo a la dinámica interactiva.
          </p>
        </div>
      </div>

      {/* Cards Timeline */}
      <div className="space-y-5">
        {PRESENTER_CARDS.map((card: PresenterCard) => {
          const isCovered = Boolean(coveredIds[card.id]);
          return (
            <article
              key={card.id}
              className={`bg-white border rounded-xl p-6 sm:p-7 transition-colors ${
                isCovered ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                  <span className="font-semibold text-blue-700">{card.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>Duración sugerida: {card.duration}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCovered(card.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    isCovered
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {isCovered ? 'Bloque presentado' : 'Marcar como presentado'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5">
                <div className="lg:col-span-7 space-y-3">
                  <h2 className="font-display text-xl font-bold text-slate-900">{card.title}</h2>
                  <p className="text-sm font-medium text-slate-900">{card.coreIdea}</p>
                  <div className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed pt-1">
                    <Mic className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    <p>{card.speakerScript}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-700" />
                      <span>Pregunta para abrir diálogo</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 italic leading-relaxed">
                      {card.audiencePrompt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onLaunchModule(card.targetTab, card.missionIndex)}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
