import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge, Flame, Zap, Phone } from 'lucide-react';
import { dynoProfiles, siteData } from '../config/siteData';
import { MStripes } from './Logo';

const RPM_LABELS = ['1500', '2000', '2500', '3000', '3500', '4000', '4500'];

function buildSmoothPath(values: number[], maxVal: number, width: number, height: number, padX: number, padY: number): string {
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;
  const points = values.map((v, i) => {
    const x = padX + (i / (values.length - 1)) * usableW;
    const y = padY + usableH - (v / maxVal) * usableH;
    return { x, y };
  });

  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const DynoSection: React.FC = () => {
  const [mode, setMode] = useState<'stock' | 'tuned'>('tuned');
  const [profileIndex, setProfileIndex] = useState(0);

  const profile = dynoProfiles[profileIndex];
  const isTuned = mode === 'tuned';

  const currentHp = isTuned ? profile.tunedHp : profile.stockHp;
  const currentNm = isTuned ? profile.tunedNm : profile.stockNm;
  const gainHp = profile.tunedHp - profile.stockHp;
  const gainNm = profile.tunedNm - profile.stockNm;

  const svgW = 640;
  const svgH = 320;
  const padX = 48;
  const padY = 30;

  const maxHpScale = 360;
  const maxNmScale = 760;

  const stockHpPath = buildSmoothPath(profile.stockHpCurve, maxHpScale, svgW, svgH, padX, padY);
  const activeHpPath = buildSmoothPath(
    isTuned ? profile.tunedHpCurve : profile.stockHpCurve,
    maxHpScale,
    svgW,
    svgH,
    padX,
    padY
  );

  const stockNmPath = buildSmoothPath(profile.stockNmCurve, maxNmScale, svgW, svgH, padX, padY);
  const activeNmPath = buildSmoothPath(
    isTuned ? profile.tunedNmCurve : profile.stockNmCurve,
    maxNmScale,
    svgW,
    svgH,
    padX,
    padY
  );

  return (
    <section id="hamownia" className="relative py-20 sm:py-28 bg-carbon-pattern overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-[#00A0DF]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-[#E4002B]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <MStripes className="h-3.5 w-7" />
              <span className="text-xs sm:text-sm font-tech uppercase tracking-[0.2em] text-[#E4002B] font-bold">
                Hamownia Drogowa &amp; Chiptuning ECU/TCU
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black italic uppercase tracking-tight text-white">
              Realny Przyrost Mocy Potwierdzony Wykresem
            </h2>
            <p className="mt-3 text-slate-400 text-base sm:text-lg">
              Przełącz widok i zobacz przykładową różnicę między seryjnym oprogramowaniem a
              indywidualnym strojeniem DS AutoLab. Każdy projekt poprzedzamy diagnostyką i pomiarem.
            </p>
          </div>

          {/* Stock vs Tuned Toggle */}
          <div className="inline-flex rounded-xl border border-[#232838] bg-[#090A0F]/90 p-1.5 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setMode('stock')}
              className={`rounded-lg px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide transition-all cursor-pointer ${
                !isTuned
                  ? 'bg-[#232838] text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Seria (Fabryka)
            </button>
            <button
              type="button"
              onClick={() => setMode('tuned')}
              className={`rounded-lg px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wide transition-all cursor-pointer ${
                isTuned
                  ? 'bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Po modyfikacji DS AutoLab
            </button>
          </div>
        </div>

        {/* Main Dyno Card */}
        <div className="mt-10 rounded-2xl border border-[#232838] bg-carbon-card p-5 sm:p-8 shadow-2xl overflow-hidden">
          {/* Engine profile switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#232838]">
            <div className="flex flex-wrap gap-2">
              {dynoProfiles.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProfileIndex(idx)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    profileIndex === idx
                      ? 'border-[#00A0DF] bg-[#00A0DF]/15 text-white'
                      : 'border-[#232838] bg-[#090A0F]/70 text-slate-400 hover:text-white hover:border-slate-600'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <span className="text-xs sm:text-sm font-tech uppercase tracking-wider text-slate-400">
              {profile.engine}
            </span>
          </div>

          <div className="mt-6 grid lg:grid-cols-12 gap-8 items-center">
            {/* SVG Dyno Chart */}
            <div className="lg:col-span-8">
              <div className="relative rounded-xl border border-[#232838] bg-[#090A0F] p-3 sm:p-5">
                {/* Legend */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-2 text-slate-200 font-semibold">
                      <span className="h-2.5 w-6 rounded-full bg-[#E4002B]" />
                      Moc (KM)
                    </span>
                    <span className="inline-flex items-center gap-2 text-slate-200 font-semibold">
                      <span className="h-2.5 w-6 rounded-full bg-[#00A0DF]" />
                      Moment (Nm)
                    </span>
                    {isTuned && (
                      <span className="inline-flex items-center gap-2 text-slate-500">
                        <span className="h-0.5 w-5 border-t-2 border-dashed border-slate-500" />
                        Seria (odniesienie)
                      </span>
                    )}
                  </div>
                  <span className="font-tech uppercase tracking-widest text-slate-500">
                    DYNO TELEMETRY
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label={`Wykres hamowni drogowej dla ${profile.label}`}
                >
                  <defs>
                    <filter id="glowRed" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Horizontal grid lines */}
                  {[0, 1, 2, 3, 4, 5].map((row) => {
                    const y = padY + (row / 5) * (svgH - padY * 2);
                    return (
                      <line
                        key={`h-${row}`}
                        x1={padX}
                        y1={y}
                        x2={svgW - padX}
                        y2={y}
                        stroke="#1E2536"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Vertical grid lines + RPM labels */}
                  {RPM_LABELS.map((rpm, idx) => {
                    const x = padX + (idx / (RPM_LABELS.length - 1)) * (svgW - padX * 2);
                    return (
                      <g key={rpm}>
                        <line
                          x1={x}
                          y1={padY}
                          x2={x}
                          y2={svgH - padY}
                          stroke="#1E2536"
                          strokeWidth="1"
                        />
                        <text
                          x={x}
                          y={svgH - 8}
                          textAnchor="middle"
                          fill="#64748B"
                          fontSize="11"
                          fontFamily="'Rajdhani', sans-serif"
                          fontWeight="600"
                        >
                          {rpm}
                        </text>
                      </g>
                    );
                  })}

                  {/* Y-axis labels (Left: KM, Right: Nm) */}
                  <text x={8} y={padY + 4} fill="#E4002B" fontSize="11" fontWeight="700" fontFamily="'Rajdhani', sans-serif">
                    KM
                  </text>
                  <text x={svgW - 34} y={padY + 4} fill="#00A0DF" fontSize="11" fontWeight="700" fontFamily="'Rajdhani', sans-serif">
                    Nm
                  </text>
                  <text x={svgW / 2} y={svgH + 6} textAnchor="middle" fill="#475569" fontSize="10" fontFamily="'Inter', sans-serif">
                    Obroty silnika [RPM]
                  </text>

                  {/* Baseline dashed stock curves when tuned is active */}
                  {isTuned && (
                    <>
                      <path
                        d={stockHpPath}
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        opacity="0.55"
                      />
                      <path
                        d={stockNmPath}
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        opacity="0.45"
                      />
                    </>
                  )}

                  {/* Active Torque Curve (M Cyan) */}
                  <motion.path
                    animate={{ d: activeNmPath }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    fill="none"
                    stroke="#00A0DF"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter="url(#glowCyan)"
                  />

                  {/* Active Horsepower Curve (M Red) */}
                  <motion.path
                    animate={{ d: activeHpPath }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    fill="none"
                    stroke="#E4002B"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    filter="url(#glowRed)"
                  />
                </svg>
              </div>
            </div>

            {/* Metrics Panel */}
            <div className="lg:col-span-4 space-y-4">
              {/* Power Box */}
              <div className="rounded-xl border border-[#232838] bg-[#090A0F]/90 p-5 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#E4002B]" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-tech uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Flame className="h-4 w-4 text-[#E4002B]" />
                    Moc Maksymalna
                  </span>
                  {isTuned && (
                    <span className="rounded-md bg-[#E4002B]/15 border border-[#E4002B]/35 px-2 py-0.5 text-xs font-bold text-[#ff4d6d]">
                      +{gainHp} KM
                    </span>
                  )}
                </div>
                <motion.p
                  key={`hp-${currentHp}`}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 font-display text-4xl font-black italic text-white"
                >
                  {currentHp} <span className="text-lg font-bold text-slate-400 not-italic">KM</span>
                </motion.p>
                <p className="mt-1 text-xs text-slate-400">
                  Seria: {profile.stockHp} KM → DS AutoLab: {profile.tunedHp} KM
                </p>
              </div>

              {/* Torque Box */}
              <div className="rounded-xl border border-[#232838] bg-[#090A0F]/90 p-5 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00A0DF]" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-tech uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-[#00A0DF]" />
                    Moment Obrotowy
                  </span>
                  {isTuned && (
                    <span className="rounded-md bg-[#00A0DF]/15 border border-[#00A0DF]/35 px-2 py-0.5 text-xs font-bold text-[#00A0DF]">
                      +{gainNm} Nm
                    </span>
                  )}
                </div>
                <motion.p
                  key={`nm-${currentNm}`}
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 font-display text-4xl font-black italic text-white"
                >
                  {currentNm} <span className="text-lg font-bold text-slate-400 not-italic">Nm</span>
                </motion.p>
                <p className="mt-1 text-xs text-slate-400">
                  Seria: {profile.stockNm} Nm → DS AutoLab: {profile.tunedNm} Nm
                </p>
              </div>

              <div className="rounded-xl border border-[#232838] bg-[#12151E]/60 p-4 text-xs text-slate-300 leading-relaxed">
                <p className="flex items-center gap-2 font-semibold text-white mb-1">
                  <Gauge className="h-4 w-4 text-[#00A0DF]" />
                  Indywidualna wycena dla Twojego auta
                </p>
                Podaj markę, model i silnik — sprawdzimy bezpieczny potencjał modyfikacji ECU oraz
                automatycznej skrzyni TCU.
              </div>

              <a
                href={siteData.contact.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00A0DF] via-[#1E2B7B] to-[#E4002B] px-5 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Zapytaj o przyrost: {siteData.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
