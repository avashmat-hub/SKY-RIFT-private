import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { WordsPullUpMultiStyle } from './Animations';

interface FeatureSpecCardData {
  number: string;
  code: string;
  title: string;
  subtitle: string;
  iconUrl: string;
  metricLabel: string;
  metricValue: string;
  checklist: string[];
  targetHref: string;
}

const FEATURE_CARDS: FeatureSpecCardData[] = [
  {
    number: '01',
    code: 'УЗЕЛ КР-01 · ДИАГОНАЛЬНЫЙ ПОДКОС',
    title: 'Наклонная распорная ферма (42°).',
    subtitle: 'Разгрузка 68-метрового пролета на 64% в чистое осевое сжатие скалы.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85',
    metricLabel: 'Расчетная нагрузка узла',
    metricValue: '2 450 тонн',
    checklist: [
      'Разгрузка пролета на 64%: перевод изгибающего момента в коренной базальт',
      'Мостовая криогенная сталь S460ML с 4-слойной защитой на 100 лет',
      'Гидравлические сейсмодемпферы Taylor Devices (до 9 баллов)',
      'Полное гашение ветровых и паводковых резонансных колебаний',
    ],
    targetHref: '#anatomy',
  },
  {
    number: '02',
    code: 'УЗЕЛ КР-02 · ВЕРТИКАЛЬНАЯ БАШНЯ',
    title: 'Шахта лифта 54 м и пирс.',
    subtitle: '7-секционная остекленная башня в стальном экзоскелете до уреза реки.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85',
    metricLabel: 'Скорость хода кабины',
    metricValue: '3.5 м/с (16 сек)',
    checklist: [
      'Панорамный магнитный лифт на линейном приводе без тросов в поле зрения',
      'Эвакуационная маршевая стальная лестница с теплым контурным светом',
      'Приватный причал из тика со стоянкой для каноэ из красного кедра',
    ],
    targetHref: '#anatomy',
  },
  {
    number: '03',
    code: 'УЗЕЛ КР-03 · ОСТЕКЛЕНИЕ И ПОЛЫ',
    title: 'Стеклянный пол и консоль.',
    subtitle: 'Прозрачная галерея над водопадом и вынос фасада спальни ниже пола.',
    iconUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85',
    metricLabel: 'Класс бронезащиты фасада',
    metricValue: 'BR4-S (72 мм)',
    checklist: [
      'Пятислойный триплекс пола 72 мм (до 1 800 кг/м²) с сапфировым слоем',
      'Узел «Невидимое перекрытие»: вынос стекла на +90 см и -140 см ниже палубы',
      'Режим Smart Privacy (PDLC): мгновенное матовое затемнение за 0.4 секунды',
    ],
    targetHref: '#configurator',
  },
];

export const FeaturesSection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-100px' });

  return (
    <section
      id="features"
      className="relative min-h-screen bg-black px-4 md:px-6 py-20 md:py-28 overflow-hidden flex flex-col justify-center"
    >
      {/* Subtle Fractal Noise Background Overlay */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header with WordsPullUpMultiStyle */}
        <div className="mb-12 md:mb-16 max-w-4xl">
          <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-4">
            01 · ИНЖЕНЕРНЫЙ ПРОРЫВ И КОНСТРУКТИВ (РАЗДЕЛ КР)
          </p>
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight">
              <WordsPullUpMultiStyle
                justify="start"
                segments={[
                  {
                    text: 'Мостовая сталь S460ML, диагональный вектор сжатия и бронестекло.',
                    className: 'text-[#E1E0CC] font-normal',
                  },
                ]}
              />
            </h2>
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-tight">
              <WordsPullUpMultiStyle
                justify="start"
                segments={[
                  {
                    text: 'Шпренгельная схема без вибраций. Создано для вечности.',
                    className: 'text-gray-500 font-normal',
                  },
                ]}
              />
            </p>
          </div>
        </div>

        {/* 4-Column Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[510px] gap-3 sm:gap-2 md:gap-1.5"
        >
          {/* Card 1: Full Video Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={
              isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }
            }
            transition={{
              duration: 0.7,
              delay: 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative rounded-2xl overflow-hidden min-h-[380px] lg:h-full border border-white/10 group"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            >
              <source src="./assets/aistudio/IMG_9405_656dfa0a.MOV" type="video/quicktime" />
              <source src="./assets/aistudio/IMG_9405_656dfa0a.MOV" type="video/mp4" />
              <source src="./public/assets/aistudio/IMG_9405_656dfa0a.MOV" type="video/quicktime" />
              <source src="./public/assets/aistudio/IMG_9405_656dfa0a.MOV" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

            <div className="relative z-10 h-full p-6 flex flex-col justify-between">
              <div className="text-[11px] uppercase tracking-widest text-primary/80">
                ШПРЕНГЕЛЬНЫЙ МОСТ · 68.0 М
              </div>

              <div>
                <p className="text-xs text-primary/80 mb-1.5">
                  Комбинированная силовая схема
                </p>
                <h3
                  className="text-xl sm:text-2xl font-medium tracking-tight"
                  style={{ color: '#E1E0CC' }}
                >
                  Инженерный монолит над бездной.
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Cards 2, 3, 4: Feature Specification Cards */}
          {FEATURE_CARDS.map((card, index) => (
            <motion.div
              key={card.number}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={
                isInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.95, opacity: 0 }
              }
              transition={{
                duration: 0.7,
                delay: (index + 1) * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-[#212121] rounded-2xl p-6 flex flex-col justify-between border border-white/5 hover:border-white/15 transition-colors"
            >
              <div>
                {/* Top Icon + Number Header */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-black/40 border border-white/10 shrink-0 flex items-center justify-center">
                    <img
                      src={card.iconUrl}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs font-mono text-primary/60 tabular-nums">
                    ({card.number})
                  </span>
                </div>

                {/* Kicker & Title */}
                <div className="mb-4">
                  <span className="text-[10px] uppercase tracking-widest text-primary/70 block mb-1">
                    {card.code}
                  </span>
                  <h3
                    className="text-lg sm:text-xl font-semibold tracking-tight"
                    style={{ color: '#E1E0CC' }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>

                {/* Checklist Items with Check icon in text-primary */}
                <ul className="space-y-2.5 mt-4">
                  {card.checklist.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-gray-400 leading-snug"
                    >
                      <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Metric & Learn More Button */}
              <div className="pt-4 mt-5 border-t border-white/10 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-gray-500 block">
                    {card.metricLabel}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-bold tabular-nums"
                    style={{ color: '#E1E0CC' }}
                  >
                    {card.metricValue}
                  </span>
                </div>

                <a
                  href={card.targetHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-[#E1E0CC] transition-colors whitespace-nowrap shrink-0 group"
                >
                  <span>Подробнее</span>
                  <ArrowRight className="w-3.5 h-3.5 -rotate-45 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
