import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Radio, Gauge, Map, Lightbulb, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { conversionComparisons } from '../config/siteData';
import { MStripes } from './Logo';

const itemIcons: Record<string, React.ReactNode> = {
  language: <Languages className="h-5 w-5" />,
  radio: <Radio className="h-5 w-5" />,
  units: <Gauge className="h-5 w-5" />,
  maps: <Map className="h-5 w-5" />,
  lights: <Lightbulb className="h-5 w-5" />,
};

export const ConversionSection: React.FC = () => {
  const [region, setRegion] = useState<'USA' | 'EU'>('EU');
  const isEU = region === 'EU';

  return (
    <section id="konwersje" className="relative py-20 sm:py-28 bg-[#090A0F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Region Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <MStripes className="h-3.5 w-7" />
              <span className="text-xs sm:text-sm font-tech uppercase tracking-[0.2em] text-[#00A0DF] font-bold">
                Konwersja USA → Europa
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tight text-white">
              Pełne Przystosowanie Aut z USA do Standardu EU
            </h2>
            <p className="mt-3 text-slate-400 text-base sm:text-lg">
              Przełącz widok między <span className="text-white font-semibold">USA</span> a{' '}
              <span className="text-white font-semibold">EUROPA</span>, aby zobaczyć dokładnie, co
              zmieniamy w oprogramowaniu i oświetleniu Twojego samochodu.
            </p>
          </div>

          {/* Interactive USA / EUROPA toggle */}
          <div className="inline-flex items-center rounded-xl border border-[#232838] bg-[#12151E] p-1.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setRegion('USA')}
              className={`rounded-lg px-5 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                !isEU
                  ? 'bg-[#E4002B] text-white shadow-[0_0_20px_rgba(228,0,43,0.35)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Specyfikacja USA
            </button>
            <button
              type="button"
              onClick={() => setRegion('EU')}
              className={`rounded-lg px-5 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                isEU
                  ? 'bg-[#00A0DF] text-white shadow-[0_0_20px_rgba(0,160,223,0.35)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Po konwersji EUROPA
            </button>
          </div>
        </div>

        {/* Visual Cluster / Dashboard Preview + Comparison Grid */}
        <div className="mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Live Visual Cockpit & Tail Light Simulator */}
          <div className="lg:col-span-5 rounded-2xl border border-[#232838] bg-carbon-card p-6 flex flex-col justify-between relative overflow-hidden">
            <div
              className={`absolute top-0 inset-x-0 h-1 transition-colors duration-500 ${
                isEU ? 'bg-[#00A0DF]' : 'bg-[#E4002B]'
              }`}
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-tech uppercase tracking-[0.2em] text-slate-400 font-bold">
                  Podgląd Systemu
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    isEU
                      ? 'bg-[#00A0DF]/15 text-[#00A0DF] border border-[#00A0DF]/35'
                      : 'bg-[#E4002B]/15 text-[#ff4d6d] border border-[#E4002B]/35'
                  }`}
                >
                  {isEU ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Standard EU (Zgodny z PL)
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Rynek USA (Wymaga konwersji)
                    </>
                  )}
                </span>
              </div>

              {/* Simulated Instrument Cluster */}
              <div className="mt-5 rounded-xl border border-[#232838] bg-[#090A0F] p-5">
                <div className="flex items-center justify-between text-xs text-slate-500 font-tech uppercase">
                  <span>{isEU ? 'Język: Polski (PL)' : 'Language: English (US)'}</span>
                  <span>{isEU ? 'FM 98.4 MHz • RDS' : 'FM 98.3 MHz • NO RDS'}</span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 text-center">
                  <div className="rounded-lg border border-[#232838] bg-[#12151E]/80 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      {isEU ? 'Prędkość' : 'Speed'}
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={region + '-speed'}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1 font-display text-2xl font-black italic text-white"
                      >
                        {isEU ? '120 km/h' : '75 MPH'}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <div className="rounded-lg border border-[#232838] bg-[#12151E]/80 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      {isEU ? 'Temperatura' : 'Outside Temp'}
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={region + '-temp'}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="mt-1 font-display text-2xl font-black italic text-white"
                      >
                        {isEU ? '21 °C' : '70 °F'}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Turn Signal Visual Simulation */}
                <div className="mt-5 rounded-lg border border-[#232838] bg-[#12151E]/80 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-slate-300">
                      Kierunkowskaz tylny:
                    </span>
                    <span
                      className={`text-xs font-bold uppercase ${
                        isEU ? 'text-amber-400' : 'text-[#E4002B]'
                      }`}
                    >
                      {isEU ? 'Pomarańczowy (EU)' : 'Czerwony (USA)'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <motion.div
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      className={`h-4 flex-1 rounded-sm -skew-x-[16deg] ${
                        isEU
                          ? 'bg-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.85)]'
                          : 'bg-[#E4002B] shadow-[0_0_18px_rgba(228,0,43,0.85)]'
                      }`}
                    />
                    <span className="text-[11px] font-tech uppercase tracking-widest text-slate-500">
                      LAMPA TYLNA
                    </span>
                    <motion.div
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                      className={`h-4 flex-1 rounded-sm skew-x-[16deg] ${
                        isEU
                          ? 'bg-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.85)]'
                          : 'bg-[#E4002B] shadow-[0_0_18px_rgba(228,0,43,0.85)]'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#232838] flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-400">Kompleksowa konwersja w 1 miejscu</span>
              <a
                href="#kontakt"
                className="inline-flex items-center gap-1 font-bold text-[#00A0DF] hover:text-white transition-colors"
              >
                <span>Zapytaj o termin</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: 5-point Conversion Checklist */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-3.5">
            {conversionComparisons.map((item) => (
              <motion.div
                key={item.id}
                layout
                className={`rounded-xl border p-4 sm:p-5 transition-colors duration-300 bg-carbon-card ${
                  isEU ? 'border-[#232838] hover:border-[#00A0DF]/60' : 'border-[#232838] hover:border-[#E4002B]/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isEU
                          ? 'bg-[#00A0DF]/12 border-[#00A0DF]/35 text-[#00A0DF]'
                          : 'bg-[#E4002B]/12 border-[#E4002B]/35 text-[#E4002B]'
                      }`}
                    >
                      {itemIcons[item.id]}
                    </div>
                    <div>
                      <p className="text-xs font-tech uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={`${item.id}-${region}`}
                          initial={{ opacity: 0, x: isEU ? 8 : -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="font-display text-base sm:text-lg font-extrabold text-white mt-0.5"
                        >
                          {isEU ? item.euValue : item.usaValue}
                        </motion.p>
                      </AnimatePresence>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        {isEU ? item.euNote : item.usaNote}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
