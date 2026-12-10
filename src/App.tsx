import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppSection, OverviewHome } from './components/OverviewHome';
import { DynamicGame } from './components/DynamicGame';
import {
  FieldWorkbook,
  INITIAL_WORKBOOK_STATE,
  WorkbookState,
  computeWorkbookProgress,
} from './components/FieldWorkbook';
import { InteractiveLab } from './components/InteractiveLab';
import { PresenterGuide } from './components/PresenterGuide';
import { MarketingNewsTab } from './components/MarketingNewsTab';

const WORKBOOK_STORAGE_KEY = 'prisma_cientifico_workbook_v1';
const SCORE_STORAGE_KEY = 'prisma_cientifico_best_score_v1';

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'juego', label: 'Juego' },
  { id: 'cuadernillo', label: 'Cuadernillo' },
  { id: 'laboratorio', label: 'Laboratorio' },
  { id: 'presentacion', label: 'Presentación' },
  { id: 'mercadeo', label: 'Mercadeo' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [launchedMissionIndex, setLaunchedMissionIndex] = useState<number | undefined>(
    undefined
  );

  const [workbookState, setWorkbookState] = useState<WorkbookState>(() => {
    try {
      const saved = localStorage.getItem(WORKBOOK_STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_WORKBOOK_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_WORKBOOK_STATE;
  });

  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(SCORE_STORAGE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WORKBOOK_STORAGE_KEY, JSON.stringify(workbookState));
    } catch {
      // Ignore storage errors
    }
  }, [workbookState]);

  const handleScoreUpdate = (score: number) => {
    setBestScore(score);
    try {
      localStorage.setItem(SCORE_STORAGE_KEY, String(score));
    } catch {
      // Ignore storage errors
    }
  };

  const handleNavigate = (section: AppSection, missionIdx?: number) => {
    setLaunchedMissionIndex(missionIdx);
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetWorkbook = () => {
    setWorkbookState(INITIAL_WORKBOOK_STATE);
    try {
      localStorage.removeItem(WORKBOOK_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const workbookProgress = computeWorkbookProgress(workbookState);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element illustrated wordmark */}
          <button
            type="button"
            aria-label="Prisma Científico"
            onClick={() => handleNavigate('inicio')}
            className="inline-flex items-center gap-1.5 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            {/* Prism refracting spectrum drawing next to P */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 22"
              className="w-5 h-5 shrink-0"
              fill="none"
            >
              <polygon
                points="10,3 2,18 18,18"
                stroke="#1d4ed8"
                strokeWidth="1.8"
                strokeLinejoin="round"
                fill="#eff6ff"
              />
              <line x1="14" y1="10" x2="22" y2="7" stroke="#1d4ed8" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="15" y1="12" x2="23" y2="12" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="14" x2="22" y2="17" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            <span className="inline-flex items-baseline">
              <span>Pr</span>
              {/* 'i' with atom orbital drawing */}
              <span className="relative inline-block">
                <span>ı</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 14 14"
                  className="w-3 h-3 absolute -top-1 left-1/2 -translate-x-1/2"
                  fill="none"
                >
                  <ellipse cx="7" cy="7" rx="5.5" ry="2.2" transform="rotate(-30 7 7)" stroke="#1d4ed8" strokeWidth="1.3" />
                  <ellipse cx="7" cy="7" rx="5.5" ry="2.2" transform="rotate(30 7 7)" stroke="#1d4ed8" strokeWidth="1.3" />
                  <circle cx="7" cy="7" r="1.4" fill="#d97706" />
                </svg>
              </span>
              <span>sma</span>
              <span className="w-1.5" aria-hidden="true" />
              <span>Cient</span>
              {/* 'í' with laboratory flask drawing */}
              <span className="relative inline-block">
                <span>ı</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 14"
                  className="w-2.5 h-3 absolute -top-1.5 left-1/2 -translate-x-1/2"
                  fill="none"
                >
                  <path
                    d="M4.5 2H7.5M5 2V5L2.5 10.5C2.2 11.2 2.7 12 3.5 12H8.5C9.3 12 9.8 11.2 9.5 10.5L7 5V2"
                    stroke="#059669"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line x1="3.6" y1="9.5" x2="8.4" y2="9.5" stroke="#059669" strokeWidth="1.3" />
                </svg>
              </span>
              <span>fic</span>
              {/* 'o' styled with magnifying lens handle drawing */}
              <span className="relative inline-flex items-center">
                <span>o</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 10 10"
                  className="w-2.5 h-2.5 -ml-0.5 mt-2"
                  fill="none"
                >
                  <line x1="1.5" y1="1.5" x2="8" y2="8" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-700 text-slate-900 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleNavigate(activeSection === 'juego' ? 'cuadernillo' : 'juego')
              }
              className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {activeSection === 'juego' ? 'Ir al cuadernillo' : 'Iniciar juego'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content Stage with Galaxy Background */}
      <main
        className="flex-1 w-full bg-slate-950 bg-cover bg-center bg-fixed overflow-x-clip"
        style={{
          backgroundImage:
            "linear-gradient(rgba(7, 11, 25, 0.52), rgba(7, 11, 25, 0.65)), url('/src/assets/images/galaxy_background_1796817967607.jpg')",
        }}
      >
        <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
          {/* Floating Rotating Spiral Galaxy over content at bottom-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-28 h-28 sm:w-40 sm:h-40 z-20 opacity-85 animate-galaxy-float"
          >
            <svg
              viewBox="0 0 240 240"
              className="w-full h-full animate-galaxy-spin"
              fill="none"
            >
              <defs>
                <radialGradient id="galaxyCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.95" />
                  <stop offset="22%" stopColor="#93c5fd" stopOpacity="0.7" />
                  <stop offset="55%" stopColor="#4f46e5" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="spiralArmA" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="spiralArmB" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.8" />
                  <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Soft Nebula Glow */}
              <circle cx="120" cy="120" r="108" fill="url(#galaxyCoreGlow)" />

              {/* Logarithmic Spiral Arms */}
              <path
                d="M120 120 C138 96, 174 96, 186 124 C198 152, 168 192, 124 196 C78 200, 42 162, 48 112"
                stroke="url(#spiralArmA)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M120 120 C102 144, 66 144, 54 116 C42 88, 72 48, 116 44 C162 40, 198 78, 192 128"
                stroke="url(#spiralArmB)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M120 120 C142 132, 152 160, 134 176 C114 194, 80 182, 70 154"
                stroke="#93c5fd"
                strokeOpacity="0.38"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M120 120 C98 108, 88 80, 106 64 C126 46, 160 58, 170 86"
                stroke="#bfdbfe"
                strokeOpacity="0.38"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Bright Core & Orbiting Stars */}
              <circle cx="120" cy="120" r="14" fill="#fef9c3" fillOpacity="0.92" />
              <circle cx="120" cy="120" r="7" fill="#ffffff" />
              <circle cx="176" cy="96" r="2.2" fill="#e0f2fe" />
              <circle cx="64" cy="144" r="2.4" fill="#fde68a" />
              <circle cx="148" cy="182" r="1.8" fill="#bae6fd" />
              <circle cx="92" cy="56" r="1.8" fill="#fef3c7" />
              <circle cx="192" cy="140" r="1.5" fill="#ffffff" fillOpacity="0.8" />
              <circle cx="48" cy="98" r="1.5" fill="#ffffff" fillOpacity="0.8" />
            </svg>
          </div>

          <div className="relative z-10">
            {activeSection === 'inicio' && (
              <OverviewHome
                onNavigate={handleNavigate}
                workbookProgress={workbookProgress}
                bestScore={bestScore}
              />
            )}

          {activeSection === 'juego' && (
            <DynamicGame
              initialMissionIndex={launchedMissionIndex}
              onScoreUpdate={handleScoreUpdate}
              bestScore={bestScore}
            />
          )}

          {activeSection === 'cuadernillo' && (
            <FieldWorkbook
              state={workbookState}
              onChange={setWorkbookState}
              onReset={handleResetWorkbook}
            />
          )}

          {activeSection === 'laboratorio' && <InteractiveLab />}

          {activeSection === 'presentacion' && (
            <PresenterGuide onLaunchModule={handleNavigate} />
          )}

            {activeSection === 'mercadeo' && <MarketingNewsTab />}
          </div>
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            Prisma Científico · Prototipo educativo para presentar ciencia, investigación y tecnología
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('juego')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Juego
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('cuadernillo')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Cuadernillo
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('laboratorio')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Laboratorio
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('presentacion')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Guía de charla
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('mercadeo')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Noticias de mercadeo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
