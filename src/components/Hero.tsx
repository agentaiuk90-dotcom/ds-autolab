import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Ship, Star, Gauge, Cpu, MapPin, Clock, ChevronRight } from 'lucide-react';
import { MStripes } from './Logo';
import { siteData } from '../config/siteData';

export const Hero: React.FC = () => {
  return (
    <section
      id="start"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-carbon-pattern"
    >
      {/* Background atmospheric motorsport glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#00A0DF]/14 blur-[120px]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[360px] w-[520px] rounded-full bg-[#1E2B7B]/18 blur-[130px]" />
        <div className="absolute -bottom-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#E4002B]/14 blur-[120px]" />

        {/* Diagonal motorsport speed lines */}
        <div className="absolute right-[-6%] top-0 bottom-0 hidden lg:flex gap-3 opacity-[0.07] -skew-x-[16deg]">
          <div className="w-16 h-full bg-[#00A0DF]" />
          <div className="w-16 h-full bg-[#1E2B7B]" />
          <div className="w-16 h-full bg-[#E4002B]" />
        </div>

        {/* Subtle technical grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-3 rounded-full border border-[#232838] bg-[#12151E]/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md mb-6"
            >
              <MStripes className="h-3.5 w-7" />
              <span className="tracking-wide uppercase font-tech text-slate-200">
                Biłgoraj • ul. Cegielniana 72
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-black italic uppercase leading-[1.08] tracking-tight text-white"
            >
              Autoelektronika,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A0DF] via-white to-[#E4002B]">
                Tuning ECU/TCU
              </span>{' '}
              &amp; Konwersje USA–Europa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
            >
              Precyzyjna diagnostyka, indywidualne modyfikacje sterowników silnika i skrzyń biegów z
              pomiarem na hamowni drogowej, pełne konwersje aut z USA oraz{' '}
              <span className="text-white font-semibold">kompleksowy import pojazdów z USA i Kanady</span>{' '}
              — wszystko w jednym miejscu w Biłgoraju.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4"
            >
              <a
                href={siteData.contact.phoneHref}
                className="group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] p-[1.5px] shadow-[0_0_30px_rgba(0,160,223,0.22)] transition-all duration-300 hover:shadow-[0_0_38px_rgba(228,0,43,0.32)] active:scale-[0.98]"
              >
                <span className="flex w-full items-center justify-center gap-2.5 rounded-[10.5px] bg-[#0F131D]/90 group-hover:bg-transparent px-6 py-3.5 text-sm sm:text-base font-bold text-white transition-colors duration-300">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Umów wizytę / Wycena</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="#import-usa"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#00A0DF]/50 bg-[#00A0DF]/12 hover:bg-[#00A0DF] px-6 py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-300 active:scale-[0.98]"
              >
                <Ship className="h-4 w-4 sm:h-5 sm:w-5 text-[#00A0DF] group-hover:text-white transition-colors" />
                <span>Import aut z USA i Kanady</span>
              </a>
            </motion.div>

            {/* Quick contact bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400"
            >
              <a
                href={siteData.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00A0DF] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#00A0DF]" />
                <span>{siteData.location.fullAddress}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#E4002B]" />
                <span>{siteData.openingHours.shortSummary}</span>
              </span>
            </motion.div>
          </div>

          {/* Right column: Telemetry / Motorsport Specification Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[#232838] bg-carbon-card p-6 sm:p-7 shadow-2xl overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-m-gradient" />

              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-tech uppercase tracking-[0.2em] text-[#00A0DF] font-bold">
                    DS AutoLab Telemetry
                  </p>
                  <h2 className="font-display text-lg font-extrabold italic uppercase text-white mt-0.5">
                    Zakres Specjalizacji
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Pn–Pt 24h
                </span>
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    label: 'Import z USA i Kanady',
                    detail: 'Zakup, transport, odprawa i konwersja EU',
                    accent: '#00A0DF',
                  },
                  {
                    label: 'Konwersje USA → Europa',
                    detail: 'Menu PL • Mapy • Kierunkowskazy EU',
                    accent: '#1E2B7B',
                  },
                  {
                    label: 'Modyfikacje ECU & TCU',
                    detail: 'Indywidualne strojenie silnika i skrzyni',
                    accent: '#E4002B',
                  },
                  {
                    label: 'Hamownia Drogowa & DPF/EGR',
                    detail: 'Pomiar mocy KM/Nm i serwis spalin',
                    accent: '#00A0DF',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 rounded-xl border border-[#232838]/90 bg-[#090A0F]/75 px-4 py-3 hover:border-slate-600/80 transition-colors"
                  >
                    <span
                      className="h-8 w-1.5 shrink-0 -skew-x-[15deg] rounded-xs"
                      style={{ backgroundColor: item.accent }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{item.label}</p>
                      <p className="text-xs text-slate-400 truncate">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#232838] flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Bezpośredni kontakt z warsztatem</p>
                  <a
                    href={siteData.contact.phoneHref}
                    className="font-display text-xl font-black italic text-white hover:text-[#00A0DF] transition-colors"
                  >
                    {siteData.contact.phoneDisplay}
                  </a>
                </div>
                <a
                  href={siteData.contact.phoneHref}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00A0DF]/15 border border-[#00A0DF]/40 text-[#00A0DF] hover:bg-[#00A0DF] hover:text-white transition-colors"
                  aria-label="Zadzwoń do DS AutoLab"
                >
                  <Phone className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights strip under Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <a
            href={siteData.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-[#232838] bg-carbon-card px-5 py-4 hover:border-[#00A0DF]/60 transition-all"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 border border-amber-400/25 text-amber-400">
              <Star className="h-6 w-6 fill-amber-400" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-white group-hover:text-[#00A0DF] transition-colors">
                Ocena Google {siteData.rating.score}/{siteData.rating.maxScore} ★
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                Na podstawie {siteData.rating.reviewCount} zweryfikowanych opinii
              </p>
            </div>
          </a>

          <a
            href="#hamownia"
            className="group flex items-center gap-4 rounded-xl border border-[#232838] bg-carbon-card px-5 py-4 hover:border-[#E4002B]/60 transition-all"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E4002B]/12 border border-[#E4002B]/30 text-[#E4002B]">
              <Gauge className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-white group-hover:text-[#E4002B] transition-colors">
                Hamownia Drogowa
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                Precyzyjne pomiary KM i Nm w realnych warunkach
              </p>
            </div>
          </a>

          <a
            href="#uslugi"
            className="group flex items-center gap-4 rounded-xl border border-[#232838] bg-carbon-card px-5 py-4 hover:border-[#00A0DF]/60 transition-all"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#00A0DF]/12 border border-[#00A0DF]/30 text-[#00A0DF]">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-white group-hover:text-[#00A0DF] transition-colors">
                Zaawansowana Diagnostyka
              </p>
              <p className="text-xs sm:text-sm text-slate-400">
                Autoelektronika, kodowanie i naprawa sterowników
              </p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
