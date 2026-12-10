import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sun, Zap } from 'lucide-react';

type LabExperiment = 'solar' | 'ecosystem';

export const InteractiveLab: React.FC = () => {
  const [experiment, setExperiment] = useState<LabExperiment>('solar');

  // Experiment 1: Photoelectric & Solar Capture
  const [sunElevation, setSunElevation] = useState(65); // degrees 15..90
  const [panelTilt, setPanelTilt] = useState(30); // degrees 0..75
  const [cloudCover, setCloudCover] = useState(15); // % 0..85
  const [cellEfficiency, setCellEfficiency] = useState(22); // % 12..44

  // Calculate physics accurately:
  // Optimal panel tilt is roughly (90 - sunElevation)
  const solarMetrics = useMemo(() => {
    const optimalTilt = 90 - sunElevation;
    const angleErrorRad = ((panelTilt - optimalTilt) * Math.PI) / 180;
    const cosineFactor = Math.max(0.1, Math.cos(angleErrorRad));
    const atmosphericTransmission = 1 - cloudCover * 0.0085;
    const rawIrradiance = 1000 * Math.sin((sunElevation * Math.PI) / 180);
    const effectiveIrradiance = Math.round(rawIrradiance * cosineFactor * atmosphericTransmission);
    const netPowerWatts = Math.round(effectiveIrradiance * (cellEfficiency / 100));
    const status =
      netPowerWatts >= 180
        ? { label: 'NOMINAL · CAPTACIÓN ÓPTIMA', tone: 'text-emerald-700', ok: true }
        : netPowerWatts >= 95
        ? { label: 'MODERADO · AJUSTAR ÁNGULO', tone: 'text-amber-700', ok: false }
        : { label: 'BAJO · ALTA PÉRDIDA SOLAR', tone: 'text-red-700', ok: false };

    return {
      optimalTilt,
      cosineFactor,
      effectiveIrradiance,
      netPowerWatts,
      status,
    };
  }, [sunElevation, panelTilt, cloudCover, cellEfficiency]);

  // Experiment 2: Science -> Research -> Technology Ecosystem
  const [basicSciencePct, setBasicSciencePct] = useState(65);
  const [openResearchPct, setOpenResearchPct] = useState(70);
  const [techTransferPct, setTechTransferPct] = useState(60);

  const ecoMetrics = useMemo(() => {
    // Generate 10-year projection points
    const years = Array.from({ length: 11 }, (_, y) => {
      // Short-term tech comes from transfer, long-term compounding relies on basic science + open research
      const knowledgeBase = (basicSciencePct * 0.55 + openResearchPct * 0.45) / 100;
      const transferFactor = techTransferPct / 100;
      const yearRatio = y / 10;
      const impact = Math.round(
        20 +
          transferFactor * 45 * Math.pow(yearRatio, 0.7) +
          knowledgeBase * transferFactor * 95 * Math.pow(yearRatio, 1.35)
      );
      return { year: y, impact: Math.min(160, impact) };
    });

    const finalYield = years[years.length - 1].impact;
    const bottleneck =
      basicSciencePct < 35
        ? { label: '▲ DÉFICIT DE CIENCIA BÁSICA (ESTANCAMIENTO FUTURO)', tone: 'text-red-700' }
        : openResearchPct < 40
        ? { label: '▲ BRECHA DE VALIDACIÓN Y REPRODUCIBILIDAD', tone: 'text-amber-700' }
        : techTransferPct < 35
        ? { label: '▲ BAJA TRANSFERENCIA AL ENTORNO SOCIAL', tone: 'text-amber-700' }
        : { label: '● ECOSISTEMA EQUILIBRADO Y SOSTENIBLE', tone: 'text-emerald-700' };

    return { years, finalYield, bottleneck };
  }, [basicSciencePct, openResearchPct, techTransferPct]);

  const resetSolar = () => {
    setSunElevation(65);
    setPanelTilt(30);
    setCloudCover(15);
    setCellEfficiency(22);
  };

  const resetEcosystem = () => {
    setBasicSciencePct(65);
    setOpenResearchPct(70);
    setTechTransferPct(60);
  };

  // SVG Sun coordinate along an arc
  const sunRad = ((180 - sunElevation) * Math.PI) / 180;
  const sunX = 220 + Math.cos(sunRad) * 145;
  const sunY = 205 - Math.sin(sunRad) * 145;

  return (
    <section className="space-y-6 pb-10">
      {/* Header & Experiment Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-blue-700">
            Laboratorio Visual · Simulaciones interactivas en tiempo real
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Experimenta con Variables y Causas
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto">
          <button
            type="button"
            onClick={() => setExperiment('solar')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              experiment === 'solar'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Efecto Fotoeléctrico Solar
          </button>
          <button
            type="button"
            onClick={() => setExperiment('ecosystem')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              experiment === 'ecosystem'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Ecosistema de Innovación
          </button>
        </div>
      </div>

      {/* EXPERIMENT 1: SOLAR PHOTOELECTRIC SANDBOX */}
      {experiment === 'solar' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Visual Stage (60-70%) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Cámara de Irradiancia y Flujo de Electrones
                </h2>
                <p className="text-xs text-slate-500">
                  Formula física: P = I₀ · sen(α) · cos(θ − θ_ópt) · (1 − N) · η
                </p>
              </div>
              <div className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${solarMetrics.status.tone}`}>
                {solarMetrics.status.ok ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
                <span>{solarMetrics.status.label}</span>
              </div>
            </div>

            {/* Interactive SVG Stage */}
            <div className="w-full rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
              <svg
                viewBox="0 0 560 280"
                className="w-full h-auto block"
                role="img"
                aria-label="Simulación visual de radiación solar incidiendo sobre panel fotovoltaico"
              >
                {/* Sky gradient */}
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                </defs>
                <rect width="560" height="280" fill="url(#skyGrad)" />

                {/* Horizon ground */}
                <rect x="0" y="220" width="560" height="60" fill="#0f172a" />
                <line x1="0" y1="220" x2="560" y2="220" stroke="#334155" strokeWidth="1" />

                {/* Sun arc guide */}
                <path
                  d="M 75 205 A 145 145 0 0 1 365 205"
                  fill="none"
                  stroke="#334155"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {/* Animated Photon Beams from Sun to Panel */}
                {[-12, 0, 12].map((offset, idx) => (
                  <line
                    key={idx}
                    x1={sunX + offset}
                    y1={sunY + offset * 0.5}
                    x2={220 + offset * 1.4}
                    y2={200}
                    stroke="#fbbf24"
                    strokeOpacity={Math.max(0.18, 1 - cloudCover / 100)}
                    strokeWidth={Math.max(1.2, 3 - cloudCover / 45)}
                    className="animate-flow-line"
                  />
                ))}

                {/* Sun Body */}
                <circle cx={sunX} cy={sunY} r="18" fill="#f59e0b" fillOpacity="0.25" />
                <circle cx={sunX} cy={sunY} r="11" fill="#fbbf24" />

                {/* Cloud Layer */}
                {cloudCover > 5 && (
                  <g opacity={Math.min(0.9, cloudCover / 95)}>
                    <ellipse cx="180" cy="95" rx="52" ry="18" fill="#94a3b8" />
                    <ellipse cx="225" cy="88" rx="44" ry="20" fill="#cbd5e1" />
                    <ellipse cx="265" cy="98" rx="38" ry="15" fill="#94a3b8" />
                  </g>
                )}

                {/* Panel Support Pedestal */}
                <line x1="220" y1="220" x2="220" y2="200" stroke="#64748b" strokeWidth="5" />

                {/* Tilted Solar Panel */}
                <g transform={`translate(220, 200) rotate(${-panelTilt})`}>
                  <rect x="-54" y="-6" width="108" height="10" rx="2" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                  <line x1="-27" y1="-6" x2="-27" y2="4" stroke="#bae6fd" strokeWidth="1" strokeOpacity="0.6" />
                  <line x1="0" y1="-6" x2="0" y2="4" stroke="#bae6fd" strokeWidth="1" strokeOpacity="0.6" />
                  <line x1="27" y1="-6" x2="27" y2="4" stroke="#bae6fd" strokeWidth="1" strokeOpacity="0.6" />
                </g>

                {/* Circuit Wire to Load Meter */}
                <path
                  d="M 225 220 L 225 250 L 420 250 L 420 205"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="2.5"
                  strokeOpacity="0.4"
                />
                <path
                  d="M 225 220 L 225 250 L 420 250 L 420 205"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  className={solarMetrics.netPowerWatts > 30 ? 'animate-flow-line' : ''}
                />

                {/* Load / Output Meter Box */}
                <rect x="375" y="135" width="145" height="75" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
                <text x="390" y="158" fill="#94a3b8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  POTENCIA NETA
                </text>
                <text x="390" y="185" fill="#f8fafc" fontSize="22" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  {solarMetrics.netPowerWatts} W/m²
                </text>
                <text x="390" y="201" fill="#38bdf8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Ángulo ópt: {solarMetrics.optimalTilt}°
                </text>
              </svg>
            </div>

            {/* Live Numeric Readout Strip */}
            <div className="grid grid-cols-3 gap-3 pt-1 tabular-nums">
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Irradiancia recibida</div>
                <div className="font-mono text-lg font-bold text-slate-900 mt-0.5">
                  {solarMetrics.effectiveIrradiance} W/m²
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Alineación angular</div>
                <div className="font-mono text-lg font-bold text-blue-700 mt-0.5">
                  {Math.round(solarMetrics.cosineFactor * 100)}%
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs text-slate-500">Salida eléctrica</div>
                <div className="font-mono text-lg font-bold text-emerald-700 mt-0.5">
                  {solarMetrics.netPowerWatts} W/m²
                </div>
              </div>
            </div>
          </div>

          {/* Control & Concept Deck (Right Zone) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Parámetros de Control
                </h3>
                <button
                  type="button"
                  onClick={resetSolar}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restablecer
                </button>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSunElevation(75);
                    setPanelTilt(15);
                    setCloudCover(5);
                    setCellEfficiency(24);
                  }}
                  className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
                >
                  Mediodía despejado
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSunElevation(32);
                    setPanelTilt(58);
                    setCloudCover(65);
                    setCellEfficiency(22);
                  }}
                  className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
                >
                  Tarde nublada
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSunElevation(65);
                    setPanelTilt(25);
                    setCloudCover(10);
                    setCellEfficiency(42);
                  }}
                  className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
                >
                  Celda experimental (42%)
                </button>
              </div>

              {/* Labeled Sliders */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="slider-sun">Altura solar</label>
                    <span className="font-mono font-semibold text-slate-900">{sunElevation}°</span>
                  </div>
                  <input
                    id="slider-sun"
                    type="range"
                    min={15}
                    max={90}
                    value={sunElevation}
                    onChange={(e) => setSunElevation(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="slider-tilt">Inclinación del panel</label>
                    <span className="font-mono font-semibold text-slate-900">{panelTilt}°</span>
                  </div>
                  <input
                    id="slider-tilt"
                    type="range"
                    min={0}
                    max={75}
                    value={panelTilt}
                    onChange={(e) => setPanelTilt(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="slider-clouds">Nubosidad atmosférica</label>
                    <span className="font-mono font-semibold text-slate-900">{cloudCover}%</span>
                  </div>
                  <input
                    id="slider-clouds"
                    type="range"
                    min={0}
                    max={85}
                    value={cloudCover}
                    onChange={(e) => setCloudCover(Number(e.target.value))}
                    className="w-full accent-slate-700 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="slider-eff">Eficiencia del semiconductor</label>
                    <span className="font-mono font-semibold text-slate-900">{cellEfficiency}%</span>
                  </div>
                  <input
                    id="slider-eff"
                    type="range"
                    min={12}
                    max={44}
                    value={cellEfficiency}
                    onChange={(e) => setCellEfficiency(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                <Sun className="w-4 h-4 text-amber-600" />
                <span>Lectura didáctica para tu exposición</span>
              </div>
              <p>
                Aquí conviven los tres pilares: la <strong>física del fotón</strong> (ciencia), la <strong>medición de irradiancia</strong> según inclinación y clima (investigación) y el <strong>semiconductor fotovoltaico</strong> (tecnología).
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* EXPERIMENT 2: SCIENCE -> RESEARCH -> TECH ECOSYSTEM */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Proyección de Impacto a 10 Años
                </h2>
                <p className="text-xs text-slate-500">
                  Cómo la ciencia básica y la investigación abierta multiplican la capacidad tecnológica
                </p>
              </div>
              <div className={`text-xs font-mono font-semibold ${ecoMetrics.bottleneck.tone}`}>
                {ecoMetrics.bottleneck.label}
              </div>
            </div>

            {/* SVG Flow + Trajectory Chart */}
            <div className="w-full rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-4">
              {/* 3 Node Flow Diagram */}
              <svg viewBox="0 0 540 90" className="w-full h-auto block" role="img" aria-label="Flujo entre Ciencia, Investigación y Tecnología">
                {/* Connectors */}
                <line
                  x1="145"
                  y1="45"
                  x2="195"
                  y2="45"
                  stroke="#2563eb"
                  strokeWidth={Math.max(2, basicSciencePct / 18)}
                  className="animate-flow-line"
                />
                <line
                  x1="345"
                  y1="45"
                  x2="395"
                  y2="45"
                  stroke="#059669"
                  strokeWidth={Math.max(2, openResearchPct / 18)}
                  className="animate-flow-line"
                />

                {/* Node 1 */}
                <rect x="10" y="15" width="135" height="60" rx="8" fill="#ffffff" stroke="#93c5fd" strokeWidth="1.5" />
                <text x="24" y="39" fill="#1d4ed8" fontSize="11" fontWeight="700">
                  CIENCIA BÁSICA
                </text>
                <text x="24" y="59" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  {basicSciencePct}% impulso
                </text>

                {/* Node 2 */}
                <rect x="195" y="15" width="150" height="60" rx="8" fill="#ffffff" stroke="#6ee7b7" strokeWidth="1.5" />
                <text x="209" y="39" fill="#047857" fontSize="11" fontWeight="700">
                  INVESTIGACIÓN
                </text>
                <text x="209" y="59" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  {openResearchPct}% rigor
                </text>

                {/* Node 3 */}
                <rect x="395" y="15" width="135" height="60" rx="8" fill="#ffffff" stroke="#fcd34d" strokeWidth="1.5" />
                <text x="409" y="39" fill="#b45309" fontSize="11" fontWeight="700">
                  TECNOLOGÍA
                </text>
                <text x="409" y="59" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  {techTransferPct}% escala
                </text>
              </svg>

              {/* 10-Year Yield Curve */}
              <svg viewBox="0 0 540 165" className="w-full h-auto block" role="img" aria-label="Curva de impacto social y tecnológico a 10 años">
                <line x1="40" y1="20" x2="40" y2="135" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="40" y1="135" x2="515" y2="135" stroke="#cbd5e1" strokeWidth="1" />

                {/* Gridlines */}
                {[45, 75, 105].map((y) => (
                  <line key={y} x1="40" y1={y} x2="515" y2={y} stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />
                ))}

                {/* Polyline Curve */}
                <polyline
                  fill="none"
                  stroke="#1d4ed8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={ecoMetrics.years
                    .map((pt, i) => {
                      const x = 40 + (i / 10) * 475;
                      const y = 135 - (pt.impact / 160) * 110;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />

                {/* Data dots */}
                {ecoMetrics.years.map((pt, i) => {
                  const x = 40 + (i / 10) * 475;
                  const y = 135 - (pt.impact / 160) * 110;
                  return <circle key={pt.year} cx={x} cy={y} r="3.5" fill="#1d4ed8" />;
                })}

                <text x="40" y="152" fill="#64748b" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Año 0
                </text>
                <text x="260" y="152" fill="#64748b" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Año 5
                </text>
                <text x="475" y="152" fill="#64748b" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Año 10
                </text>
                <text x="46" y="30" fill="#0f172a" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  Índice de soluciones maduras: {ecoMetrics.finalYield} / 160
                </text>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Prioridades del Ecosistema
                </h3>
                <button
                  type="button"
                  onClick={resetEcosystem}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restablecer
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="eco-sci">Inversión en Ciencia Básica</label>
                    <span className="font-mono font-semibold text-blue-700">{basicSciencePct}%</span>
                  </div>
                  <input
                    id="eco-sci"
                    type="range"
                    min={10}
                    max={100}
                    value={basicSciencePct}
                    onChange={(e) => setBasicSciencePct(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="eco-res">Rigor Experimental y Ciencia Abierta</label>
                    <span className="font-mono font-semibold text-emerald-700">{openResearchPct}%</span>
                  </div>
                  <input
                    id="eco-res"
                    type="range"
                    min={10}
                    max={100}
                    value={openResearchPct}
                    onChange={(e) => setOpenResearchPct(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
                    <label htmlFor="eco-tech">Transferencia Tecnológica e Ingeniería</label>
                    <span className="font-mono font-semibold text-amber-700">{techTransferPct}%</span>
                  </div>
                  <input
                    id="eco-tech"
                    type="range"
                    min={10}
                    max={100}
                    value={techTransferPct}
                    onChange={(e) => setTechTransferPct(Number(e.target.value))}
                    className="w-full accent-amber-600 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                <Zap className="w-4 h-4 text-blue-700" />
                <span>Experimenta reduciendo la Ciencia Básica al 15%</span>
              </div>
              <p>
                Notarás que aunque la tecnología crezca rápido en el año 1 y 2, la curva se aplana hacia el año 10: sin nuevos principios científicos, la innovación termina repitiendo variaciones menores.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
