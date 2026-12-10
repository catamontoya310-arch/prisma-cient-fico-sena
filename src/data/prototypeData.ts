export type Discipline = 'ciencia' | 'investigacion' | 'tecnologia';

export interface DiscoveryCard {
  id: string;
  discipline: Discipline;
  title: string;
  summary: string;
  realExample: string;
  keyConcept: string;
}

export interface GameMission {
  id: string;
  title: string;
  context: string;
  challenge: string;
  optimalIds: [string, string, string]; // [cienciaId, investigacionId, tecnologiaId]
  viableIds: string[]; // individual card IDs that also partially contribute
  optimalExplanation: string;
  realWorldImpact: string;
}

export const DISCIPLINE_META: Record<
  Discipline,
  { label: string; subtitle: string; accentClass: string; surfaceClass: string; borderClass: string }
> = {
  ciencia: {
    label: 'Ciencia',
    subtitle: 'Comprender las leyes de la naturaleza',
    accentClass: 'text-blue-700',
    surfaceClass: 'bg-blue-50/70',
    borderClass: 'border-blue-200',
  },
  investigacion: {
    label: 'Investigación',
    subtitle: 'Formular preguntas, medir y validar con evidencia',
    accentClass: 'text-emerald-700',
    surfaceClass: 'bg-emerald-50/70',
    borderClass: 'border-emerald-200',
  },
  tecnologia: {
    label: 'Tecnología',
    subtitle: 'Diseñar herramientas que transforman el entorno',
    accentClass: 'text-amber-700',
    surfaceClass: 'bg-amber-50/70',
    borderClass: 'border-amber-200',
  },
};

export const DISCOVERY_CARDS: DiscoveryCard[] = [
  // CIENCIA (6)
  {
    id: 'sci-photoelectric',
    discipline: 'ciencia',
    title: 'Efecto Fotoeléctrico',
    summary: 'Los fotones de luz liberan electrones al impactar ciertos materiales semiconductores.',
    realExample: 'Explicado por Einstein en 1905; base física de la generación solar.',
    keyConcept: 'Física Cuántica',
  },
  {
    id: 'sci-nanopore',
    discipline: 'ciencia',
    title: 'Ósmosis Selectiva y Adsorción',
    summary: 'Las moléculas de agua atraviesan membranas nanométricas mientras sales y toxinas quedan retenidas.',
    realExample: 'Inspirado en las acuaporinas de las membranas celulares vivas.',
    keyConcept: 'Química de Materiales',
  },
  {
    id: 'sci-thermo-protein',
    discipline: 'ciencia',
    title: 'Plegamiento Proteico Estable',
    summary: 'Las interacciones moleculares determinan si una proteína resiste el calor sin desnaturalizarse.',
    realExample: 'Estudiado en microorganismos extremófilos de fuentes termales.',
    keyConcept: 'Bioquímica Estructural',
  },
  {
    id: 'sci-enzymes',
    discipline: 'ciencia',
    title: 'Catálisis Enzimática',
    summary: 'Las enzimas aceleran reacciones químicas específicas reduciendo la energía necesaria.',
    realExample: 'La enzima PETasa degrada polímeros plásticos en monómeros reutilizables.',
    keyConcept: 'Biotecnología Molecular',
  },
  {
    id: 'sci-remote-reflectance',
    discipline: 'ciencia',
    title: 'Espectroscopia de Reflectancia',
    summary: 'Cada planta sana o estresada refleja distinta radiación infrarroja cercana.',
    realExample: 'Permite medir la humedad vegetal sin tocar el cultivo.',
    keyConcept: 'Óptica y Fisiología Vegetal',
  },
  {
    id: 'sci-bayesian',
    discipline: 'ciencia',
    title: 'Inferencia Probabilística',
    summary: 'Actualizar la probabilidad de una hipótesis a medida que aparece nueva evidencia clínica.',
    realExample: 'Base matemática de diagnósticos diferenciales precisos.',
    keyConcept: 'Matemática Aplicada',
  },

  // INVESTIGACIÓN (6)
  {
    id: 'res-field-pilot',
    discipline: 'investigacion',
    title: 'Ensayo Piloto en Campo',
    summary: 'Medir rendimiento y mantenimiento en condiciones climáticas reales junto a la comunidad.',
    realExample: 'Evita que un diseño de laboratorio falle por polvo, viento o uso diario.',
    keyConcept: 'Validación Contextual',
  },
  {
    id: 'res-double-blind',
    discipline: 'investigacion',
    title: 'Estudio Controlado y Reproducible',
    summary: 'Comparar grupos tratados frente a grupos de control bajo protocolos idénticos.',
    realExample: 'Garantiza que la mejora observada no sea casualidad ni sesgo.',
    keyConcept: 'Diseño Experimental',
  },
  {
    id: 'res-stress-assay',
    discipline: 'investigacion',
    title: 'Pruebas de Estrés Acelerado',
    summary: 'Someter muestras a ciclos extremos de temperatura para predecir su estabilidad en meses.',
    realExample: 'Crucial para validar fármacos fuera de la cadena de frío.',
    keyConcept: 'Metrología y Estabilidad',
  },
  {
    id: 'res-longitudinal',
    discipline: 'investigacion',
    title: 'Muestreo Multiescala de Suelos',
    summary: 'Cruzar datos de laboratorio en tierra con series históricas de precipitación.',
    realExample: 'Calibra modelos de alerta temprana antes de que ocurra una crisis.',
    keyConcept: 'Investigación Empírica',
  },
  {
    id: 'res-bias-audit',
    discipline: 'investigacion',
    title: 'Auditoría de Sesgos y Muestras',
    summary: 'Revisar que los datos representen a toda la población diversa y no solo a un subgrupo.',
    realExample: 'Detecta errores sistemáticos antes de llevar un sistema a hospitales.',
    keyConcept: 'Ética y Calidad de Datos',
  },
  {
    id: 'res-kinetics',
    discipline: 'investigacion',
    title: 'Cinética y Análisis de Residuos',
    summary: 'Cuantificar velocidad de reacción y verificar que no queden subproductos tóxicos.',
    realExample: 'Cierra el ciclo de seguridad ambiental en procesos industriales.',
    keyConcept: 'Química Analítica',
  },

  // TECNOLOGÍA (6)
  {
    id: 'tech-microgrid',
    discipline: 'tecnologia',
    title: 'Microrred Fotovoltaica Modular',
    summary: 'Paneles solares con inversores inteligentes y almacenamiento local de baterías.',
    realExample: 'Lleva electricidad autónoma a escuelas y clínicas aisladas.',
    keyConcept: 'Ingeniería Energética',
  },
  {
    id: 'tech-graphene-filter',
    discipline: 'tecnologia',
    title: 'Cartucho de Filtración con Grafeno',
    summary: 'Dispositivo portátil de bajo costo que purifica agua sin depender de la red eléctrica.',
    realExample: 'Capaz de filtrar metales pesados y bacterias en minutos.',
    keyConcept: 'Nanotecnología Aplicada',
  },
  {
    id: 'tech-lyophilized',
    discipline: 'tecnologia',
    title: 'Encapsulación Liofilizada',
    summary: 'Envase protector deshidratado en frío que mantiene fórmulas biológicas activas a 35 °C.',
    realExample: 'Permite transportar dosis por caminos rurales sin refrigeración.',
    keyConcept: 'Bioingeniería Farmacéutica',
  },
  {
    id: 'tech-satellite-iot',
    discipline: 'tecnologia',
    title: 'Sensores IoT y Satélite Multiespectral',
    summary: 'Red conectada que combina imágenes orbitales con estaciones de campo en tiempo real.',
    realExample: 'Envía alertas tempranas a agricultores directamente al teléfono.',
    keyConcept: 'Telemática y Geoinformática',
  },
  {
    id: 'tech-bioreactor',
    discipline: 'tecnologia',
    title: 'Biorreactor de Flujo Continuo',
    summary: 'Sistema automatizado con control de pH y temperatura para escalar procesos biológicos.',
    realExample: 'Convierte residuos plásticos en materia prima limpia en horas.',
    keyConcept: 'Ingeniería de Bioprocesos',
  },
  {
    id: 'tech-explainable-ai',
    discipline: 'tecnologia',
    title: 'Sistema de Apoyo Clínico Explicable',
    summary: 'Interfaz algorítmica que muestra al médico qué signos justifican cada sugerencia.',
    realExample: 'Asiste decisiones rápidas sin reemplazar el criterio humano.',
    keyConcept: 'Computación Responsable',
  },
];

export const GAME_MISSIONS: GameMission[] = [
  {
    id: 'mission-solar',
    title: 'Energía Limpia en Zonas Aisladas',
    context: 'Una comunidad rural sin conexión a la red eléctrica necesita energía estable para conservar alimentos y encender su escuela.',
    challenge: '¿Qué combinación de Ciencia, Investigación y Tecnología garantiza energía limpia, duradera y adaptada al entorno?',
    optimalIds: ['sci-photoelectric', 'res-field-pilot', 'tech-microgrid'],
    viableIds: ['res-longitudinal', 'tech-satellite-iot'],
    optimalExplanation:
      'El efecto fotoeléctrico explica cómo la luz se vuelve corriente eléctrica; el ensayo piloto en campo verifica el desgaste real por clima y uso; y la microrred modular convierte ese hallazgo en electricidad comunitaria confiable.',
    realWorldImpact: 'Más de 1.200 microrredes escolares operan hoy combinando física fotovoltaica con diseño participativo local.',
  },
  {
    id: 'mission-water',
    title: 'Acceso Seguro a Agua Potable',
    context: 'Tras inundaciones estacionales, una región enfrenta contaminación bacteriana y presencia de sedimentos en sus pozos.',
    challenge: 'Combina el principio físico-químico, la validación experimental y el dispositivo adecuado para purificar agua sin electricidad.',
    optimalIds: ['sci-nanopore', 'res-double-blind', 'tech-graphene-filter'],
    viableIds: ['res-kinetics', 'res-field-pilot'],
    optimalExplanation:
      'La ósmosis selectiva en nanoporos retiene patógenos; un estudio controlado con muestras pareadas confirma la eliminación real de bacterias; y el cartucho de grafeno lleva esa solución a cada hogar sin red eléctrica.',
    realWorldImpact: 'Filtros basados en membranas de carbono permiten potabilizar miles de litros por familia a bajo costo.',
  },
  {
    id: 'mission-drought',
    title: 'Alerta Temprana contra Sequías',
    context: 'Pequeños productores pierden cosechas porque detectan el estrés hídrico del suelo cuando las plantas ya están dañadas.',
    challenge: 'Une física de la luz, investigación empírica y tecnología conectada para anticipar la sequía con semanas de margen.',
    optimalIds: ['sci-remote-reflectance', 'res-longitudinal', 'tech-satellite-iot'],
    viableIds: ['res-field-pilot', 'sci-bayesian'],
    optimalExplanation:
      'La espectroscopia de reflectancia revela cambios invisibles al ojo humano en las hojas; el muestreo multiescala calibra los datos del satélite con el suelo real; y los sensores IoT entregan alertas oportunas.',
    realWorldImpact: 'El monitoreo satelital combinado con sensores locales reduce hasta un 30% el desperdicio de agua de riego.',
  },
  {
    id: 'mission-vaccine',
    title: 'Salud Sin Cadena de Frío',
    context: 'Vacunas esenciales pierden efectividad cuando fallan los refrigeradores durante trayectos largos en zonas cálidas.',
    challenge: 'Selecciona la base molecular, el protocolo de estabilidad y la tecnología farmacéutica para lograr dosis resistentes.',
    optimalIds: ['sci-thermo-protein', 'res-stress-assay', 'tech-lyophilized'],
    viableIds: ['res-double-blind', 'sci-enzymes'],
    optimalExplanation:
      'Comprender el plegamiento proteico permite proteger las moléculas frente al calor; las pruebas de estrés acelerado miden su vida útil real; y la encapsulación liofilizada habilita su transporte seguro.',
    realWorldImpact: 'Las formulaciones termoestables amplían la cobertura médica en regiones con infraestructura eléctrica limitada.',
  },
  {
    id: 'mission-plastic',
    title: 'Economía Circular para Plásticos',
    context: 'Miles de toneladas de envases PET terminan en vertederos porque el reciclaje mecánico degrada la calidad del plástico.',
    challenge: 'Integra biología molecular, análisis químico y diseño de planta para descomponer y reutilizar plásticos sin residuos tóxicos.',
    optimalIds: ['sci-enzymes', 'res-kinetics', 'tech-bioreactor'],
    viableIds: ['sci-nanopore', 'res-double-blind'],
    optimalExplanation:
      'La catálisis enzimática rompe enlaces del polímero de forma selectiva; la cinética y el análisis de residuos comprueban su inocuidad; y el biorreactor de flujo continuo permite operar a escala industrial.',
    realWorldImpact: 'Plantas piloto enzimáticas ya recuperan PET de grado alimenticio a partir de residuos mezclados.',
  },
  {
    id: 'mission-medical-ai',
    title: 'Diagnóstico Asistido Responsable',
    context: 'Un centro de salud rural recibe cientos de estudios diarios y necesita priorizar casos urgentes sin cometer errores por sesgo.',
    challenge: 'Equilibra matemática, auditoría científica y software transparente para ayudar al equipo médico con seguridad.',
    optimalIds: ['sci-bayesian', 'res-bias-audit', 'tech-explainable-ai'],
    viableIds: ['res-double-blind', 'tech-satellite-iot'],
    optimalExplanation:
      'La inferencia probabilística cuantifica la incertidumbre clínica; la auditoría de sesgos evita fallos en poblaciones subrepresentadas; y la IA explicable permite que el profesional valide cada recomendación.',
    realWorldImpact: 'Los sistemas explicables aumentan la confianza médica y reducen los tiempos de triaje en hospitales saturados.',
  },
];

// CUADERNILLO INTERACTIVO DATA
export interface WorkbookQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface BiasCase {
  id: string;
  title: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ScienceTechBridgeItem {
  id: string;
  scienceDiscovery: string;
  yearAndAuthor: string;
  techOptions: string[];
  correctTechIndex: number;
  bridgeExplanation: string;
}

export const WORKBOOK_CHAPTER_1_QUIZ: WorkbookQuizItem[] = [
  {
    id: 'q1-falsabilidad',
    question: '¿Qué convierte a una afirmación en una hipótesis científica sólida?',
    options: [
      'Que sea muy compleja y use palabras técnicas difíciles',
      'Que pueda ponerse a prueba y exista una observación capaz de refutarla',
      'Que haya sido repetida muchas veces en redes sociales',
    ],
    correctIndex: 1,
    feedback: 'Exacto: la falsabilidad es el corazón del método científico. Si una idea no puede contrastarse con la realidad, no es ciencia.',
  },
  {
    id: 'q2-diferencia',
    question: '¿Cómo se relacionan Ciencia, Investigación y Tecnología?',
    options: [
      'Son exactamente lo mismo, solo cambian según quién las financie',
      'La tecnología siempre ocurre primero y luego la ciencia la justifica',
      'La ciencia busca comprender, la investigación valida con método y la tecnología crea soluciones útiles',
    ],
    correctIndex: 2,
    feedback: 'Correcto: forman un ciclo vivo donde las herramientas tecnológicas también abren nuevas preguntas científicas (como el telescopio o el microscopio).',
  },
];

export const HYPOTHESIS_TEMPLATES = [
  {
    id: 'hyp-plantas',
    phenomenon: 'Crecimiento de plántulas urbanas',
    independentVar: 'Horas diarias de luz azul LED (4h vs 12h)',
    dependentVar: 'Altura del tallo en centímetros tras 14 días',
    controlNote: 'Misma tierra, misma cantidad de agua y temperatura constante (22 °C).',
    sampleHypothesis:
      'Si exponemos las plántulas a 12 horas de luz azul LED manteniendo constante el riego y la temperatura, entonces crecerán al menos un 25 % más rápido que las expuestas solo a 4 horas.',
  },
  {
    id: 'hyp-estudio',
    phenomenon: 'Retención de conceptos científicos en clase',
    independentVar: 'Uso de simulaciones interactivas frente a lectura pasiva',
    dependentVar: 'Porcentaje de aciertos en problemas aplicados una semana después',
    controlNote: 'Mismo temario, misma duración de sesión (30 min) y grupos equivalentes.',
    sampleHypothesis:
      'Si los estudiantes manipulan una simulación interactiva durante 30 minutos en lugar de leer solo texto plano, entonces resolverán un mayor porcentaje de casos prácticos tras 7 días.',
  },
  {
    id: 'hyp-panel',
    phenomenon: 'Rendimiento de paneles solares escolares',
    independentVar: 'Frecuencia de limpieza del polvo superficial (semanal vs mensual)',
    dependentVar: 'Potencia eléctrica generada en vatios al mediodía',
    controlNote: 'Mismo ángulo de inclinación (30°) y radiación solar medida con piranómetro.',
    sampleHypothesis:
      'Si limpiamos semanalmente los paneles solares escolares en zonas secas, entonces mantendrán al menos un 15 % más de potencia pico al mediodía frente a los limpiados mensualmente.',
  },
];

export const WORKBOOK_BIAS_CASES: BiasCase[] = [
  {
    id: 'bias-app',
    title: 'Caso A: La encuesta del laboratorio escolar',
    scenario:
      'Un equipo quiere saber si los jóvenes de su ciudad usan transporte público para ir a estudiar. Publican una encuesta solo en el grupo de ciclistas del campus y concluyen que el 82 % prefiere la bicicleta.',
    question: '¿Qué falla metodológica invalida esta conclusión?',
    options: [
      'Sesgo de muestreo: preguntaron únicamente a un grupo que ya usa bicicleta',
      'Falta de tecnología satelital para rastrear bicicletas',
      'Error en el cálculo de porcentajes simples',
    ],
    correctIndex: 0,
    explanation: 'Cuando la muestra no representa a toda la población objetivo, los resultados reflejan el hábito del subgrupo elegido y no de la ciudad.',
  },
  {
    id: 'bias-fertilizer',
    title: 'Caso B: El experimento sin grupo de control',
    scenario:
      'Una investigadora aplica un nuevo biofertilizante a todo su huerto en primavera. Como las plantas crecen mucho en mayo, afirma que el producto duplica el rendimiento.',
    question: '¿Qué elemento clave faltó en el diseño experimental?',
    options: [
      'Cambiar el color de las macetas',
      'Un grupo de control sin biofertilizante bajo la misma lluvia y sol de primavera',
      'Usar un microscopio electrónico para ver las hojas',
    ],
    correctIndex: 1,
    explanation: 'Sin un grupo de control simultáneo, no es posible separar el efecto del biofertilizante del aumento natural de luz y lluvias primaverales.',
  },
];

export const WORKBOOK_BRIDGE_ITEMS: ScienceTechBridgeItem[] = [
  {
    id: 'bridge-em',
    scienceDiscovery: 'Inducción electromagnética (campos magnéticos variables generan corriente)',
    yearAndAuthor: 'Michael Faraday, 1831',
    techOptions: ['Generadores eléctricos y carga inalámbrica', 'Antibióticos de amplio espectro', 'Impresión tipográfica móvil'],
    correctTechIndex: 0,
    bridgeExplanation: 'La curiosidad pura de Faraday sobre imanes y bobinas dio origen a casi toda la generación eléctrica moderna.',
  },
  {
    id: 'bridge-crispr',
    scienceDiscovery: 'Sistema inmune bacteriano CRISPR para reconocer ADN viral',
    yearAndAuthor: 'Mojica, Charpentier y Doudna (1993–2012)',
    techOptions: ['Motores de combustión interna', 'Edición genética precisa para terapias y cultivos resistentes', 'Redes de fibra óptica submarina'],
    correctTechIndex: 1,
    bridgeExplanation: 'Lo que comenzó estudiando bacterias en salinas terminó convirtiéndose en una de las herramientas biotecnológicas más transformadoras del siglo XXI.',
  },
  {
    id: 'bridge-relativity',
    scienceDiscovery: 'Dilatación temporal gravitatoria y relatividad',
    yearAndAuthor: 'Albert Einstein, 1905–1915',
    techOptions: ['Navegación GPS de precisión en teléfonos', 'Pasteurización de alimentos', 'Hormigón armado'],
    correctTechIndex: 0,
    bridgeExplanation: 'Sin corregir el desfase de relojes atómicos predicho por la relatividad, el GPS acumularía kilómetros de error cada día.',
  },
];

// GUÍA DE PRESENTACIÓN (TARJETAS DE CHARLA PARA EXPONER)
export interface PresenterCard {
  id: string;
  step: string;
  duration: string;
  title: string;
  coreIdea: string;
  speakerScript: string;
  audiencePrompt: string;
  actionLabel: string;
  targetTab: 'juego' | 'cuadernillo' | 'laboratorio';
  missionIndex?: number;
}

export const PRESENTER_CARDS: PresenterCard[] = [
  {
    id: 'pres-1',
    step: 'Bloque 01',
    duration: '3 min',
    title: 'Romper el mito del laboratorio solitario',
    coreIdea: 'La ciencia no es memorizar fórmulas: es aprender a hacer mejores preguntas sobre el mundo real.',
    speakerScript:
      'Pregunta al público qué objeto tecnológico tiene en el bolsillo ahora mismo. Explica que detrás de esa pantalla hay física cuántica (ciencia), miles de pruebas de materiales (investigación) e ingeniería miniaturizada (tecnología).',
    audiencePrompt: '«¿Qué problema cotidiano de nuestra comunidad creen que necesitaría más investigación antes de construir una solución tecnológica?»',
    actionLabel: 'Probar en el Simulador Solar',
    targetTab: 'laboratorio',
  },
  {
    id: 'pres-2',
    step: 'Bloque 02',
    duration: '6 min',
    title: 'Dinámica en vivo: El Desafío de los 3 Pilares',
    coreIdea: 'Cuando falta uno de los tres pilares —ciencia, investigación o tecnología—, la innovación fracasa o pierde propósito.',
    speakerScript:
      'Proyecta una misión del juego en pantalla grande. Divide al grupo en tres voces: quienes defienden el Principio Científico, quienes exigen Evidencia de Investigación y quienes diseñan la Tecnología. Voten juntos las 3 cartas antes de confirmar.',
    audiencePrompt: '«¿Qué pasaría si construimos un filtro de agua (tecnología) sin hacer pruebas controladas (investigación)?»',
    actionLabel: 'Abrir Misión en el Juego',
    targetTab: 'juego',
    missionIndex: 1,
  },
  {
    id: 'pres-3',
    step: 'Bloque 03',
    duration: '5 min',
    title: 'Manos a la obra con el Cuadernillo de Campo',
    coreIdea: 'Pasar de espectador a investigador formulando una hipótesis propia y detectando sesgos.',
    speakerScript:
      'Invita a los participantes a abrir el Capítulo 1 y 2 del Cuadernillo (o imprimir la hoja de trabajo). Pídeles elegir un fenómeno cercano y construir su propia hipótesis verificable en parejas.',
    audiencePrompt: '«Si tu hipótesis resulta falsa al experimentar, ¿fracasó la investigación o descubrimos algo valioso?»',
    actionLabel: 'Ir al Cuadernillo Interactivo',
    targetTab: 'cuadernillo',
  },
  {
    id: 'pres-4',
    step: 'Bloque 04',
    duration: '4 min',
    title: 'Ciencia básica hoy, tecnología mañana',
    coreIdea: 'Los grandes saltos tecnológicos nacen de investigaciones curiosas que al principio parecían no tener uso práctico.',
    speakerScript:
      'Usa el Simulador de Ecosistema en el Laboratorio para mover la inversión en Ciencia Básica y mostrar cómo los resultados tardan en madurar pero multiplican la innovación futura. Cierra conectando la ética y el impacto social.',
    audiencePrompt: '«¿Qué tecnología actual debería auditarse con mayor rigor científico antes de expandirse?»',
    actionLabel: 'Abrir Simulador de Ecosistema',
    targetTab: 'laboratorio',
  },
];

// FICHAS CON DATOS: "CÓMO GENERAR IDEAS" DE JACK FOSTER
export type FosterCategory = 'Mentalidad' | 'Método (5 pasos)';

export interface JackFosterFicha {
  id: string;
  fichaNumber: string;
  category: FosterCategory;
  phaseLabel: string;
  title: string;
  keyDatum: string;
  summary: string;
  authorPrinciple: string;
  practicalChallenge: string;
}

export const JACK_FOSTER_BOOK_INFO = {
  title: 'Cómo generar ideas',
  originalTitle: 'How to Get Ideas',
  author: 'Jack Foster',
  year: '1996',
  corePremise:
    '«Una idea no es ni más ni menos que una nueva combinación de elementos antiguos.» No depende de un don misterioso, sino de entrenar la mente y seguir un proceso disciplinado.',
};

export const JACK_FOSTER_FICHAS: JackFosterFicha[] = [
  {
    id: 'foster-01',
    fichaNumber: 'Ficha 01',
    category: 'Mentalidad',
    phaseLabel: 'Concepto base',
    title: 'Combinar elementos ya existentes',
    keyDatum: 'Definición central: Idea = Elemento A + Elemento B en un contexto nuevo',
    summary:
      'Foster retoma a James Webb Young para desmontar el mito del genio aislado: nadie crea de la nada; generar ideas consiste en conectar conocimientos previos de maneras inesperadas.',
    authorPrinciple:
      'Cuantos más datos diversos almacenes en tu mente, mayor cantidad de combinaciones originales podrás producir.',
    practicalChallenge:
      'Toma dos campos distintos (ej. botánica + arquitectura) y anota 3 soluciones posibles nacidas de unirlos.',
  },
  {
    id: 'foster-02',
    fichaNumber: 'Ficha 02',
    category: 'Mentalidad',
    phaseLabel: 'Actitud creativa',
    title: 'Divertirse y perder el miedo al error',
    keyDatum: 'Regla psicológica: El juicio prematuro bloquea el 80% de las ideas iniciales',
    summary:
      'El temor a parecer ridículo frena el pensamiento divergente. Foster propone abordar los problemas científicos y comerciales con sentido lúdico y curiosidad infantil.',
    authorPrinciple:
      'Es más fácil domesticar una idea descabellada que darle vida a una idea aburrida.',
    practicalChallenge:
      'Propón primero la solución más absurda posible a tu reto; luego pregúntate qué parte útil esconde.',
  },
  {
    id: 'foster-03',
    fichaNumber: 'Ficha 03',
    category: 'Mentalidad',
    phaseLabel: 'Entrenamiento diario',
    title: 'Aumentar tu curiosidad y cambiar de rutina',
    keyDatum: 'Hábito recomendado: Leer y observar fuera de tu especialidad cada semana',
    summary:
      'Si consumes la misma información que todos en tu área, tendrás exactamente las mismas ideas que todos. Cambiar de ruta, conversar con otras disciplinas y anotar observaciones amplía tu repertorio.',
    authorPrinciple:
      'Sé propenso a las ideas: lleva siempre dónde registrar pensamientos fugaces antes de que desaparezcan.',
    practicalChallenge:
      'Anota hoy 3 cosas curiosas de un tema ajeno a tu carrera o materia y busca cómo aplicarlas a tu proyecto.',
  },
  {
    id: 'foster-04',
    fichaNumber: 'Ficha 04',
    category: 'Método (5 pasos)',
    phaseLabel: 'Paso 1 de 5',
    title: 'Definir el problema con precisión',
    keyDatum: 'Impacto metodológico: Un problema mal planteado produce soluciones inútiles',
    summary:
      'Antes de buscar respuestas, reformula el reto en términos simples y concretos. Muchas veces descubrirás que el problema real es distinto al síntoma aparente.',
    authorPrinciple:
      'Si no sabes hacia dónde vas, cualquier camino te alejará de la idea correcta.',
    practicalChallenge:
      'Reescribe tu problema actual comenzando con: «¿De qué manera podríamos lograr que...?».',
  },
  {
    id: 'foster-05',
    fichaNumber: 'Ficha 05',
    category: 'Método (5 pasos)',
    phaseLabel: 'Paso 2 de 5',
    title: 'Reunir toda la información posible',
    keyDatum: 'Dos fuentes clave: Datos específicos del tema + cultura general amplia',
    summary:
      'Investiga a fondo el problema (datos, historia, fallos anteriores, usuarios) y al mismo tiempo aliméntate de referencias visuales, ciencia, arte y vida cotidiana.',
    authorPrinciple:
      'Las ideas no nacen en el vacío: necesitan materia prima abundante y verificada.',
    practicalChallenge:
      'Lista 5 hechos comprobados sobre tu tema y 2 ejemplos de cómo la naturaleza resuelve algo similar.',
  },
  {
    id: 'foster-06',
    fichaNumber: 'Ficha 06',
    category: 'Método (5 pasos)',
    phaseLabel: 'Paso 3 de 5',
    title: 'Buscar la idea activamente (cantidad)',
    keyDatum: 'Meta táctica: Buscar muchas ideas antes de elegir la mejor',
    summary:
      'Trabaja el problema con técnicas activas: invierte supuestos, piensa en imágenes, pregunta «¿qué pasaría si...?» y fuerza tu mente a generar múltiples alternativas sin juzgar todavía.',
    authorPrinciple:
      'La mejor forma de tener una buena idea es tener muchas ideas.',
    practicalChallenge:
      'Haz una lista rápida de 10 posibles soluciones en 5 minutos sin tachar ninguna mientras escribes.',
  },
  {
    id: 'foster-07',
    fichaNumber: 'Ficha 07',
    category: 'Método (5 pasos)',
    phaseLabel: 'Paso 4 de 5',
    title: 'Olvidar el problema (Incubación)',
    keyDatum: 'Fase subconsciente: El cerebro sigue asociando datos en segundo plano',
    summary:
      'Cuando hayas trabajado intensamente y te sientas bloqueado, suelta el problema. Sal a caminar, escucha música o descansa para que el subconsciente conecte piezas sin presión.',
    authorPrinciple:
      'El momento «¡Ajá!» suele aparecer cuando dejas de forzar la mente consciente.',
    practicalChallenge:
      'Tras investigar 25 minutos, toma una pausa breve lejos de pantallas y anota lo primero que surja al volver.',
  },
  {
    id: 'foster-08',
    fichaNumber: 'Ficha 08',
    category: 'Método (5 pasos)',
    phaseLabel: 'Paso 5 de 5',
    title: 'Poner la idea en práctica',
    keyDatum: 'Criterio final: Una idea sin acción ni validación no transforma nada',
    summary:
      'Selecciona la combinación más prometedora, construye un prototipo sencillo, compártelo para recibir crítica constructiva y ajústalo con evidencia real.',
    authorPrinciple:
      'La creatividad se completa cuando la idea sale del cuaderno y se prueba en el mundo.',
    practicalChallenge:
      'Define el primer experimento o maqueta mínima que puedes construir en menos de 24 horas.',
  },
];

