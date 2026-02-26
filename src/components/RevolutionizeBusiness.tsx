import React, { useEffect, useRef } from 'react';
import type { Page } from '../App';
import { ChurnIllustration, BlindPromotionIllustration, BlindDataIllustration } from './ProblemIllustrations';

interface RevolutionizeBusinessProps {
  onNavigate: (page: Page, payload?: any) => void;
}

const problems = [
  {
    problem: 'Clientes compram uma vez e somem',
    solution: 'Clube de fidelidade que traz eles de volta',
    detail: 'Programa de pontos, cashback e recompensas que incentivam a recorrência de compra. Seus clientes acumulam benefícios e escolhem você todo dia.',
    illustration: ChurnIllustration,
  },
  {
    problem: 'Promoções no escuro, sem saber o que funciona',
    solution: 'Campanhas segmentadas com dados reais',
    detail: 'Envie a oferta certa, pro cliente certo, na hora certa. SMS, WhatsApp e Push com segmentação automática por perfil de consumo.',
    illustration: BlindPromotionIllustration,
  },
  {
    problem: 'Você sabe quanto vende, mas não pra quem',
    solution: 'Análise 360° dos seus clientes',
    detail: 'Saiba quem compra, quando volta, o que prefere e quando está prestes a te abandonar. Dashboards simples com insights acionáveis.',
    illustration: BlindDataIllustration,
  },
];

const steps = [
  {
    number: '01',
    title: 'Conecte seu ERP',
    description: 'Integramos com seu sistema de vendas em até 30 dias. Você não precisa trocar nada.',
    iconPath: 'M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25a2.25 2.25 0 00-2.25 2.25v2.25a2.25 2.25 0 002.25 2.25z',
  },
  {
    number: '02',
    title: 'O sistema analisa suas vendas',
    description: 'Identificamos padrões de consumo, oportunidades de cross-sell e clientes em risco de churn.',
    iconPath: 'M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6',
  },
  {
    number: '03',
    title: 'Você vende mais',
    description: 'Campanhas automáticas, descontos inteligentes e clientes fiéis. Resultados em semanas.',
    iconPath: 'M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z',
  },
];

export const RevolutionizeBusiness: React.FC<RevolutionizeBusinessProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* Problem → Solution */}
      <section className="py-20 sm:py-28 bg-[#FAFAF8]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="reveal text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              O problema que todo varejista conhece
            </h2>
            <p className="reveal mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Você investe pra trazer o cliente. Mas quantos realmente voltam?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {problems.map((item, index) => (
              <div
                key={index}
                className="reveal group bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all hover:shadow-lg hover:-translate-y-1"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <item.illustration />

                {/* Problem */}
                <p className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-2">
                  O problema
                </p>
                <p className="text-gray-800 font-semibold mb-4">{item.problem}</p>

                {/* Divider */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-px flex-1 bg-gray-100" />
                  <span className="text-xs font-bold text-orange-500 uppercase">→ Solução</span>
                  <div className="h-px flex-1 bg-gray-100" />
                </div>

                {/* Solution */}
                <p className="text-orange-600 font-bold mb-3">{item.solution}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — Flowchart */}
      <section className="py-20 sm:py-28 bg-gray-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="reveal text-3xl sm:text-4xl font-extrabold tracking-tight">
              Funciona em 3 passos
            </h2>
            <p className="reveal mt-4 text-lg text-gray-400 max-w-xl mx-auto">
              Sem complicação. Sem equipe técnica. A gente cuida de tudo.
            </p>
          </div>

          {/* Flowchart layout */}
          <div className="reveal max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-0">
              {steps.map((step, index) => (
                <React.Fragment key={index}>
                  {/* Step card */}
                  <div className="flex-1 relative">
                    <div className="bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full flex flex-col items-center text-center hover:bg-white/[0.1] transition-colors">
                      {/* Number badge */}
                      <div className="relative mb-5">
                        <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center font-extrabold text-lg shadow-lg shadow-orange-500/30">
                          {step.number}
                        </div>
                        {/* Ring pulse */}
                        <div className="absolute inset-0 w-14 h-14 rounded-full border-2 border-orange-500/30 animate-ping" style={{ animationDuration: '3s' }} />
                      </div>
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-orange-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d={step.iconPath} />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                      <p className="text-gray-400 leading-relaxed text-[15px]">{step.description}</p>
                    </div>
                  </div>

                  {/* Arrow connector between steps */}
                  {index < steps.length - 1 && (
                    <>
                      {/* Desktop: horizontal arrow */}
                      <div className="hidden lg:flex items-center justify-center w-16 shrink-0">
                        <svg viewBox="0 0 48 24" fill="none" className="w-12 h-6">
                          <line x1="0" y1="12" x2="36" y2="12" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" opacity="0.5" />
                          <path d="M32 6 L42 12 L32 18" fill="#F97316" opacity="0.6" />
                        </svg>
                      </div>
                      {/* Mobile: vertical arrow */}
                      <div className="flex lg:hidden items-center justify-center h-12 shrink-0">
                        <svg viewBox="0 0 24 48" fill="none" className="w-6 h-10">
                          <line x1="12" y1="0" x2="12" y2="36" stroke="#F97316" strokeWidth="2" strokeDasharray="4 3" opacity="0.5" />
                          <path d="M6 32 L12 42 L18 32" fill="#F97316" opacity="0.6" />
                        </svg>
                      </div>
                    </>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Result bar at bottom */}
            <div className="reveal mt-10 flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-gradient-to-r from-orange-500/10 via-orange-500/15 to-orange-500/10 border border-orange-500/20">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-orange-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[15px] text-gray-300">
                <span className="text-orange-400 font-semibold">Resultado:</span> Clientes fiéis, campanhas rodando e dados na sua mão — em semanas.
              </span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
