import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  DISCOVERY_CARDS,
  DISCIPLINE_META,
  DiscoveryCard,
  Discipline,
  GAME_MISSIONS,
  GameMission,
} from '../data/prototypeData';
import { soundEngine } from '../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY' | 'GAME_OVER';
type GameMode = 'taller' | 'contrarreloj';

interface RoundRecord {
  mission: GameMission;
  selectedIds: Record<Discipline, string | null>;
  matchesCount: number;
  pointsEarned: number;
  outcome: 'optima' | 'viable' | 'incompleta';
}

interface DynamicGameProps {
  initialMissionIndex?: number;
  onScoreUpdate: (bestScore: number) => void;
  bestScore: number;
}

const ROUND_TIME_SECONDS = 45;

export const DynamicGame: React.FC<DynamicGameProps> = ({
  initialMissionIndex,
  onScoreUpdate,
  bestScore,
}) => {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [gameMode, setGameMode] = useState<GameMode>('taller');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [missionIdx, setMissionIdx] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME_SECONDS);
  const [showHint, setShowHint] = useState(false);

  const [selected, setSelected] = useState<Record<Discipline, string | null>>({
    ciencia: null,
    investigacion: null,
    tecnologia: null,
  });

  const [history, setHistory] = useState<RoundRecord[]>([]);
  const [activeDisciplineTab, setActiveDisciplineTab] = useState<Discipline>('ciencia');

  // Jump directly into a mission if launched from Presenter Guide
  useEffect(() => {
    if (typeof initialMissionIndex === 'number' && initialMissionIndex >= 0 && initialMissionIndex < GAME_MISSIONS.length) {
      setMissionIdx(initialMissionIndex);
      setGameState('PLAYING');
      setSelected({ ciencia: null, investigacion: null, tecnologia: null });
      setShowHint(false);
      setTimeLeft(ROUND_TIME_SECONDS);
    }
  }, [initialMissionIndex]);

  // Countdown timer in contrarreloj mode
  useEffect(() => {
    if (gameState !== 'PLAYING' || gameMode !== 'contrarreloj') return;
    if (timeLeft <= 0) {
      evaluateRound(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState, gameMode, timeLeft]);

  const currentMission = GAME_MISSIONS[missionIdx];

  const cardsByDiscipline = useMemo(() => {
    return {
      ciencia: DISCOVERY_CARDS.filter((c) => c.discipline === 'ciencia'),
      investigacion: DISCOVERY_CARDS.filter((c) => c.discipline === 'investigacion'),
      tecnologia: DISCOVERY_CARDS.filter((c) => c.discipline === 'tecnologia'),
    };
  }, []);

  const cardMap = useMemo(() => {
    const map = new Map<string, DiscoveryCard>();
    DISCOVERY_CARDS.forEach((c) => map.set(c.id, c));
    return map;
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.enabled = next;
  };

  const startGame = (mode: GameMode) => {
    setGameMode(mode);
    setMissionIdx(0);
    setTotalScore(0);
    setStreak(0);
    setHistory([]);
    setSelected({ ciencia: null, investigacion: null, tecnologia: null });
    setActiveDisciplineTab('ciencia');
    setShowHint(false);
    setTimeLeft(ROUND_TIME_SECONDS);
    setGameState('PLAYING');
    soundEngine.playSelect();
  };

  const handleSelectCard = (card: DiscoveryCard) => {
    if (gameState !== 'PLAYING') return;
    soundEngine.playSelect();
    setSelected((prev) => {
      const nextVal = prev[card.discipline] === card.id ? null : card.id;
      return { ...prev, [card.discipline]: nextVal };
    });

    // Auto-advance to the next empty discipline tab for smooth flow
    if (card.discipline === 'ciencia' && !selected.investigacion) {
      setActiveDisciplineTab('investigacion');
    } else if (card.discipline === 'investigacion' && !selected.tecnologia) {
      setActiveDisciplineTab('tecnologia');
    }
  };

  const evaluateRound = (timedOut = false) => {
    const pickedIds = [selected.ciencia, selected.investigacion, selected.tecnologia].filter(
      Boolean
    ) as string[];

    const optimalSet = new Set(currentMission.optimalIds);
    const viableSet = new Set(currentMission.viableIds);

    let optimalMatches = 0;
    let viableMatches = 0;

    pickedIds.forEach((id) => {
      if (optimalSet.has(id)) optimalMatches += 1;
      else if (viableSet.has(id)) viableMatches += 1;
    });

    let outcome: RoundRecord['outcome'] = 'incompleta';
    let pointsEarned = 40;
    let nextStreak = 0;

    if (optimalMatches === 3) {
      outcome = 'optima';
      const timeBonus = gameMode === 'contrarreloj' ? timeLeft * 3 : 0;
      const streakBonus = streak * 50;
      pointsEarned = 300 + timeBonus + streakBonus;
      nextStreak = streak + 1;
      soundEngine.playSuccess();
    } else if (optimalMatches === 2 || (optimalMatches === 1 && viableMatches >= 1)) {
      outcome = 'viable';
      pointsEarned = 160 + (gameMode === 'contrarreloj' && !timedOut ? Math.floor(timeLeft * 1.5) : 0);
      nextStreak = streak;
      soundEngine.playPartial();
    } else {
      outcome = 'incompleta';
      pointsEarned = timedOut && pickedIds.length === 0 ? 0 : 40;
      nextStreak = 0;
      soundEngine.playMismatch();
    }

    const updatedScore = totalScore + pointsEarned;
    setTotalScore(updatedScore);
    setStreak(nextStreak);
    if (updatedScore > bestScore) {
      onScoreUpdate(updatedScore);
    }

    setHistory((prev) => [
      ...prev,
      {
        mission: currentMission,
        selectedIds: { ...selected },
        matchesCount: optimalMatches,
        pointsEarned,
        outcome,
      },
    ]);
    setGameState('ROUND_SUMMARY');
  };

  const handleNextMission = () => {
    soundEngine.playSelect();
    if (missionIdx + 1 < GAME_MISSIONS.length) {
      setMissionIdx((prev) => prev + 1);
      setSelected({ ciencia: null, investigacion: null, tecnologia: null });
      setActiveDisciplineTab('ciencia');
      setShowHint(false);
      setTimeLeft(ROUND_TIME_SECONDS);
      setGameState('PLAYING');
    } else {
      setGameState('GAME_OVER');
    }
  };

  const allThreeSelected = Boolean(selected.ciencia && selected.investigacion && selected.tecnologia);
  const lastRecord = history[history.length - 1];

  // TITLE MENU
  if (gameState === 'TITLE_MENU') {
    return (
      <section className="max-w-4xl mx-auto py-6 space-y-8">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 space-y-8">
          <div className="space-y-3">
            <div className="text-xs font-mono text-blue-700">
              Juego de estrategia científica · 6 misiones · 18 cartas reales
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
              Conexión Científica: El Desafío de los Tres Pilares
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              En cada misión enfrentarás un desafío real. Para resolverlo con éxito debes combinar una carta de{' '}
              <strong className="text-blue-700 font-semibold">Ciencia</strong> (principio natural), una de{' '}
              <strong className="text-emerald-700 font-semibold">Investigación</strong> (evidencia y método) y una de{' '}
              <strong className="text-amber-700 font-semibold">Tecnología</strong> (herramienta aplicada).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Modo Taller y Presentación
                </h2>
                <p className="text-sm text-slate-600">
                  Sin límite de tiempo. Ideal para debatir con estudiantes o el público qué cartas combinan mejor y por qué.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startGame('taller')}
                className="w-full py-2.5 px-4 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Comenzar en Modo Taller
              </button>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Modo Desafío Contrarreloj
                </h2>
                <p className="text-sm text-slate-600">
                  45 segundos por misión con bonificación por rapidez y racha de soluciones óptimas consecutivas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startGame('contrarreloj')}
                className="w-full py-2.5 px-4 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Comenzar Contrarreloj
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
            <div className="tabular-nums">
              Mejor puntuación registrada: <strong className="text-slate-900">{bestScore} pts</strong>
            </div>
            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? 'Efectos de sonido activos' : 'Sonido silenciado'}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // GAME OVER SUMMARY
  if (gameState === 'GAME_OVER') {
    const optimalCount = history.filter((r) => r.outcome === 'optima').length;
    return (
      <section className="max-w-4xl mx-auto py-6 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="space-y-1">
              <div className="text-xs font-mono text-emerald-700">Misión completada</div>
              <h1 className="font-display text-3xl font-bold text-slate-900">
                Resultados de la Expedición
              </h1>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg px-5 py-3">
              <Trophy className="w-6 h-6 text-amber-600" />
              <div className="tabular-nums">
                <div className="text-xs text-slate-500">Puntuación final</div>
                <div className="font-display text-2xl font-bold text-slate-900">{totalScore} pts</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Misiones resueltas</div>
              <div className="text-xl font-bold text-slate-900 mt-1">
                {history.length} / {GAME_MISSIONS.length}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Soluciones óptimas</div>
              <div className="text-xl font-bold text-emerald-700 mt-1">
                {optimalCount} de {history.length}
              </div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-500">Récord personal</div>
              <div className="text-xl font-bold text-blue-700 mt-1">{bestScore} pts</div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Bitácora de decisiones
            </h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {history.map((item, idx) => (
                <div key={item.mission.id} className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      0{idx + 1}. {item.mission.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.outcome === 'optima'
                        ? 'Solución óptima (3/3 pilares alineados)'
                        : item.outcome === 'viable'
                        ? 'Solución viable (sinergia parcial)'
                        : 'Hipótesis en revisión'}
                    </div>
                  </div>
                  <div className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                    +{item.pointsEarned} pts
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startGame(gameMode)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Jugar de nuevo
            </button>
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cambiar modo de juego
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6 pb-8">
      {/* Compact HUD Bar */}
      <div className="bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 tabular-nums">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="font-semibold text-slate-900">
            Misión {missionIdx + 1} de {GAME_MISSIONS.length}
          </span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="text-slate-600">
            Puntos: <strong className="text-slate-900">{totalScore}</strong>
          </span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span className="text-slate-600">
            Racha: <strong className="text-blue-700">{streak}</strong>
          </span>
        </div>

        <div className="flex items-center gap-4">
          {gameMode === 'contrarreloj' && gameState === 'PLAYING' && (
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-mono font-semibold ${
                timeLeft <= 10 ? 'text-red-600' : 'text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{timeLeft}s</span>
            </div>
          )}

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Silenciar sonido' : 'Activar sonido'}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
          >
            Salir al menú
          </button>
        </div>
      </div>

      {/* Mission Brief + Synthesis Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-mono text-blue-700">Caso de estudio · Desafío actual</div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {currentMission.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{currentMission.context}</p>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            <div className="text-xs font-semibold text-slate-900">Tu objetivo</div>
            <p className="text-sm text-slate-700 leading-relaxed">{currentMission.challenge}</p>
          </div>

          {gameState === 'PLAYING' && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{showHint ? 'Ocultar pista del guía' : 'Ver pista del guía'}</span>
              </button>
              {showHint && (
                <div className="mt-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                  <strong>Pista de Ciencia:</strong> Busca el concepto de{' '}
                  <span className="font-semibold text-blue-700">
                    {cardMap.get(currentMission.optimalIds[0])?.keyConcept}
                  </span>{' '}
                  y combínalo con una investigación enfocada en{' '}
                  <span className="font-semibold text-emerald-700">
                    {cardMap.get(currentMission.optimalIds[1])?.keyConcept}
                  </span>
                  .
                </div>
              )}
            </div>
          )}

          {/* Mesa de Síntesis (Selected 3 Slots) */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="text-xs font-semibold text-slate-900">Mesa de síntesis (3 cartas)</div>
            <div className="space-y-2.5">
              {(['ciencia', 'investigacion', 'tecnologia'] as Discipline[]).map((disc) => {
                const pickedId = selected[disc];
                const pickedCard = pickedId ? cardMap.get(pickedId) : null;
                const meta = DISCIPLINE_META[disc];

                return (
                  <button
                    key={disc}
                    type="button"
                    disabled={gameState !== 'PLAYING'}
                    onClick={() => setActiveDisciplineTab(disc)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      pickedCard
                        ? `${meta.surfaceClass} ${meta.borderClass}`
                        : activeDisciplineTab === disc && gameState === 'PLAYING'
                        ? 'bg-slate-50 border-slate-400'
                        : 'bg-slate-50/50 border-dashed border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-semibold ${meta.accentClass}`}>{meta.label}</span>
                      <span className="text-xs text-slate-500">
                        {pickedCard ? 'Seleccionada' : 'Pendiente'}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-1 truncate">
                      {pickedCard ? pickedCard.title : `Elige una carta de ${meta.label.toLowerCase()}`}
                    </div>
                  </button>
                );
              })}
            </div>

            {gameState === 'PLAYING' && (
              <button
                type="button"
                disabled={!allThreeSelected}
                onClick={() => evaluateRound(false)}
                className={`w-full mt-2 py-3 px-4 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  allThreeSelected
                    ? 'bg-blue-700 text-white hover:bg-blue-800 cursor-pointer'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                {allThreeSelected
                  ? 'Validar combinación científica'
                  : 'Selecciona las 3 cartas para validar'}
              </button>
            )}
          </div>
        </div>

        {/* Right Zone: Deck OR Round Summary */}
        <div className="lg:col-span-7">
          {gameState === 'PLAYING' ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              {/* Segmented Discipline Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['ciencia', 'investigacion', 'tecnologia'] as Discipline[]).map((disc) => {
                    const isSelected = activeDisciplineTab === disc;
                    const hasCard = Boolean(selected[disc]);
                    return (
                      <button
                        key={disc}
                        type="button"
                        onClick={() => setActiveDisciplineTab(disc)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {DISCIPLINE_META[disc].label} {hasCard ? '✓' : ''}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-slate-500">
                  {DISCIPLINE_META[activeDisciplineTab].subtitle}
                </span>
              </div>

              {/* Deck Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {cardsByDiscipline[activeDisciplineTab].map((card) => {
                  const isPicked = selected[card.discipline] === card.id;
                  const meta = DISCIPLINE_META[card.discipline];

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleSelectCard(card)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isPicked
                          ? `${meta.surfaceClass} ${meta.borderClass} ring-2 ring-offset-1 ring-blue-600`
                          : 'bg-white border-slate-200 hover:border-slate-400 hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className={`font-medium ${meta.accentClass}`}>{card.keyConcept}</span>
                          {isPicked && (
                            <span className="font-semibold text-blue-700">En mesa</span>
                          )}
                        </div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {card.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{card.summary}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                        Ejemplo: {card.realExample}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ROUND SUMMARY FEEDBACK */
            lastRecord && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="flex items-start gap-3">
                    {lastRecord.outcome === 'optima' ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                    ) : lastRecord.outcome === 'viable' ? (
                      <Sparkles className="w-7 h-7 text-amber-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-7 h-7 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-xs font-mono text-slate-500">
                        Resultado de la ronda · {lastRecord.matchesCount}/3 pilares óptimos
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                        {lastRecord.outcome === 'optima'
                          ? 'Solución Óptima Lograda'
                          : lastRecord.outcome === 'viable'
                          ? 'Solución Viable con Margen de Mejora'
                          : 'Hipótesis Incompleta'}
                      </h3>
                    </div>
                  </div>
                  <div className="font-mono text-lg font-bold text-blue-700 tabular-nums shrink-0">
                    +{lastRecord.pointsEarned} pts
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    ¿Por qué funcionan juntas estas piezas?
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {lastRecord.mission.optimalExplanation}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-semibold text-slate-900">
                    Combinación ideal de referencia
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {lastRecord.mission.optimalIds.map((id) => {
                      const c = cardMap.get(id);
                      if (!c) return null;
                      const wasPicked =
                        lastRecord.selectedIds[c.discipline] === c.id;
                      return (
                        <div
                          key={id}
                          className={`p-2.5 rounded-md border ${
                            wasPicked
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                              : 'bg-white border-slate-200 text-slate-700'
                          }`}
                        >
                          <div className="font-semibold">{DISCIPLINE_META[c.discipline].label}</div>
                          <div className="mt-0.5">{c.title}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-slate-600 bg-blue-50/60 border border-blue-100 rounded-lg p-4">
                  <Lightbulb className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900">Impacto en el mundo real: </span>
                    {lastRecord.mission.realWorldImpact}
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextMission}
                    className="px-6 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {missionIdx + 1 < GAME_MISSIONS.length
                      ? 'Siguiente misión'
                      : 'Ver resumen final'}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
