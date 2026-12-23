import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { siteData } from '../config/siteData';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090A0F]/90 backdrop-blur-xl border-b border-[#232838] shadow-[0_8px_30px_rgba(0,0,0,0.6)]'
          : 'bg-[#090A0F]/65 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Top thin M-stripe accent bar */}
      <div className="h-[3px] w-full bg-m-gradient" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#start"
            className="flex items-center focus:outline-none group"
            aria-label="DS AutoLab — Strona główna"
          >
            <Logo className="h-10 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-[1.03]" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Nawigacja główna">
            {siteData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left bg-m-gradient" />
              </a>
            ))}
          </nav>

          {/* Desktop Facebook + Phone CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={siteData.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#12151E] border border-[#232838] text-slate-300 hover:text-white hover:border-[#00A0DF]/70 hover:bg-[#1877F2]/15 transition-all duration-300"
              aria-label="Facebook DS AutoLab"
              title="DS AutoLab na Facebooku"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a
              href={siteData.contact.phoneHref}
              className="group relative inline-flex items-center gap-2.5 rounded-lg bg-[#12151E] border border-[#232838] hover:border-[#00A0DF]/70 px-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,160,223,0.25)] overflow-hidden"
            >
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-m-gradient" />
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E4002B]/15 text-[#E4002B] group-hover:bg-[#E4002B] group-hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-display tracking-wide">
                Zadzwoń: <span className="text-[#00A0DF] group-hover:text-white transition-colors">{siteData.contact.phoneDisplay}</span>
              </span>
            </a>
          </div>

          {/* Mobile quick phone + hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={siteData.contact.phoneHref}
              className="md:hidden inline-flex items-center gap-1.5 rounded-lg bg-[#E4002B] px-3 py-2 text-xs font-bold text-white shadow-md active:scale-95 transition-transform"
              aria-label={`Zadzwoń ${siteData.contact.phoneDisplay}`}
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{siteData.contact.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-[#232838] bg-[#12151E] p-2 text-slate-200 hover:text-white hover:border-[#00A0DF]/60 transition-colors"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-[#232838] bg-[#090A0F]/98 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {siteData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-slate-200 hover:bg-[#12151E] hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#232838] flex flex-col gap-2">
                <a
                  href={siteData.contact.phoneHref}
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] px-4 py-3 text-sm font-bold text-white shadow-lg"
                >
                  <Phone className="h-4 w-4" />
                  <span>Zadzwoń teraz: {siteData.contact.phoneDisplay}</span>
                </a>
                <a
                  href={siteData.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#232838] bg-[#12151E] px-4 py-2.5 text-sm font-semibold text-slate-200 hover:text-white hover:border-[#00A0DF]/60 transition-colors"
                >
                  <svg className="h-4 w-4 fill-current text-[#00A0DF]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span>Facebook: {siteData.contact.facebookName}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
