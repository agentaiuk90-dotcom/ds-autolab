import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Download } from 'lucide-react';
import { siteData } from '../config/siteData';
import { Logo, MStripes } from './Logo';

export const ContactFooter: React.FC = () => {
  return (
    <>
      <section id="kontakt" className="relative py-20 sm:py-28 bg-[#090A0F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <MStripes className="h-3.5 w-7" />
              <span className="text-xs sm:text-sm font-tech uppercase tracking-[0.2em] text-[#00A0DF] font-bold">
                Kontakt &amp; Lokalizacja
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tight text-white">
              Odwiedź Warsztat lub Zadzwoń po Wycenę
            </h2>
            <p className="mt-3 text-slate-400 text-base sm:text-lg">
              Masz pytania o import auta z USA lub Kanady, konwersję USA–EU albo modyfikację
              sterownika? Zadzwoń bezpośrednio — doradzimy i wycenimy usługę.
            </p>
          </div>

          {/* 4 Contact Tiles */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Address */}
            <a
              href={siteData.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#232838] bg-carbon-card p-5 hover:border-[#00A0DF]/60 transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00A0DF]/12 border border-[#00A0DF]/30 text-[#00A0DF] group-hover:bg-[#00A0DF] group-hover:text-white transition-colors">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-tech uppercase tracking-wider text-slate-400">Adres</p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {siteData.location.street}
              </p>
              <p className="text-sm text-slate-300">
                {siteData.location.postalCode} {siteData.location.city}
              </p>
            </a>

            {/* Phone */}
            <a
              href={siteData.contact.phoneHref}
              className="group rounded-2xl border border-[#232838] bg-carbon-card p-5 hover:border-[#E4002B]/60 transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E4002B]/12 border border-[#E4002B]/30 text-[#E4002B] group-hover:bg-[#E4002B] group-hover:text-white transition-colors">
                <Phone className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-tech uppercase tracking-wider text-slate-400">
                Telefon / Wycena
              </p>
              <p className="mt-1 font-display text-xl font-black italic text-white group-hover:text-[#00A0DF] transition-colors">
                {siteData.contact.phoneDisplay}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Kliknij, aby zadzwonić</p>
            </a>

            {/* Opening Hours */}
            <div className="rounded-2xl border border-[#232838] bg-carbon-card p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1E2B7B]/25 border border-[#1E2B7B]/60 text-[#60a5fa]">
                <Clock className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-tech uppercase tracking-wider text-slate-400">
                Godziny otwarcia
              </p>
              <p className="mt-1 text-sm font-bold text-white">
                {siteData.openingHours.weekdaysLabel}
              </p>
              <p className="text-xs font-semibold text-emerald-400">
                {siteData.openingHours.weekdaysHours}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {siteData.openingHours.weekendLabel}:{' '}
                <span className="text-slate-300">{siteData.openingHours.weekendHours}</span>
              </p>
            </div>

            {/* Facebook */}
            <a
              href={siteData.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#232838] bg-carbon-card p-5 hover:border-[#00A0DF]/60 transition-all"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1877F2]/15 border border-[#1877F2]/40 text-[#3b93ff] group-hover:bg-[#1877F2] group-hover:text-white transition-colors">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </div>
              <p className="mt-4 text-xs font-tech uppercase tracking-wider text-slate-400">
                Facebook
              </p>
              <p className="mt-1 font-display text-base font-bold text-white flex items-center gap-1.5">
                <span>{siteData.contact.facebookName}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#00A0DF]" />
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Najnowsze realizacje i kontakt</p>
            </a>
          </div>

          {/* Dark Map Container + Navigate CTA */}
          <div className="mt-8 rounded-2xl border border-[#232838] bg-carbon-card overflow-hidden shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-b border-[#232838]">
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-white">
                  {siteData.googleBusinessName}
                </p>
                <p className="text-xs sm:text-sm text-slate-400">{siteData.location.fullAddress}</p>
              </div>
              <a
                href={siteData.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:brightness-110 transition-all"
              >
                <Navigation className="h-4 w-4" />
                <span>Nawiguj w Google Maps</span>
              </a>
            </div>
            <div className="relative isolate overflow-hidden h-[320px] sm:h-[380px] w-full bg-[#090A0F]">
              <iframe
                title="Mapa lokalizacji DS AutoLab Biłgoraj"
                src={siteData.location.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale invert contrast-90 opacity-85 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#232838] bg-[#07080C] pb-24 md:pb-10">
        <div className="h-[3px] w-full bg-m-gradient" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#232838]">
            <div className="md:col-span-5">
              <Logo className="h-12 w-auto" />
              <p className="mt-4 text-sm text-slate-400 max-w-sm leading-relaxed">
                {siteData.googleBusinessName}. Autoelektronika, import pojazdów z USA i Kanady,
                konwersje USA–Europa, modyfikacje sterowników ECU/TCU oraz hamownia drogowa w
                Biłgoraju.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Szybkie linki
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-sm text-slate-400">
                {siteData.navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-[#00A0DF] transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Materiały logo (SVG)
              </h3>
              <div className="flex flex-col gap-2 text-xs">
                <a
                  href="/ds-autolab-logo-transparent.svg"
                  download
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-[#00A0DF]" />
                  <span>Logo przezroczyste (.svg)</span>
                </a>
                <a
                  href="/ds-autolab-logo-dark.svg"
                  download
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                >
                  <Download className="h-3.5 w-3.5 text-[#E4002B]" />
                  <span>Logo na ciemnym tle (.svg)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {siteData.brandName} — {siteData.location.fullAddress}.
              Wszelkie prawa zastrzeżone.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={siteData.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00A0DF] transition-colors"
              >
                Facebook
              </a>
              <a
                href={siteData.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00A0DF] transition-colors"
              >
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick Call Button for Mobile */}
      <a
        href={siteData.contact.phoneHref}
        className="md:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] p-[2px] shadow-[0_8px_30px_rgba(228,0,43,0.45)] active:scale-95 transition-transform"
        aria-label={`Zadzwoń do DS AutoLab: ${siteData.contact.phoneDisplay}`}
      >
        <span className="flex items-center gap-2 rounded-full bg-[#090A0F]/90 px-4 py-3 text-sm font-extrabold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E4002B] text-white">
            <Phone className="h-4 w-4" />
          </span>
          <span>{siteData.contact.phoneDisplay}</span>
        </span>
      </a>
    </>
  );
};
