import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  HYPOTHESIS_TEMPLATES,
  WORKBOOK_BIAS_CASES,
  WORKBOOK_BRIDGE_ITEMS,
  WORKBOOK_CHAPTER_1_QUIZ,
} from '../data/prototypeData';
import { JackFosterDeck } from './JackFosterDeck';

export interface WorkbookState {
  quizAnswers: Record<string, number>;
  biasAnswers: Record<string, number>;
  bridgeAnswers: Record<string, number>;
  selectedTemplateId: string;
  customHypothesis: string;
  hypothesisTested: boolean;
  notesPregunta: string;
  notesMetodo: string;
  notesImpacto: string;
}

export const INITIAL_WORKBOOK_STATE: WorkbookState = {
  quizAnswers: {},
  biasAnswers: {},
  bridgeAnswers: {},
  selectedTemplateId: HYPOTHESIS_TEMPLATES[0].id,
  customHypothesis: HYPOTHESIS_TEMPLATES[0].sampleHypothesis,
  hypothesisTested: false,
  notesPregunta: '',
  notesMetodo: '',
  notesImpacto: '',
};

interface FieldWorkbookProps {
  state: WorkbookState;
  onChange: (next: WorkbookState) => void;
  onReset: () => void;
}

const CHAPTERS = [
  { id: 0, code: 'Cap. 01', title: 'El Método Científico' },
  { id: 1, code: 'Cap. 02', title: 'Investigación y Evidencia' },
  { id: 2, code: 'Cap. 03', title: 'Puente Ciencia → Tecnología' },
  { id: 3, code: 'Cap. 04', title: 'Bitácora de Ideas' },
  { id: 4, code: 'Cap. 05', title: 'Fichas: Jack Foster' },
];

export function computeWorkbookProgress(state: WorkbookState): {
  completed: number;
  total: number;
} {
  let completed = 0;
  WORKBOOK_CHAPTER_1_QUIZ.forEach((q) => {
    if (state.quizAnswers[q.id] === q.correctIndex) completed += 1;
  });
  if (state.hypothesisTested) completed += 1;
  WORKBOOK_BIAS_CASES.forEach((b) => {
    if (state.biasAnswers[b.id] === b.correctIndex) completed += 1;
  });
  WORKBOOK_BRIDGE_ITEMS.forEach((br) => {
    if (state.bridgeAnswers[br.id] === br.correctTechIndex) completed += 1;
  });
  if (state.notesPregunta.trim().length > 5 && state.notesImpacto.trim().length > 5) {
    completed += 1;
  }
  const total =
    WORKBOOK_CHAPTER_1_QUIZ.length +
    1 +
    WORKBOOK_BIAS_CASES.length +
    WORKBOOK_BRIDGE_ITEMS.length +
    1;
  return { completed, total };
}

export const FieldWorkbook: React.FC<FieldWorkbookProps> = ({
  state,
  onChange,
  onReset,
}) => {
  const [activeChapter, setActiveChapter] = useState(0);
  const progress = computeWorkbookProgress(state);

  const selectedTemplate =
    HYPOTHESIS_TEMPLATES.find((t) => t.id === state.selectedTemplateId) ||
    HYPOTHESIS_TEMPLATES[0];

  const handleSelectTemplate = (templateId: string) => {
    const tpl = HYPOTHESIS_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    onChange({
      ...state,
      selectedTemplateId: templateId,
      customHypothesis: tpl.sampleHypothesis,
      hypothesisTested: false,
    });
  };

  // Evaluate hypothesis quality dynamically
  const hypLower = state.customHypothesis.toLowerCase();
  const hasCondition = hypLower.includes('si ') || hypLower.includes('cuando ') || hypLower.includes('al ');
  const hasPrediction = hypLower.includes('entonces') || hypLower.includes('aument') || hypLower.includes('reduc') || hypLower.includes('mayor') || hypLower.includes('menor') || hypLower.includes('%');
  const hasLength = state.customHypothesis.trim().length >= 30;

  return (
    <section className="space-y-6 pb-10 print-container">
      {/* Top Workbook Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-emerald-700 tabular-nums">
            Cuadernillo de Campo · Progreso: {progress.completed} de {progress.total} actividades
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Cuadernillo Interactivo de Ciencia e Investigación
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            Imprimir cuadernillo
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar respuestas
          </button>
        </div>
      </div>

      {/* Workbook Two-Column Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter Index Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-2 no-print">
          <div className="px-2 py-1 text-xs font-semibold text-slate-500">
            Índice de capítulos
          </div>
          <nav className="space-y-1">
            {CHAPTERS.map((chap) => {
              const isActive = activeChapter === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveChapter(chap.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-lg transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[11px] font-mono ${
                        isActive ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {chap.code}
                    </div>
                    <div className="text-sm font-semibold">{chap.title}</div>
                  </div>
                  <BookOpen className="w-4 h-4 opacity-60 shrink-0" />
                </button>
              );
            })}
          </nav>

          {/* Progress Bar inside Index */}
          <div className="pt-4 mt-4 border-t border-slate-200 px-2 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
              <span>Avance completado</span>
              <span className="font-semibold text-slate-900">
                {Math.round((progress.completed / progress.total) * 100)}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{
                  width: `${Math.round((progress.completed / progress.total) * 100)}%`,
                }}
              />
            </div>
          </div>
        </aside>

        {/* Active Chapter Page */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
          {/* CHAPTER 1: EL MÉTODO CIENTÍFICO */}
          {activeChapter === 0 && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-mono text-blue-700">Capítulo 01 · Fundamentos</div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  ¿Cómo piensa la ciencia?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  La ciencia comienza con una observación curiosa y la convierte en una pregunta comprobable. No busca tener la razón a toda costa: busca diseñar pruebas capaces de demostrar si una idea funciona o debe corregirse.
                </p>
              </div>

              {/* Interactive Hypothesis Builder */}
              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Actividad 1.1 · Constructor de hipótesis
                </h3>
                <p className="text-sm text-slate-600">
                  Elige un fenómeno cotidiano, revisa sus variables y redacta o ajusta una hipótesis comprobable usando la estructura <strong>«Si [cambio X], entonces [ocurre Y]»</strong>.
                </p>

                <div className="flex flex-wrap gap-2">
                  {HYPOTHESIS_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleSelectTemplate(tpl.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        state.selectedTemplateId === tpl.id
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {tpl.phenomenon}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <div>
                    <div className="font-semibold text-blue-700">Variable independiente (lo que cambias)</div>
                    <div className="text-slate-700 mt-1">{selectedTemplate.independentVar}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-emerald-700">Variable dependiente (lo que mides)</div>
                    <div className="text-slate-700 mt-1">{selectedTemplate.dependentVar}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800">Variables controladas</div>
                    <div className="text-slate-700 mt-1">{selectedTemplate.controlNote}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="hypothesis-input" className="block text-xs font-semibold text-slate-800">
                    Tu redacción de hipótesis
                  </label>
                  <textarea
                    id="hypothesis-input"
                    rows={3}
                    value={state.customHypothesis}
                    onChange={(e) =>
                      onChange({
                        ...state,
                        customHypothesis: e.target.value,
                        hypothesisTested: false,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    placeholder="Escribe: Si modifico..., entonces observaré..."
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onChange({ ...state, hypothesisTested: true })}
                    className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Evaluar estructura científica
                  </button>
                  {state.hypothesisTested && (
                    <div className="text-xs text-slate-700 flex flex-wrap items-center gap-3">
                      <span className={hasCondition ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                        {hasCondition ? '✓ Incluye condición causal' : '△ Sugerencia: inicia con "Si..."'}
                      </span>
                      <span className={hasPrediction ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                        {hasPrediction ? '✓ Predicción medible' : '△ Sugerencia: indica qué cambiará'}
                      </span>
                      <span className={hasLength ? 'text-emerald-700 font-semibold' : 'text-amber-700'}>
                        {hasLength ? '✓ Detalle suficiente' : '△ Amplía un poco más'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Self-check Questions */}
              <div className="pt-6 border-t border-slate-200 space-y-5">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Actividad 1.2 · Comprueba tus conceptos
                </h3>

                {WORKBOOK_CHAPTER_1_QUIZ.map((q, qIdx) => {
                  const chosen = state.quizAnswers[q.id];
                  const isAnswered = typeof chosen === 'number';
                  const isCorrect = chosen === q.correctIndex;

                  return (
                    <div key={q.id} className="space-y-3 pb-4 border-b border-slate-100 last:border-b-0">
                      <div className="text-sm font-semibold text-slate-900">
                        {qIdx + 1}. {q.question}
                      </div>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const selectedThis = chosen === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...state,
                                  quizAnswers: { ...state.quizAnswers, [q.id]: optIdx },
                                })
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                                selectedThis
                                  ? optIdx === q.correctIndex
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium'
                                    : 'bg-red-50 border-red-300 text-red-900'
                                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && (
                        <div
                          className={`text-xs leading-relaxed p-3 rounded-lg ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-900'
                              : 'bg-amber-50 text-amber-900'
                          }`}
                        >
                          {isCorrect ? q.feedback : 'Intenta revisar qué distingue a una afirmación comprobable de una opinión.'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHAPTER 2: INVESTIGACIÓN Y EVIDENCIA */}
          {activeChapter === 1 && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-mono text-emerald-700">Capítulo 02 · Rigor Experimental</div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  El arte de investigar sin engañarse
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Investigar no es recolectar datos al azar para confirmar lo que ya creemos. Requiere grupos de control, muestras representativas y revisión por pares que detecten fallas ocultas.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Actividad 2.1 · Detector de sesgos y errores de método
                </h3>

                {WORKBOOK_BIAS_CASES.map((item) => {
                  const chosen = state.biasAnswers[item.id];
                  const isAnswered = typeof chosen === 'number';
                  const isCorrect = chosen === item.correctIndex;

                  return (
                    <div key={item.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                      <div className="space-y-1.5">
                        <h4 className="font-display text-base font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="text-sm text-slate-700 leading-relaxed">{item.scenario}</p>
                      </div>

                      <div className="text-xs font-semibold text-slate-900">{item.question}</div>

                      <div className="space-y-2">
                        {item.options.map((opt, idx) => {
                          const selectedThis = chosen === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...state,
                                  biasAnswers: { ...state.biasAnswers, [item.id]: idx },
                                })
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                                selectedThis
                                  ? idx === item.correctIndex
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium'
                                    : 'bg-red-50 border-red-300 text-red-900'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div
                          className={`text-xs p-3.5 rounded-lg leading-relaxed ${
                            isCorrect
                              ? 'bg-emerald-100/70 text-emerald-950'
                              : 'bg-amber-100/70 text-amber-950'
                          }`}
                        >
                          <strong>Análisis metodológico:</strong> {item.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHAPTER 3: PUENTE CIENCIA -> TECNOLOGÍA */}
          {activeChapter === 2 && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-mono text-amber-700">Capítulo 03 · De la Teoría al Prototipo</div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Puente entre Ciencia Básica y Tecnología
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Muchas herramientas cotidianas surgieron de investigaciones que al inicio parecían puramente teóricas. Conecta cada descubrimiento científico con la tecnología que hizo posible.
                </p>
              </div>

              <div className="space-y-5">
                {WORKBOOK_BRIDGE_ITEMS.map((item, idx) => {
                  const chosen = state.bridgeAnswers[item.id];
                  const isAnswered = typeof chosen === 'number';
                  const isCorrect = chosen === item.correctTechIndex;

                  return (
                    <div key={item.id} className="p-5 rounded-xl border border-slate-200 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-mono">Descubrimiento 0{idx + 1}</span>
                        <span>{item.yearAndAuthor}</span>
                      </div>
                      <div className="font-display text-base font-bold text-slate-900">
                        {item.scienceDiscovery}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                        {item.techOptions.map((opt, optIdx) => {
                          const selectedThis = chosen === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...state,
                                  bridgeAnswers: { ...state.bridgeAnswers, [item.id]: optIdx },
                                })
                              }
                              className={`text-left p-3 rounded-lg border text-xs leading-snug transition-colors cursor-pointer ${
                                selectedThis
                                  ? optIdx === item.correctTechIndex
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                                    : 'bg-red-50 border-red-300 text-red-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
                          {isCorrect ? (
                            <span className="text-emerald-700 font-semibold">✓ Conexión correcta: </span>
                          ) : (
                            <span className="text-amber-700 font-semibold">Revisa la relación física: </span>
                          )}
                          {item.bridgeExplanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHAPTER 4: BITÁCORA CREATIVA */}
          {activeChapter === 3 && (
            <div className="space-y-8">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-mono text-slate-600">Capítulo 04 · Creación Propia</div>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Bitácora de Ideas y Prototipado
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Diseña tu propio mini-proyecto integrando los tres pilares. Tus anotaciones se guardan automáticamente en este navegador y puedes imprimir todo el cuadernillo.
                </p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="note-pregunta" className="block text-sm font-semibold text-slate-900">
                    1. Pregunta científica (¿Qué fenómeno o problema local te intriga?)
                  </label>
                  <textarea
                    id="note-pregunta"
                    rows={3}
                    value={state.notesPregunta}
                    onChange={(e) => onChange({ ...state, notesPregunta: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    placeholder="Ejemplo: ¿Por qué se acumula tanto calor en los patios escolares durante la tarde y qué materiales naturales lo disipan mejor?"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="note-metodo" className="block text-sm font-semibold text-slate-900">
                    2. Plan de investigación (¿Cómo medirías evidencia sin sesgos?)
                  </label>
                  <textarea
                    id="note-metodo"
                    rows={3}
                    value={state.notesMetodo}
                    onChange={(e) => onChange({ ...state, notesMetodo: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    placeholder="Ejemplo: Medir la temperatura superficial cada hora durante 5 días comparando sombra vegetal frente a techos de cemento..."
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="note-impacto" className="block text-sm font-semibold text-slate-900">
                    3. Solución tecnológica e impacto (¿Qué prototipo construirías con los datos?)
                  </label>
                  <textarea
                    id="note-impacto"
                    rows={3}
                    value={state.notesImpacto}
                    onChange={(e) => onChange({ ...state, notesImpacto: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    placeholder="Ejemplo: Diseñar pérgolas modulares con sensores de humedad que activen riego por goteo solo cuando baja de cierto umbral..."
                  />
                </div>

                {state.notesPregunta.trim().length > 5 && state.notesImpacto.trim().length > 5 && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Bitácora registrada correctamente. Lista para presentar o imprimir.</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* CHAPTER 5: FICHAS JACK FOSTER */}
          {activeChapter === 4 && <JackFosterDeck />}

          {/* Chapter Pagination Footer */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4 no-print">
            <button
              type="button"
              disabled={activeChapter === 0}
              onClick={() => setActiveChapter((prev) => Math.max(0, prev - 1))}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                activeChapter === 0
                  ? 'border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'border-slate-300 text-slate-800 hover:bg-slate-100 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Capítulo anterior
            </button>

            <span className="text-xs font-mono text-slate-500 tabular-nums">
              {activeChapter + 1} / {CHAPTERS.length}
            </span>

            <button
              type="button"
              disabled={activeChapter === CHAPTERS.length - 1}
              onClick={() =>
                setActiveChapter((prev) => Math.min(CHAPTERS.length - 1, prev + 1))
              }
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeChapter === CHAPTERS.length - 1
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
              }`}
            >
              Siguiente capítulo
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
