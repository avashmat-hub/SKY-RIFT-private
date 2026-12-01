import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { WordsPullUpMultiStyle, ScrollRevealParagraph } from './Animations';
import { TACTICAL_NODES, TacticalNode } from '../data/skyRiftData';

export const AboutSection: React.FC = () => {
  const [activeNode, setActiveNode] = useState<TacticalNode>(TACTICAL_NODES[0]);
  const [expandedPhotoIdx, setExpandedPhotoIdx] = useState<number | null>(null);

  const segments = [
    {
      text: 'SKY RIFT: Горизонт вне радаров —',
      className: 'font-normal',
    },
    {
      text: 'архитектура абсолютной автономии.',
      className: 'italic font-serif font-normal text-[#E1E0CC]',
    },
    {
      text: 'Сталь S460ML, мореный термокедр и пятислойный бронетриплекс над каньоном 68.0 м.',
      className: 'font-normal',
    },
  ];

  const scrollStatement =
    'В отличие от классических консольных домов, SKY RIFT работает по схеме комбинированного шпренгельного моста с массивной наклонной распорной ногой-подкосом 42° и вертикальной 54-метровой башней-пилоном лифта. Это полностью исключает вибрации от горного ветра и паводкового потока реки, обеспечивая недосягаемость объекта вне любых внешних муниципальных сетей.';

  const kpiStats = [
    {
      label: 'Свободный пролет моста',
      value: '68.0 м',
      sub: 'Сталь S460ML + раскосная ферма',
    },
    {
      label: 'Высота лифтовой шахты',
      value: '54.0 м',
      sub: 'Прямой спуск из гостиной к каноэ',
    },
    {
      label: 'Общая площадь комплекса',
      value: '1 180 м²',
      sub: 'Мост + скальный бункер + карпорт',
    },
    {
      label: 'Статус секретности',
      value: 'STEALTH',
      sub: 'ИК-экранирование + подавление шума',
    },
  ];

  return (
    <section id="about" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto bg-[#101010] rounded-2xl md:rounded-[2rem] px-5 sm:px-10 md:px-14 py-12 sm:py-16 md:py-20 border border-white/10">
        {/* Centered Header Block */}
        <div className="text-center">
          <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-5">
            ТАКТИЧЕСКАЯ СХЕМА ОБЪЕКТА · ПРОЛЕТ НАД КАНЬОНОМ 68.0 М
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[0.95] sm:leading-[0.92] tracking-tight"
            style={{ color: '#E1E0CC' }}
          >
            <WordsPullUpMultiStyle segments={segments} justify="center" />
          </h2>

          {/* Scroll-linked Character Opacity Paragraph */}
          <div className="max-w-3xl mx-auto mt-8 sm:mt-10">
            <ScrollRevealParagraph
              text={scrollStatement}
              className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed"
            />
          </div>

          {/* 3 Architectural Interior Visuals Below Header Block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-10 sm:mt-12 text-left relative">
            {[
              {
                src: './assets/aistudio/GaqgRD6Vqxem44oQ3C4tow2RulYP3-gS0_49YRbmdyVX0F9Lcdl3-gcyazAGCayjmKZRWw9eme5Fmxfvl6w0L1Ld_9fcc4136.jpg',
                fallbackSrc: './public/assets/aistudio/GaqgRD6Vqxem44oQ3C4tow2RulYP3-gS0_49YRbmdyVX0F9Lcdl3-gcyazAGCayjmKZRWw9eme5Fmxfvl6w0L1Ld_9fcc4136.jpg',
                tag: 'ИНТЕРЬЕР I · ЦЕНТРАЛЬНЫЙ ПРОЛЕТ',
                title: 'Двусветный салон со стеклянным полом 72 мм',
                meta: 'Высота 6.8 м · Камин из черного колотого сланца',
                nodeIndex: 0,
              },
              {
                src: './assets/aistudio/oww7N_CLnDLMfLvvxdJEs02axHBnLAGKRQPE_2ufwQ_PbfFQQTajtrHvqlOzeHUB5UC7jsNHgl6c8Fwx8ZNdneqp_ffe37b6d.jpg',
                fallbackSrc: './public/assets/aistudio/oww7N_CLnDLMfLvvxdJEs02axHBnLAGKRQPE_2ufwQ_PbfFQQTajtrHvqlOzeHUB5UC7jsNHgl6c8Fwx8ZNdneqp_ffe37b6d.jpg',
                tag: 'ИНТЕРЬЕР II · ПАРЯЩАЯ ПЛАТФОРМА',
                title: 'Мастер-спальня с «невидимым перекрытием»',
                meta: 'Вынос остекления -140 см ниже палубы · Гардероб',
                nodeIndex: 1,
              },
              {
                src: './assets/aistudio/5WWyEqXKZd5RT5JNVaQUXS_4pI1uVemnwrt2Cq9sO4yWJ0kUWRiX-CrYqzt7nm9x0Q8CAH2VGW_9jF69Egd0wBKT_cf9e06a4.jpg',
                fallbackSrc: './public/assets/aistudio/5WWyEqXKZd5RT5JNVaQUXS_4pI1uVemnwrt2Cq9sO4yWJ0kUWRiX-CrYqzt7nm9x0Q8CAH2VGW_9jF69Egd0wBKT_cf9e06a4.jpg',
                tag: 'ИНТЕРЬЕР III · СПА-КОНТУР НАД УЩЕЛЬЕМ',
                title: 'Двусветная термальная зона у водопада',
                meta: 'Монолитная каменная чаша · Травертин и Nero Marquina',
                nodeIndex: 0,
              },
            ].map((item, idx) => {
              const isExpanded = expandedPhotoIdx === idx;
              const transformOriginClass =
                idx === 0
                  ? 'md:origin-left'
                  : idx === 2
                  ? 'md:origin-right'
                  : 'md:origin-center';

              return (
                <div key={idx} className="flex flex-col">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    animate={{
                      scale: isExpanded ? 2 : 1,
                      zIndex: isExpanded ? 50 : 1,
                    }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => {
                      setExpandedPhotoIdx(isExpanded ? null : idx);
                      setActiveNode(TACTICAL_NODES[item.nodeIndex]);
                    }}
                    className={`group relative rounded-2xl overflow-hidden bg-[#181818] border transition-colors duration-300 cursor-zoom-in aspect-[4/5] origin-center ${transformOriginClass} ${
                      isExpanded
                        ? 'border-primary shadow-2xl shadow-black/95 cursor-zoom-out'
                        : 'border-white/10 hover:border-primary/50'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (!e.currentTarget.src.includes('/public/')) {
                          e.currentTarget.src = item.fallbackSrc;
                        }
                      }}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isExpanded ? 'scale-100' : 'group-hover:scale-105'
                      }`}
                    />
                  </motion.div>

                  {/* Caption Below Photo */}
                  <div className="pt-3.5 px-1">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-primary block mb-1">
                      {item.tag}
                    </span>
                    <h3
                      className="text-sm sm:text-base font-semibold leading-snug mb-1"
                      style={{ color: '#E1E0CC' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400">{item.meta}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Tactical Blueprint & Node Decoder [01-06] */}
        <div className="mt-14 sm:mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400 block">
                ИНТЕРАКТИВНЫЙ ЧЕРТЕЖ РАЗРЕЗА УЩЕЛЬЯ
              </span>
              <p className="text-xs sm:text-sm text-primary/80 mt-1">
                Нажмите на маркер [01–06] на чертеже или панели для расшифровки узла
              </p>
            </div>

            {/* 01-06 Interactive Selector Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {TACTICAL_NODES.map((node) => {
                const isSelected = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNode(node)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-black'
                        : 'bg-[#1A1A1A] text-primary/70 hover:text-primary border border-white/10'
                    }`}
                  >
                    [{node.number}] {node.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blueprint Graphic + Node Dossier Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 7 Cols: Interactive SVG Architectural Bridge Elevation */}
            <div className="lg:col-span-7 bg-black/80 rounded-xl border border-white/10 p-4 sm:p-6 relative flex flex-col justify-between min-h-[340px] sm:min-h-[400px]">
              <div className="flex items-center justify-between text-[10px] sm:text-xs text-gray-400 tabular-nums border-b border-white/10 pb-3">
                <span>ЧЕРТЕЖ КР-GEN · ПРОЛЕТ 68.0 М · ВЫСОТА 54.0 М</span>
                <span className="text-primary">АКТИВЕН: [{activeNode.number}]</span>
              </div>

              {/* Technical SVG Diagram */}
              <div className="relative my-auto py-4">
                <svg
                  viewBox="0 0 800 420"
                  className="w-full h-auto select-none"
                  aria-label="Тактическая схема моста SKY RIFT"
                >
                  <defs>
                    <pattern
                      id="tacticalGrid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="rgba(222, 219, 200, 0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>

                  {/* Grid Background */}
                  <rect width="800" height="420" fill="url(#tacticalGrid)" />

                  {/* Left & Right Canyon Basalt Cliffs */}
                  <polygon
                    points="0,80 175,95 215,390 0,390"
                    fill="rgba(222, 219, 200, 0.04)"
                    stroke="rgba(222, 219, 200, 0.25)"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="800,80 615,95 575,390 800,390"
                    fill="rgba(222, 219, 200, 0.04)"
                    stroke="rgba(222, 219, 200, 0.25)"
                    strokeWidth="1.5"
                  />

                  {/* Mountain River & Waterfall at bottom */}
                  <path
                    d="M 215 355 Q 395 345 575 355"
                    fill="none"
                    stroke="rgba(222, 219, 200, 0.35)"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M 350 135 L 350 355 M 370 135 L 370 355 M 390 135 L 390 355"
                    stroke="rgba(222, 219, 200, 0.09)"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />

                  {/* [03] Diagonal 42-deg Strut from Left Basalt Bank to Bridge Center */}
                  <line
                    x1="210"
                    y1="340"
                    x2="375"
                    y2="135"
                    stroke={
                      activeNode.number === '03'
                        ? '#DEDBC8'
                        : 'rgba(222, 219, 200, 0.45)'
                    }
                    strokeWidth={activeNode.number === '03' ? '6' : '4'}
                  />
                  <line
                    x1="222"
                    y1="345"
                    x2="395"
                    y2="135"
                    stroke="rgba(222, 219, 200, 0.25)"
                    strokeWidth="1.5"
                  />

                  {/* [04] 54-Meter Vertical Glass Elevator Tower */}
                  <rect
                    x="498"
                    y="135"
                    width="32"
                    height="220"
                    fill={
                      activeNode.number === '04'
                        ? 'rgba(222, 219, 200, 0.2)'
                        : 'rgba(222, 219, 200, 0.05)'
                    }
                    stroke="#DEDBC8"
                    strokeWidth={activeNode.number === '04' ? '2.5' : '1.5'}
                  />
                  {/* Elevator Horizontal Bracing */}
                  {[165, 195, 225, 255, 285, 315].map((yPos) => (
                    <line
                      key={yPos}
                      x1="498"
                      y1={yPos}
                      x2="530"
                      y2={yPos}
                      stroke="rgba(222, 219, 200, 0.25)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Main 68m Steel Bridge Deck & Gabled Chalet Roof */}
                  <polygon
                    points="145,135 645,135 625,92 385,72 165,92"
                    fill="rgba(16, 16, 16, 0.9)"
                    stroke="#DEDBC8"
                    strokeWidth="2"
                  />

                  {/* [02] Master Bedroom Suspended Lower Glass Cantilever */}
                  <rect
                    x="220"
                    y="105"
                    width="85"
                    height="38"
                    fill={
                      activeNode.number === '02'
                        ? 'rgba(222, 219, 200, 0.25)'
                        : 'rgba(222, 219, 200, 0.08)'
                    }
                    stroke="#DEDBC8"
                    strokeWidth="1.5"
                  />

                  {/* [01] Central Double-Height Salon with Glass Floor */}
                  <rect
                    x="325"
                    y="88"
                    width="145"
                    height="47"
                    fill={
                      activeNode.number === '01'
                        ? 'rgba(222, 219, 200, 0.25)'
                        : 'rgba(222, 219, 200, 0.08)'
                    }
                    stroke="#DEDBC8"
                    strokeWidth="1.5"
                  />

                  {/* [06] Right Bank Cantilever Helipad H1 & Carport */}
                  <polygon
                    points="620,115 745,115 730,135 615,135"
                    fill={
                      activeNode.number === '06'
                        ? 'rgba(222, 219, 200, 0.28)'
                        : 'rgba(222, 219, 200, 0.1)'
                    }
                    stroke="#DEDBC8"
                    strokeWidth="1.5"
                  />

                  {/* [05] River Pier & Micro-Hydro Base */}
                  <rect
                    x="485"
                    y="346"
                    width="65"
                    height="14"
                    fill={
                      activeNode.number === '05'
                        ? 'rgba(222, 219, 200, 0.35)'
                        : 'rgba(222, 219, 200, 0.15)'
                    }
                    stroke="#DEDBC8"
                    strokeWidth="1.5"
                  />

                  {/* Dimension Lines */}
                  <line
                    x1="175"
                    y1="45"
                    x2="615"
                    y2="45"
                    stroke="rgba(222, 219, 200, 0.4)"
                    strokeWidth="1"
                  />
                  <text
                    x="395"
                    y="36"
                    textAnchor="middle"
                    fill="#DEDBC8"
                    fontSize="11"
                    letterSpacing="2"
                  >
                    СВОБОДНЫЙ ПРОЛЕТ МОСТА 68.0 М
                  </text>

                  <line
                    x1="555"
                    y1="135"
                    x2="555"
                    y2="355"
                    stroke="rgba(222, 219, 200, 0.4)"
                    strokeWidth="1"
                  />
                  <text
                    x="568"
                    y="248"
                    fill="#DEDBC8"
                    fontSize="10"
                    letterSpacing="1.5"
                  >
                    54.0 М
                  </text>
                </svg>

                {/* Interactive HTML Pin Markers Overlay */}
                {TACTICAL_NODES.map((node) => {
                  const isCurrent = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node)}
                      style={{
                        left: `${node.coords.x}%`,
                        top: `${node.coords.y}%`,
                      }}
                      aria-label={`Выбрать узел ${node.number} ${node.shortLabel}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded text-[10px] sm:text-xs font-bold tabular-nums transition-all duration-150 cursor-pointer ${
                        isCurrent
                          ? 'bg-primary text-black scale-110 shadow-lg ring-4 ring-primary/30'
                          : 'bg-black/90 text-primary border border-primary/60 hover:bg-primary/20'
                      }`}
                    >
                      [{node.number}]
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 pt-3 border-t border-white/10">
                <span>СТАЛЬ S460ML · БРОНЕСТЕКЛО BR4-S · ТРИПЛЕКС 72 ММ</span>
                <span>42° РАСПОРНЫЙ ВЕКТОР СЖАТИЯ</span>
              </div>
            </div>

            {/* Right 5 Cols: Active Node Detailed Specification Panel */}
            <div className="lg:col-span-5 bg-[#181818] rounded-xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-widest uppercase text-primary/70 border-b border-white/10 pb-3">
                    <span>{activeNode.code}</span>
                    <span className="text-primary font-semibold">
                      {activeNode.clearance}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="text-xl sm:text-2xl font-bold leading-snug"
                      style={{ color: '#E1E0CC' }}
                    >
                      {activeNode.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-primary mt-2 font-medium tabular-nums">
                      {activeNode.metrics}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {activeNode.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] uppercase tracking-wider text-primary/80 block mb-3">
                      Техническая спецификация узла:
                    </span>
                    <ul className="space-y-2.5">
                      {activeNode.specs.map((spec, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <a
                  href={activeNode.targetSection}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-primary hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{activeNode.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 -rotate-45" />
                </a>
                <span className="text-[11px] text-gray-500 tabular-nums">
                  УЗЕЛ {activeNode.number} / 06
                </span>
              </div>
            </div>
          </div>

          {/* 4 Key Architectural Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {kpiStats.map((stat, i) => (
              <div
                key={i}
                className="bg-black/60 border border-white/10 rounded-xl p-5 flex flex-col justify-between"
              >
                <span className="text-xs text-gray-400">{stat.label}</span>
                <div
                  className="text-2xl sm:text-3xl font-bold my-2 tabular-nums tracking-tight"
                  style={{ color: '#E1E0CC' }}
                >
                  {stat.value}
                </div>
                <span className="text-[11px] text-primary/70">{stat.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
