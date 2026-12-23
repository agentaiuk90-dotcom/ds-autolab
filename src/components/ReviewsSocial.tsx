import React from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, ThumbsUp, MapPin, Wrench } from 'lucide-react';
import { siteData } from '../config/siteData';
import { MStripes } from './Logo';

export const ReviewsSocial: React.FC = () => {
  return (
    <section id="opinie" className="relative py-20 sm:py-28 bg-carbon-pattern overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <MStripes className="h-3.5 w-7" />
            <span className="text-xs sm:text-sm font-tech uppercase tracking-[0.2em] text-[#00A0DF] font-bold">
              Opinie &amp; Realizacje
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tight text-white">
            Zaufanie Kierowców z Biłgoraja i Okolic
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            Sprawdź oceny naszych klientów w Google Maps oraz bieżące realizacje warsztatowe na
            oficjalnym profilu Facebook DS AutoLab.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Google Maps Rating Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="relative rounded-2xl border border-[#232838] bg-carbon-card p-7 sm:p-8 flex flex-col justify-between overflow-hidden hover:border-amber-400/50 transition-colors"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-[#00A0DF] to-[#1E2B7B]" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <MapPin className="h-3.5 w-3.5" />
                  Profil Google Maps
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {siteData.rating.reviewCount} opinii klientów
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-display text-6xl sm:text-7xl font-black italic text-white leading-none">
                  {siteData.rating.score}
                </span>
                <div>
                  <div className="flex items-center gap-1" aria-label="Ocena 4.4 na 5 gwiazdek">
                    {[1, 2, 3, 4].map((n) => (
                      <Star key={n} className="h-6 w-6 text-amber-400 fill-amber-400" />
                    ))}
                    <Star className="h-6 w-6 text-amber-400 fill-amber-400/45" />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300 font-medium">
                    Średnia ocena <strong className="text-white">{siteData.rating.score} / {siteData.rating.maxScore}</strong> w Google
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                Oficjalna wizytówka:{' '}
                <span className="text-white font-semibold">{siteData.brandName}</span>.
                Klienci doceniają trafną diagnostykę, skuteczne modyfikacje elektroniki oraz
                kompleksową obsługę samochodów sprowadzanych z USA i Kanady.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#232838]">
              <a
                href={siteData.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-3 text-sm font-bold text-white transition-all"
              >
                <span>Zobacz opinie w Google Maps</span>
                <ExternalLink className="h-4 w-4 text-amber-400" />
              </a>
            </div>
          </motion.div>

          {/* Facebook DS AutoLab Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative rounded-2xl border border-[#232838] bg-carbon-card p-7 sm:p-8 flex flex-col justify-between overflow-hidden hover:border-[#00A0DF]/60 transition-colors"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-m-gradient" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00A0DF]/35 bg-[#00A0DF]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00A0DF]">
                  <ThumbsUp className="h-3.5 w-3.5" />
                  Oficjalny Facebook
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Wrench className="h-3.5 w-3.5 text-[#E4002B]" />
                  Realizacje na bieżąco
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#1877F2]/15 border border-[#1877F2]/40 text-[#3b93ff]">
                  <svg className="h-9 w-9 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black italic uppercase text-white">
                    {siteData.contact.facebookName}
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Zdjęcia projektów, wykresy z hamowni i konwersje USA → EU
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm text-slate-300 leading-relaxed">
                Odwiedź nasz profil na Facebooku, aby zobaczyć najnowsze realizacje warsztatu:
                modyfikacje sterowników ECU/TCU, przeróbki oświetlenia USA na EU, spolszczenia
                systemów oraz aktualności z DS AutoLab.
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-[#232838]">
              <a
                href={siteData.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all"
              >
                <span>Sprawdź realizacje na Facebooku</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
