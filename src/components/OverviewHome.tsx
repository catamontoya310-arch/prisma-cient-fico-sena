import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, FlaskConical, Gamepad2, Presentation } from 'lucide-react';
import { JackFosterDeck } from './JackFosterDeck';

export type AppSection = 'inicio' | 'juego' | 'cuadernillo' | 'laboratorio' | 'presentacion' | 'mercadeo';

interface OverviewHomeProps {
  onNavigate: (section: AppSection) => void;
  workbookProgress: { completed: number; total: number };
  bestScore: number;
}

interface PillarCardData {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  actionLabel: string;
  targetSection: AppSection;
  fallbackColor: string;
}

const PILLARS: PillarCardData[] = [
  {
    id: 'ciencia',
    index: '01',
    title: 'Ciencia',
    subtitle: 'Comprender por qué ocurre el mundo',
    description:
      'Observa fenómenos naturales, formula preguntas fundamentales y descubre las leyes físicas, químicas y biológicas que sostienen la realidad.',
    imageSrc: '/src/assets/images/card_science_physics_1796817315856.jpg',
    imageAlt: 'Ilustración científica de un prisma óptico refractando la luz junto a una red molecular cristalina',
    actionLabel: 'Explorar en el Laboratorio',
    targetSection: 'laboratorio',
    fallbackColor: 'bg-blue-50 text-blue-700',
  },
  {
    id: 'investigacion',
    index: '02',
    title: 'Investigación',
    subtitle: 'Poner a prueba ideas con método y evidencia',
    description:
      'Diseña experimentos reproducibles, detecta sesgos en los datos y distingue entre una simple corazonada y un hallazgo verificado.',
    imageSrc: '/src/assets/images/card_research_method_1796817316612.jpg',
    imageAlt: 'Cuaderno de campo abierto con cuadrícula de datos, lupa de latón, hoja botánica y regla métrica',
    actionLabel: 'Abrir Cuadernillo de Campo',
    targetSection: 'cuadernillo',
    fallbackColor: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'tecnologia',
    index: '03',
    title: 'Tecnología',
    subtitle: 'Transformar el conocimiento en soluciones',
    description:
      'Conecta principios científicos y evidencia experimental para crear herramientas limpias, accesibles y responsables frente a retos reales.',
    imageSrc: '/src/assets/images/card_tech_innovation_1796817316467.jpg',
    imageAlt: 'Diagrama técnico isométrico de un panel solar conectado a un microchip de silicio y sonda robótica',
    actionLabel: 'Jugar Desafío Científico',
    targetSection: 'juego',
    fallbackColor: 'bg-amber-50 text-amber-700',
  },
];

function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
  fallbackClass,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${
          fallbackClass || 'bg-slate-100 text-slate-700'
        } ${className || ''}`}
      >
        <FlaskConical className="w-8 h-8 mb-2 opacity-70" />
        <span className="font-display text-base font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export const OverviewHome: React.FC<OverviewHomeProps> = ({
  onNavigate,
  workbookProgress,
  bestScore,
}) => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl p-7 sm:p-9">
          <div className="space-y-5">
            <p className="text-sm font-medium text-blue-700 tracking-tight">
              Prototipo educativo · Ciencia, Investigación y Tecnología
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] text-balance">
              Aprende y presenta la ciencia jugando, midiendo y creando
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Una experiencia interactiva diseñada para explicar cómo nacen los descubrimientos: desde la pregunta científica y la validación experimental hasta las tecnologías que transforman la sociedad.
            </p>
          </div>

          <div className="pt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('juego')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Gamepad2 className="w-4 h-4" />
                Iniciar juego dinámico
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cuadernillo')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <BookOpen className="w-4 h-4" />
                Abrir cuadernillo
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-slate-200 text-xs text-slate-600 tabular-nums">
              <span>6 misiones estratégicas en el juego</span>
              <span aria-hidden="true">·</span>
              <span>
                Cuadernillo: {workbookProgress.completed}/{workbookProgress.total} actividades
              </span>
              <span aria-hidden="true">·</span>
              <span>Mejor puntaje: {bestScore} pts</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-white">
            <ResilientImage
              src="/src/assets/images/hero_science_lab_1796817315367.jpg"
              alt="Mesa de laboratorio con matraces de vidrio, lente óptica de latón, cuaderno de campo abierto con diagramas y calibrador"
              className="w-full h-full object-cover"
              fallbackTitle="Laboratorio Prisma Científico"
            />
          </div>
        </div>
      </section>

      {/* Quick Module Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-y border-white/20 py-8">
        <button
          type="button"
          onClick={() => onNavigate('juego')}
          className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          <div className="flex items-center justify-between mb-3">
            <Gamepad2 className="w-5 h-5 text-blue-700" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <h2 className="font-display text-lg font-semibold text-slate-900">Juego Dinámico</h2>
          <p className="text-sm text-slate-600 mt-1">
            Combina cartas de ciencia, investigación y tecnología para resolver retos reales.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('cuadernillo')}
          className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-emerald-700"
        >
          <div className="flex items-center justify-between mb-3">
            <BookOpen className="w-5 h-5 text-emerald-700" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <h2 className="font-display text-lg font-semibold text-slate-900">Cuadernillo</h2>
          <p className="text-sm text-slate-600 mt-1">
            4 capítulos interactivos para redactar hipótesis, detectar sesgos e imprimir guías.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('laboratorio')}
          className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-amber-400 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-amber-700"
        >
          <div className="flex items-center justify-between mb-3">
            <Compass className="w-5 h-5 text-amber-700" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <h2 className="font-display text-lg font-semibold text-slate-900">Laboratorio Visual</h2>
          <p className="text-sm text-slate-600 mt-1">
            Simuladores manipulables de energía solar y ecosistema de innovación.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('presentacion')}
          className="text-left p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-400 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-slate-900"
        >
          <div className="flex items-center justify-between mb-3">
            <Presentation className="w-5 h-5 text-slate-800" />
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <h2 className="font-display text-lg font-semibold text-slate-900">Guía de Exposición</h2>
          <p className="text-sm text-slate-600 mt-1">
            Tarjetas de oratoria y dinámicas listas para presentar estos temas frente a un grupo.
          </p>
        </button>
      </section>

      {/* Three Pillars Editorial Showcase */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white text-balance">
            Tres pilares que funcionan en ciclo continuo
          </h2>
          <p className="text-base text-slate-200">
            Cada módulo del prototipo aborda una dimensión distinta del conocimiento para que quien escucha pueda experimentar en lugar de memorizar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col bg-white/95 backdrop-blur-xs border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                <ResilientImage
                  src={pillar.imageSrc}
                  alt={pillar.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={pillar.title}
                  fallbackClass={pillar.fallbackColor}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {pillar.index}. {pillar.subtitle}
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">{pillar.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(pillar.targetSection)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors cursor-pointer"
                  >
                    <span>{pillar.actionLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Jack Foster: Cómo Generar Ideas (Fichas con Datos) */}
      <section className="space-y-6 pt-4 border-t border-white/20">
        <JackFosterDeck compact />
      </section>
    </div>
  );
};
