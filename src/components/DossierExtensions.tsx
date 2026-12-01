import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import {
  PERSPECTIVE_VIEWS,
  CONSTRUCTION_PHASES,
  PerspectiveView,
  ConstructionPhase,
} from '../data/skyRiftData';
import { WordsPullUpMultiStyle } from './Animations';

export const DossierExtensions: React.FC = () => {
  // Section 02: Architectural Anatomy State
  const [activeView, setActiveView] = useState<PerspectiveView>(
    PERSPECTIVE_VIEWS[0]
  );

  // Section 04: Construction Phases State
  const [activePhase, setActivePhase] = useState<ConstructionPhase>(
    CONSTRUCTION_PHASES[0]
  );

  // Section 05: Interactive Configurator State
  const [selectedSpan, setSelectedSpan] = useState<'800' | '1180' | '1800'>(
    '1180'
  );
  const [selectedGlass, setSelectedGlass] = useState<
    'tempered' | 'pdlc' | 'stanag'
  >('pdlc');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'elevator',
    'helipad',
    'hydro',
  ]);

  // Direct Private Desk Form State
  const [principalName, setPrincipalName] = useState('');
  const [channel, setChannel] = useState('Signal / Защищенный чат');
  const [contactId, setContactId] = useState('');
  const [requestNotes, setRequestNotes] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Budget calculation logic based on selections
  const spanCosts = {
    '800': {
      label: '800 м² (Пролет 48 м)',
      bridgeMln: 310,
      months: 20,
    },
    '1180': {
      label: '1 180 м² (Эталон досье — 68 м)',
      bridgeMln: 419,
      months: 24,
    },
    '1800': {
      label: '1 800 м² (Гранд-мост 95 м)',
      bridgeMln: 640,
      months: 28,
    },
  };

  const glassCosts = {
    tempered: {
      code: 'TEMPERED PRO',
      title: 'Акустический триплекс',
      desc: 'Стеклянный пол 60 мм + энергосбережение',
      costMln: 340,
    },
    pdlc: {
      code: 'STEALTH PDLC (ЭТАЛОН)',
      title: 'Смарт-затемнение + Броня',
      desc: 'Мгновенная матовость пола и стен + класс BR4',
      costMln: 446,
    },
    stanag: {
      code: 'NATO STANAG LEVEL',
      title: 'Баллистический щит BR6',
      desc: 'Сапфировый слой + защита от тепловизоров',
      costMln: 590,
    },
  };

  const modulesList = [
    {
      id: 'elevator',
      title: '54-метровая стеклянная шахта лифта + Пирс с каноэ',
      desc: 'Скоростной спуск к руслу реки и лодочная станция',
      costMln: 265,
    },
    {
      id: 'helipad',
      title: 'Консольный вертодром H1 + Карпорт на 3 авто',
      desc: 'Подогрев посадочной плиты, заправочный модуль Jet A-1',
      costMln: 180,
    },
    {
      id: 'hydro',
      title: 'Скрытая речная Микро-ГЭС (180 кВт) + Геотермия',
      desc: 'Полный отказ от внешних электросетей + буфер 420 кВт·ч',
      costMln: 180,
    },
    {
      id: 'bunker',
      title: 'Скальный автономный бункер в правом береге',
      desc: 'Гермодвери, ФВУ замкнутого цикла, запас на 365 суток',
      costMln: 290,
    },
  ];

  const toggleModule = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bridgeCost = spanCosts[selectedSpan].bridgeMln;
  const glassCost = glassCosts[selectedGlass].costMln;
  const elevatorCost = selectedModules.includes('elevator') ? 265 : 0;
  const infraCost = modulesList
    .filter((m) => m.id !== 'elevator' && selectedModules.includes(m.id))
    .reduce((acc, m) => acc + m.costMln, 0);

  const totalMlnRub = bridgeCost + glassCost + elevatorCost + infraCost;
  const totalRubFormatted = (totalMlnRub * 1_000_000).toLocaleString('ru-RU');
  const approxUsdMln = (totalMlnRub / 91.97).toFixed(1);

  const handleIncludeSpecInRequest = () => {
    const chosenMods = modulesList
      .filter((m) => selectedModules.includes(m.id))
      .map((m) => m.title)
      .join('; ');
    const summaryText = `Спецификация SKY RIFT: ${spanCosts[selectedSpan].label} | Остекление: ${glassCosts[selectedGlass].code} | Модули: ${chosenMods || 'Базовый контур'} | Бюджет: ${totalRubFormatted} ₽ (≈ $${approxUsdMln}M USD).`;
    setRequestNotes(summaryText);
    const el = document.getElementById('private-desk');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!principalName.trim() || !contactId.trim()) {
      setFormError(
        'Укажите псевдоним/имя принципала и контактный идентификатор для шифрованной связи.'
      );
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div className="bg-black text-[#E1E0CC]">
      {/* 02 · ARCHITECTURAL ANATOMY OF THE RESIDENCE */}
      <section id="anatomy" className="px-4 md:px-6 py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-3">
              02 · АРХИТЕКТУРНАЯ АНАТОМИЯ РЕЗИДЕНЦИИ (ПО МАТЕРИАЛАМ ДОСЬЕ)
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight mb-4">
              <WordsPullUpMultiStyle
                justify="start"
                segments={[
                  { text: 'Три измерения проекта', className: 'font-normal' },
                  {
                    text: 'SKY RIFT.',
                    className: 'italic font-serif font-normal text-primary',
                  },
                ]}
              />
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Переключайте разделы досье ниже, чтобы детально изучить инженерное
              устройство и спецификацию материалов каждого из трех ракурсов резиденции.
            </p>
          </div>

          {/* 3 Interactive Perspective Switcher Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
            {PERSPECTIVE_VIEWS.map((view) => {
              const isSelected = activeView.id === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveView(view)}
                  className={`text-left p-5 rounded-2xl transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#212121] border-primary/60'
                      : 'bg-[#101010] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-primary/80 mb-2">
                    <span>{view.tag}</span>
                    <span className="text-primary font-semibold">
                      [{view.badge}]
                    </span>
                  </div>
                  <p
                    className="text-sm sm:text-base font-medium leading-snug"
                    style={{ color: '#E1E0CC' }}
                  >
                    {view.shortTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Perspective Dossier Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#101010] rounded-2xl md:rounded-[2rem] border border-white/10 p-6 sm:p-10 md:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Left 7 Cols: Narrative + 4 Highlights */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-primary block mb-2">
                      {activeView.fullHeader}
                    </span>
                    <h3
                      className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight mb-4"
                      style={{ color: '#E1E0CC' }}
                    >
                      {activeView.headline}
                    </h3>
                    <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed">
                      {activeView.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {activeView.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-[#181818] rounded-xl p-4 border border-white/5"
                      >
                        <h4
                          className="text-xs sm:text-sm font-semibold mb-1.5"
                          style={{ color: '#E1E0CC' }}
                        >
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right 5 Cols: Visual Frame + Premium Material Schedule */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-[#181818] rounded-2xl overflow-hidden border border-white/10">
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                    <img
                      src={activeView.imageUrl}
                      alt={activeView.headline}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (!e.currentTarget.src.includes('/public/')) {
                          e.currentTarget.src = activeView.fallbackImageUrl;
                        }
                      }}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-widest text-primary">
                      <span>{activeView.blueprintCode}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-xs uppercase tracking-wider text-primary block mb-3">
                      Ведомость премиальных материалов узла:
                    </span>
                    <ul className="space-y-2.5">
                      {activeView.materials.map((mat, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-300"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 03 · INCOGNITO PROTOCOL & AUTONOMOUS LIFE SUPPORT */}
      <section
        id="stealth"
        className="relative px-4 md:px-6 py-20 md:py-28 border-t border-white/10 overflow-hidden"
      >
        <div className="bg-noise absolute inset-0 opacity-[0.12] pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-3">
              03 · ПРОТОКОЛ «ИНКОГНИТО» И АВТОНОМНОЕ ЖИЗНЕОБЕСПЕЧЕНИЕ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight mb-4">
              Архитектура-невидимка: как работает режим закрытого периметра.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed">
              Проект SKY RIFT разработан для владельцев, ценящих абсолютную
              недосягаемость. Объект не подключен ни к одной внешней муниципальной
              сети, не отображается на коммерческих спутниковых картах в высоком
              разрешении и оснащен многоконтурной защитой.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                index: 'STEALTH · 01',
                title: 'Закрытая воздушная и авто-логистика',
                desc: 'Собственная консольная вертолетная площадка H1 над обрывом принимает тяжелые двухдвигательные борта (Airbus ACH135 / Agusta). Подъезд для коллекционных спорткаров проходит через 1,8-километровый частный лесной серпантин с подземным биометрическим шлюзом.',
              },
              {
                index: 'STEALTH · 02',
                title: 'Скрытая деривационная Микро-ГЭС 180 кВт',
                desc: 'В скальном массиве у основания водопада интегрирована бесшумная гидротурбина, использующая естественный перепад высот горной реки. В паре с твердотельным накопителем на 420 кВт·ч она обеспечивает бесконечную чистую энергию 365 дней в году.',
              },
              {
                index: 'STEALTH · 03',
                title: 'Подавление тепловой и оптической сигнатуры',
                desc: 'Матовый угольный металл и сланцевая кровля поглощают до 94% бликов. Отработанный теплый воздух вентиляции и дымохода камина охлаждается через водяной теплообменник реки перед выбросом, делая дом малозаметным для ИК-камер.',
              },
              {
                index: 'STEALTH · 04',
                title: 'Купол Анти-БПЛА и сейсмопериметр',
                desc: 'В коньке двускатной крыши скрыты пассивные пеленгаторы радиочастот и система перехвата коммерческих дронов в радиусе 3 км. Тропы вокруг ущелья контролируются скрытыми геофонными сейсмодатчиками в грунте.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#212121] rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-primary block mb-3">
                    {item.index}
                  </span>
                  <h3
                    className="text-lg font-semibold mb-3 leading-snug"
                    style={{ color: '#E1E0CC' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-white/10 text-[11px] text-primary/70 uppercase tracking-wider">
                  АВТОНОМНЫЙ КОНТУР · 365/24/7
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · HIGH-ALTITUDE CONSTRUCTION IN STEALTH MODE */}
      <section className="px-4 md:px-6 py-20 md:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-3">
              04 · ПРОИЗВОДСТВО ВЫСОТНЫХ РАБОТ В РЕЖИМЕ СЕКРЕТНОСТИ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight mb-4">
              Как возводится мост над каньоном без вырубки векового леса.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed">
              Все подрядные бригады работают вахтовым методом по закрытому
              протоколу «Слепой контур» (без доступа к геолокации и мобильной
              связи). Монтаж металлоконструкций ведется с помощью канатных кранов
              (кабель-кранов), натянутых между берегами ущелья, и тяжелых
              транспортных вертолетов.
            </p>
          </div>

          {/* 5 Phase Selector Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mb-8">
            {CONSTRUCTION_PHASES.map((p) => {
              const isSelected = activePhase.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePhase(p)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-black border-primary'
                      : 'bg-[#101010] text-[#E1E0CC] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider mb-1 tabular-nums">
                    <span>{p.phase}</span>
                    <span className={isSelected ? 'text-black/80' : 'text-primary/70'}>
                      {p.months}
                    </span>
                  </div>
                  <p
                    className={`text-xs font-medium leading-snug ${
                      isSelected ? 'text-black' : 'text-gray-300'
                    }`}
                  >
                    {p.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Phase Details Card */}
          <div className="bg-[#101010] rounded-2xl border border-white/10 p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="text-xs uppercase tracking-widest text-primary block mb-2 tabular-nums">
                  {activePhase.phase} · {activePhase.months}
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold mb-3"
                  style={{ color: '#E1E0CC' }}
                >
                  {activePhase.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {activePhase.summary}
                </p>
              </div>

              <div className="lg:col-span-7 bg-[#181818] rounded-xl p-6 border border-white/10">
                <span className="text-xs uppercase tracking-wider text-primary block mb-4">
                  Закрытый регламент инженерных работ:
                </span>
                <div className="space-y-4">
                  {activePhase.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 pb-3 border-b border-white/5 last:border-none last:pb-0"
                    >
                      <span className="text-xs font-mono font-bold text-primary tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · CUSTOM SPECIFICATION & FINANCIAL MODEL CONFIGURATOR */}
      <section
        id="configurator"
        className="px-4 md:px-6 py-20 md:py-28 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-3">
              05 · ИНДИВИДУАЛЬНАЯ СПЕЦИФИКАЦИЯ И ФИНАНСОВАЯ МОДЕЛЬ
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight mb-4">
              Конфигуратор закрытой сборки SKY RIFT.
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-gray-400">
              Адаптируйте проект под параметры вашего каньона или горного ущелья:
              выберите длину пролета моста, уровень бронезащиты остекления и состав
              автономных систем.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Interactive Configuration Controls */}
            <div className="lg:col-span-7 space-y-8 bg-[#101010] p-6 sm:p-8 rounded-2xl border border-white/10">
              {/* 1. Span & Area */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs sm:text-sm font-semibold text-[#E1E0CC]">
                    1. Пролет моста и общая площадь резиденции
                  </span>
                  <span className="text-xs text-primary tabular-nums">
                    {spanCosts[selectedSpan].label}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['800', '1180', '1800'] as const).map((key) => {
                    const active = selectedSpan === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedSpan(key)}
                        className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                          active
                            ? 'bg-primary text-black border-primary font-semibold'
                            : 'bg-[#181818] text-gray-300 border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs tabular-nums">
                          {spanCosts[key].label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Glazing Specification */}
              <div>
                <span className="text-xs sm:text-sm font-semibold text-[#E1E0CC] block mb-3">
                  2. Спецификация остекления и прозрачного пола над водопадом
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['tempered', 'pdlc', 'stanag'] as const).map((gKey) => {
                    const item = glassCosts[gKey];
                    const active = selectedGlass === gKey;
                    return (
                      <button
                        key={gKey}
                        type="button"
                        onClick={() => setSelectedGlass(gKey)}
                        className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                          active
                            ? 'bg-[#212121] border-primary'
                            : 'bg-[#181818] border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-primary block mb-1">
                            {item.code}
                          </span>
                          <div className="text-xs sm:text-sm font-semibold text-[#E1E0CC] mb-1">
                            {item.title}
                          </div>
                          <p className="text-[11px] text-gray-400 leading-snug">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Special Infrastructure Modules */}
              <div>
                <span className="text-xs sm:text-sm font-semibold text-[#E1E0CC] block mb-3">
                  3. Специальные модули инфраструктуры (по референсам)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {modulesList.map((mod) => {
                    const checked = selectedModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleModule(mod.id)}
                        className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex items-start gap-3 ${
                          checked
                            ? 'bg-[#212121] border-primary/70'
                            : 'bg-[#181818] border-white/10 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                            checked
                              ? 'bg-primary text-black'
                              : 'border border-white/25'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-[#E1E0CC] leading-snug">
                            {mod.title}
                          </div>
                          <p className="text-[11px] text-gray-400 mt-1">
                            {mod.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Classified Budget Estimate Memorandum */}
            <div className="lg:col-span-5 bg-[#212121] p-6 sm:p-8 rounded-2xl border border-white/15 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-primary border-b border-white/10 pb-3 mb-5">
                  <span>CLASSIFIED BUDGET ESTIMATE</span>
                  <span className="tabular-nums">
                    Инвестиционный меморандум · {spanCosts[selectedSpan].months} мес.
                  </span>
                </div>

                <span className="text-xs text-gray-400 block mb-1">
                  Оценка реализации объекта «под ключ» (NDA)
                </span>
                <div
                  className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight my-2"
                  style={{ color: '#E1E0CC' }}
                >
                  {totalRubFormatted} ₽
                </div>
                <p className="text-xs text-primary/80 mb-6 tabular-nums">
                  ≈ ${approxUsdMln}M USD · Включая вертолетную логистику и комплектацию
                </p>

                <div className="space-y-3 border-t border-white/10 pt-5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-400">
                      Стальной мост S460ML, наклонный подкос и анкеры:
                    </span>
                    <span className="font-semibold tabular-nums whitespace-nowrap">
                      {bridgeCost} млн ₽
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-400">
                      Вертикальная шахта лифта 54 м и речной пирс:
                    </span>
                    <span className="font-semibold tabular-nums whitespace-nowrap">
                      {elevatorCost} млн ₽
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-400">
                      Бронестекло, стеклянный пол и интерьеры De Luxe:
                    </span>
                    <span className="font-semibold tabular-nums whitespace-nowrap">
                      {glassCost} млн ₽
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-gray-400">
                      Микро-ГЭС, вертодром, карпорт и спецсистемы:
                    </span>
                    <span className="font-semibold tabular-nums whitespace-nowrap">
                      {infraCost} млн ₽
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleIncludeSpecInRequest}
                className="mt-8 w-full group inline-flex items-center justify-between bg-primary text-black rounded-full pl-6 pr-2 py-2 font-semibold text-xs sm:text-sm cursor-pointer transition-transform active:scale-[0.99]"
              >
                <span>Включить спецификацию в закрытый запрос</span>
                <span className="bg-black text-[#E1E0CC] rounded-full w-9 h-9 flex items-center justify-center transition-transform group-hover:scale-105">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT PRIVATE DESK · ENCRYPTED BRIEFING FORM */}
      <section
        id="private-desk"
        className="px-4 md:px-6 py-20 md:py-28 border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto bg-[#101010] rounded-2xl md:rounded-[2rem] p-6 sm:p-10 md:p-14 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.22em] mb-3">
                  DIRECT PRIVATE DESK · БЕЗ ПОСРЕДНИКОВ
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-semibold leading-tight mb-4"
                  style={{ color: '#E1E0CC' }}
                >
                  Инициировать закрытый брифинг с Главным архитектором SKY RIFT
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  Мы не публикуем рабочие чертежи в открытом доступе. После краткой
                  верификации вам будет передан зашифрованный архив с полным
                  комплектом АР/КР, геологическими требованиями к каньону или
                  организован вылет частного борта на референсный участок.
                </p>
              </div>

              <ul className="space-y-3 pt-4 border-t border-white/10">
                <li className="flex items-start gap-2.5 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Подписание двустороннего NDA до раскрытия локации заказчика
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-gray-300">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Реализация в горных регионах РФ (Алтай, Кавказ, Карелия) и по
                    всему миру
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              {formSubmitted ? (
                <div className="bg-[#181818] border border-primary/50 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-primary text-black mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#E1E0CC]">
                    Зашифрованный запрос на досье зарегистрирован
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
                    Запрос для принципала <strong className="text-primary">{principalName}</strong>{' '}
                    передан в закрытый департамент SKY RIFT. Связь по каналу{' '}
                    <span className="text-primary">{channel}</span> ({contactId}) будет
                    установлена в течение 2 часов.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-2 rounded-full bg-[#212121] text-xs text-primary border border-white/10 hover:border-primary cursor-pointer"
                  >
                    Скорректировать параметры запроса
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleFormSubmit}
                  className="bg-[#181818] rounded-2xl p-6 sm:p-8 border border-white/10 space-y-4"
                >
                  <div>
                    <label className="block text-xs text-gray-300 mb-1.5">
                      Псевдоним / Имя принципала или Family Office
                    </label>
                    <input
                      type="text"
                      value={principalName}
                      onChange={(e) => setPrincipalName(e.target.value)}
                      placeholder="Например: Принципал К-7 / Воронцов А."
                      className="w-full bg-black/70 border border-white/15 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-gray-600 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-300 mb-1.5">
                        Предпочтительный канал связи
                      </label>
                      <select
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        className="w-full bg-black/70 border border-white/15 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#E1E0CC] focus:outline-none focus:border-primary"
                      >
                        <option value="Signal / Защищенный чат">
                          Signal / Защищенный чат
                        </option>
                        <option value="Telegram Secret Chat">
                          Telegram Secret Chat
                        </option>
                        <option value="Прямой телефон Family Office">
                          Прямой телефон Family Office
                        </option>
                        <option value="ProtonMail PGP">ProtonMail PGP</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-300 mb-1.5">
                        Контактный идентификатор
                      </label>
                      <input
                        type="text"
                        value={contactId}
                        onChange={(e) => setContactId(e.target.value)}
                        placeholder="+7 (999) ... или @handle"
                        className="w-full bg-black/70 border border-white/15 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-gray-600 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-300 mb-1.5">
                      Параметры запроса и спецификация
                    </label>
                    <textarea
                      rows={3}
                      value={requestNotes}
                      onChange={(e) => setRequestNotes(e.target.value)}
                      placeholder="Укажите наличие собственного участка с каньоном/рекой или необходимость закрытого подбора локации..."
                      className="w-full bg-black/70 border border-white/15 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#E1E0CC] placeholder:text-gray-600 focus:outline-none focus:border-primary"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-amber-300">{formError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-primary text-black font-semibold rounded-full py-3 px-6 text-xs sm:text-sm uppercase tracking-wider hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    ОТПРАВИТЬ ЗАШИФРОВАННЫЙ ЗАПРОС НА ДОСЬЕ
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="px-4 md:px-6 py-10 border-t border-white/10 text-center text-[11px] text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-primary/80">
            <span>SKY RIFT · STEALTH DIVISION</span>
            <span aria-hidden="true">·</span>
            <span>CLASSIFIED ARCHITECTURAL DOSSIER</span>
          </div>
          <div>
            КОПИРОВАНИЕ И ПУБЛИКАЦИЯ БЕЗ РАЗРЕШЕНИЯ ПРАВООБЛАДАТЕЛЯ ЗАПРЕЩЕНЫ · 2026
          </div>
        </div>
      </footer>
    </div>
  );
};
