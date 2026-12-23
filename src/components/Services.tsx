import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Lightbulb,
  Languages,
  Map,
  Cpu,
  Gauge,
  Wind,
  Ship,
  CheckCircle2,
  Phone,
  SearchCheck,
  FileCheck2,
  Wrench,
  KeyRound,
} from 'lucide-react';
import { serviceCategories, siteData } from '../config/siteData';
import { MStripes } from './Logo';

const serviceIconMap: Record<string, React.ReactNode> = {
  'konwersje-usa-eu': <Globe className="h-5 w-5" />,
  'modyfikacja-oswietlenia': <Lightbulb className="h-5 w-5" />,
  'spolszczenie-menu': <Languages className="h-5 w-5" />,
  'mapy-nawigacji': <Map className="h-5 w-5" />,
  'modyfikacje-sterownikow': <Cpu className="h-5 w-5" />,
  'hamownia-drogowa': <Gauge className="h-5 w-5" />,
  'serwis-fap-dpf-egr': <Wind className="h-5 w-5" />,
  'import-usa-kanada-item': <Ship className="h-6 w-6" />,
};

export const Services: React.FC = () => {
  const electronicsCat = serviceCategories[0];
  const tuningCat = serviceCategories[1];
  const importCat = serviceCategories[2];

  return (
    <section id="uslugi" className="relative py-20 sm:py-28 bg-[#090A0F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 mb-3">
            <MStripes className="h-3.5 w-7" />
            <span className="text-xs sm:text-sm font-tech uppercase tracking-[0.2em] text-[#00A0DF] font-bold">
              Zakres Usług DS AutoLab
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tight text-white">
            Kompleksowa Elektronika, Moc i Import z USA i Kanady
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Łączymy wiedzę z zakresu nowoczesnej elektroniki pojazdowej, indywidualnego strojenia
            ECU/TCU oraz bezpiecznego sprowadzania i konwersji aut z rynku amerykańskiego i
            kanadyjskiego.
          </p>
        </motion.div>

        {/* Category 1: Elektronika Pokładowa & Konwersje USA -> Europa */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#232838]">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold italic uppercase text-white flex items-center gap-3">
                <span className="h-6 w-1.5 -skew-x-[16deg] bg-[#00A0DF]" />
                {electronicsCat.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{electronicsCat.subtitle}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {electronicsCat.items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group relative rounded-2xl border border-[#232838] bg-carbon-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00A0DF]/60 hover:shadow-[0_14px_40px_rgba(0,160,223,0.12)] overflow-hidden"
              >
                {/* Hover M-stripe top highlight */}
                <div className="absolute top-0 inset-x-0 h-[3px] bg-m-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00A0DF]/12 border border-[#00A0DF]/30 text-[#00A0DF] group-hover:bg-[#00A0DF] group-hover:text-white transition-colors duration-300">
                    {serviceIconMap[item.id]}
                  </div>
                  {item.badge && (
                    <span className="rounded-full border border-[#00A0DF]/35 bg-[#00A0DF]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#00A0DF]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h4 className="mt-5 font-display text-lg sm:text-xl font-extrabold text-white group-hover:text-[#00A0DF] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{item.description}</p>

                <ul className="mt-5 pt-4 border-t border-[#232838]/80 space-y-2">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00A0DF]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Category 2: Tuning, Moc & Układy Spalin */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#232838]">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold italic uppercase text-white flex items-center gap-3">
                <span className="h-6 w-1.5 -skew-x-[16deg] bg-[#E4002B]" />
                {tuningCat.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{tuningCat.subtitle}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {tuningCat.items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative rounded-2xl border border-[#232838] bg-carbon-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E4002B]/60 hover:shadow-[0_14px_40px_rgba(228,0,43,0.14)] overflow-hidden flex flex-col"
              >
                <div className="absolute top-0 inset-x-0 h-[3px] bg-m-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4002B]/12 border border-[#E4002B]/30 text-[#E4002B] group-hover:bg-[#E4002B] group-hover:text-white transition-colors duration-300">
                    {serviceIconMap[item.id]}
                  </div>
                  {item.badge && (
                    <span className="rounded-full border border-[#E4002B]/40 bg-[#E4002B]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff4d6d]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h4 className="mt-5 font-display text-lg sm:text-xl font-extrabold text-white group-hover:text-[#ff4d6d] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">{item.description}</p>

                <ul className="mt-5 pt-4 border-t border-[#232838]/80 space-y-2">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E4002B]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Category 3: Import Pojazdów z USA i Kanady */}
        <motion.div
          id="import-usa"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-16 relative rounded-2xl border border-[#00A0DF]/40 bg-carbon-card p-6 sm:p-8 lg:p-10 overflow-hidden shadow-[0_12px_45px_rgba(0,160,223,0.12)]"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-m-gradient" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[#00A0DF]/12 blur-[80px]" />

          <div className="relative grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00A0DF]/40 bg-[#00A0DF]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00A0DF] mb-4">
                <Ship className="h-3.5 w-3.5" />
                <span>{importCat.items[0].badge}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black italic uppercase text-white flex items-center gap-3">
                <Ship className="h-7 w-7 text-[#00A0DF] shrink-0" />
                <span>{importCat.items[0].title}</span>
              </h3>

              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {importCat.items[0].description}
              </p>

              {/* 4-step import process */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    icon: <SearchCheck className="h-4 w-4 text-[#00A0DF]" />,
                    step: '01. Dobór i weryfikacja',
                    desc: 'Raporty Carfax / AutoCheck, analiza szkód i realny kosztorys przed licytacją.',
                  },
                  {
                    icon: <FileCheck2 className="h-4 w-4 text-[#00A0DF]" />,
                    step: '02. Licytacja, fracht i cło',
                    desc: 'Zakup na aukcjach Copart / IAAI, transport morski oraz pełna odprawa celno-skarbowa.',
                  },
                  {
                    icon: <Wrench className="h-4 w-4 text-[#E4002B]" />,
                    step: '03. Konwersja USA → EU',
                    desc: 'Przeróbka lamp i kierunkowskazów, spolszczenie menu, fale radiowe i mapy Europy.',
                  },
                  {
                    icon: <KeyRound className="h-4 w-4 text-[#E4002B]" />,
                    step: '04. Odbiór gotowego auta',
                    desc: 'Kompleksowa diagnostyka i przygotowanie pojazdu do bezproblemowej rejestracji w PL.',
                  },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-xl border border-[#232838] bg-[#090A0F]/80 p-3.5"
                  >
                    <p className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                      {stage.icon}
                      <span>{stage.step}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-stretch sm:items-start lg:items-end justify-center gap-3">
              <a
                href={siteData.contact.phoneHref}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] px-6 py-4 text-base sm:text-lg font-extrabold text-white shadow-[0_0_28px_rgba(0,160,223,0.3)] hover:brightness-110 transition-all active:scale-[0.98] w-full lg:w-auto"
              >
                <Phone className="h-5 w-5" />
                <span>Zapytaj o import: {siteData.contact.phoneDisplay}</span>
              </a>
              <p className="text-xs text-slate-400 text-center lg:text-right">
                Bezpłatna wstępna wycena sprowadzenia i konwersji pod Twój budżet
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
