import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from './Animations';

export const HeroSection: React.FC = () => {
  const navItems = [
    { label: 'Схема узлов', href: '#about' },
    { label: 'Конструктив КР', href: '#features' },
    { label: 'Анатомия', href: '#anatomy' },
    { label: 'Инкогнито', href: '#stealth' },
    { label: 'Спецификация', href: '#configurator' },
  ];

  return (
    <section className="h-screen w-full bg-black p-4 md:p-6">
      <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/10">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="./assets/aistudio/IMG_8997__1__a15b7722.MP4" type="video/mp4" />
          <source src="./public/assets/aistudio/IMG_8997__1__a15b7722.MP4" type="video/mp4" />
        </video>

        {/* Fractal Noise Overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Gradient Scrim Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/75 pointer-events-none" />

        {/* Subtle Top Left Status Label */}
        <div className="hidden lg:flex items-center gap-3 absolute top-6 left-8 z-20 text-[11px] tracking-widest uppercase text-primary/70">
          <span>PRISMA ARCHITECTURAL LAB</span>
          <span aria-hidden="true">·</span>
          <span>ДОСЬЕ ОБЪЕКТА: ГОРИЗОНТ ВНЕ РАДАРОВ</span>
        </div>

        {/* Navbar hanging pill from top center */}
        <nav
          aria-label="Основная навигация досье"
          className="absolute top-0 left-1/2 -translate-x-1/2 z-30 bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2.5 md:px-8 md:py-3 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 border-x border-b border-white/10"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[10px] sm:text-xs md:text-sm whitespace-nowrap shrink-0 transition-colors duration-150"
              style={{ color: 'rgba(225, 224, 204, 0.8)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#E1E0CC')}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)')
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Bottom-Aligned Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-8 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            {/* Left 8 columns: Giant Heading */}
            <div className="lg:col-span-8">
              <div className="mb-2 sm:mb-3 flex flex-wrap items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary/80">
                <span>ПРОЛЕТ НАД КАНЬОНОМ 68.0 М</span>
                <span aria-hidden="true">·</span>
                <span>СТАЛЬ S460ML</span>
                <span aria-hidden="true">·</span>
                <span>STEALTH LEVEL 5</span>
              </div>
              <h1
                className="font-medium leading-[0.88] tracking-[-0.04em] select-none"
                style={{ color: '#E1E0CC' }}
              >
                <span className="block text-[14vw] sm:text-[12vw] md:text-[10vw] lg:text-[8.5vw] xl:text-[8vw] leading-[0.86] tracking-[-0.06em]">
                  <WordsPullUp text="SKY RIFT" showAsterisk={true} />
                </span>
                <span className="block mt-2 sm:mt-3 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light tracking-tight text-primary/60 leading-[1.15]">
                  <WordsPullUp text="Горизонт вне радаров" />
                </span>
              </h1>
            </div>

            {/* Right 4 columns: Description + Pill CTA Button */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end space-y-5 pb-1">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.25] max-w-md lg:text-left"
              >
                Сверхсекретная частная резиденция-мост из вороненой конструкционной
                стали, мореного термокедра и бронестекла, перекинутая над диким
                горным ущельем. Создана для абсолютной приватности, полной
                энергетической автономности и недосягаемости.
              </motion.p>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full max-w-md flex items-end justify-between gap-4"
              >
                <a
                  href="#about"
                  className="group inline-flex items-center gap-2 hover:gap-3 bg-primary text-black rounded-full pl-5 pr-1.5 py-1.5 font-medium text-sm sm:text-base transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Открыть досье</span>
                  <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-[#E1E0CC]" />
                  </span>
                </a>

                <a
                  href="#"
                  aria-label="SKY RIFT"
                  className="block rounded-xl overflow-hidden bg-[#141414]/90 border border-white/10 shadow-lg opacity-50 transition-all duration-200 hover:scale-105 hover:opacity-80 shrink-0"
                >
                  <img
                    src="./assets/aistudio/logo_850b0020.PNG"
                    alt="SKY RIFT Logo"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (!e.currentTarget.src.includes('/public/')) {
                        e.currentTarget.src = './public/assets/aistudio/logo_850b0020.PNG';
                      }
                    }}
                    className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain"
                  />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
