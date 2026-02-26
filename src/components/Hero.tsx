import React, { useRef, useEffect } from 'react';
import type { Page } from '../App';
import { ArrowRightIcon, CheckCircleIcon } from './icons';

interface HeroProps {
  onNavigate: (page: Page, payload?: any) => void;
}

/* ── Floating metric cards that overlay the video ── */
const FloatingMetrics: React.FC = () => (
  <>
    {/* Top-right: Recorrência */}
    <div
      className="absolute top-14 right-4 xl:right-6 z-20 animate-float-card"
      style={{ animationDelay: '0.8s' }}
    >
      <div className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-medium text-white/60 uppercase tracking-wider leading-none">Recorrência</p>
            <p className="text-lg font-bold text-white leading-tight">+23%</p>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom-left: Clientes Ativos */}
    <div
      className="absolute bottom-28 left-4 xl:left-6 z-20 animate-float-chart"
      style={{ animationDelay: '1.4s' }}
    >
      <div className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-orange-500/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128H5.228A2 2 0 015 17.128c0-2.697 1.508-5.043 3.728-6.235M15 19.128a9.956 9.956 0 01-4.5-1.067A9.956 9.956 0 016 19.128" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-medium text-white/60 uppercase tracking-wider leading-none">Clientes ativos</p>
            <p className="text-lg font-bold text-white leading-tight">1.247</p>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom-right: Ticket Médio */}
    <div
      className="absolute bottom-10 right-4 xl:right-6 z-20 animate-float-bell"
      style={{ animationDelay: '2s' }}
    >
      <div className="bg-white/[0.12] backdrop-blur-md border border-white/20 rounded-2xl px-3.5 py-2.5 shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-[9px] font-medium text-white/60 uppercase tracking-wider leading-none">Ticket médio</p>
            <p className="text-base font-bold text-white leading-tight">R$47</p>
          </div>
        </div>
      </div>
    </div>
  </>
);

/* ── Corner bracket frame (AI detection aesthetic) ── */
const CornerBrackets: React.FC = () => {
  const bracketClass = "absolute w-6 h-6 z-10";
  const strokeColor = "stroke-white/30";
  return (
    <>
      {/* Top-left */}
      <svg className={`${bracketClass} top-4 left-4`} viewBox="0 0 24 24" fill="none">
        <path d="M2 8V3a1 1 0 011-1h5" className={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* Top-right */}
      <svg className={`${bracketClass} top-4 right-4`} viewBox="0 0 24 24" fill="none">
        <path d="M22 8V3a1 1 0 00-1-1h-5" className={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* Bottom-left */}
      <svg className={`${bracketClass} bottom-4 left-4`} viewBox="0 0 24 24" fill="none">
        <path d="M2 16v5a1 1 0 001 1h5" className={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* Bottom-right */}
      <svg className={`${bracketClass} bottom-4 right-4`} viewBox="0 0 24 24" fill="none">
        <path d="M22 16v5a1 1 0 01-1 1h-5" className={strokeColor} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </>
  );
};

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.8;
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#FAFAF8]">
      {/* Ambient gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-amber-50/30" />
      <div
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-100/20 to-transparent"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-12 items-center">
          {/* Left — Copy */}
          <div className="max-w-xl">
            {/* Headline */}
            <h1 className="animate-fade-in-up text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.08]">
              Pare de adivinhar.
              <br />
              <span className="text-orange-500">Comece a fidelizar.</span>
            </h1>

            {/* Sub-headline */}
            <p className="animate-fade-in-up delay-100 mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-lg">
              Plataforma de fidelização e inteligência de dados para padarias, supermercados e conveniências.
              Transforme dados de vendas em clientes recorrentes.
            </p>

            {/* CTAs */}
            <div className="animate-fade-in-up delay-200 mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={() => onNavigate('demoRequest')}
                className="group bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg shadow-gray-900/20 transition-all hover:shadow-xl hover:shadow-gray-900/25 hover:-translate-y-0.5 text-base flex items-center gap-2"
              >
                Agendar Demo Grátis
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onNavigate('diagnosticLead')}
                className="text-gray-500 hover:text-orange-600 font-medium py-3 px-2 transition-colors text-[15px] flex items-center gap-1.5"
              >
                Ou faça uma análise rápida do seu varejo
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Trust signals */}
            <div className="animate-fade-in-up delay-300 mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <CheckCircleIcon className="w-4 h-4 text-emerald-500/70" />
                Implantação em até 30 dias
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircleIcon className="w-4 h-4 text-emerald-500/70" />
                Integração com seu ERP
              </span>
            </div>
          </div>

          {/* Right — Video Card */}
          <div className="animate-fade-in-up delay-200 hidden md:block">
            <div className="group relative rounded-[1.75rem] overflow-hidden shadow-[0_20px_60px_-12px_rgba(0,0,0,0.25)] transition-transform duration-500 hover:scale-[1.015]">
              {/* Video */}
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[320px] lg:h-[460px] xl:h-[500px] object-cover"
              >
                <source src="/hero-video.mp4" type="video/mp4" />
              </video>

              {/* Orange tint overlay — gradient from edges, lighter in center to keep detail */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-950/50 via-orange-900/20 to-amber-950/45 mix-blend-multiply" />

              {/* Film grain overlay */}
              <div
                className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />

              {/* AI scan line — sweeps down periodically */}
              <div className="absolute inset-x-0 h-[2px] z-10 animate-hero-scan pointer-events-none">
                <div className="w-full h-full bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />
                <div className="w-full h-8 -mt-4 bg-gradient-to-b from-orange-400/10 to-transparent" />
              </div>

              {/* Top fade to hide CCTV timestamp gracefully */}
              <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/40 to-transparent" />

              {/* Bottom vignette */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

              {/* Corner bracket frame */}
              <CornerBrackets />

              {/* Live indicator badge */}
              <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm z-20">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[11px] font-semibold text-white/90 uppercase tracking-wider">Ao vivo</span>
              </div>

              {/* Floating data metrics */}
              <FloatingMetrics />

              {/* Subtle inner ring */}
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
