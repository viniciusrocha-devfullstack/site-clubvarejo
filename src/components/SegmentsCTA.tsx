import React, { useEffect, useRef } from 'react';
import { CheckCircleIcon, ArrowRightIcon } from './icons';
import type { Page } from '../App';

interface SegmentsCTAProps {
  onNavigate: (page: Page) => void;
}

export const SegmentsCTA: React.FC<SegmentsCTAProps> = ({ onNavigate }) => {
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

  const baseFeatures = [
    'Clube de fidelidade (pontos ou cashback)',
    'Integração com seu ERP',
    'Suporte dedicado',
  ];

  const additionalModules = [
    'Análise 360° de clientes',
    'Campanhas segmentadas (SMS, WhatsApp, Push)',
    'Sorteios e gamificação',
    'Dashboard de resultados',
  ];

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#FAFAF8]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="reveal text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Investimento claro, sem surpresas
          </h2>
          <p className="reveal mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Planos mensais que se pagam em semanas.
          </p>
        </div>

        <div className="reveal max-w-lg mx-auto">
          <div className="bg-white rounded-3xl border-2 border-gray-100 p-8 sm:p-10 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all">
            {/* Price */}
            <div className="text-center mb-8">
              <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3">Fidelize seus clientes</p>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-sm text-gray-500">a partir de</span>
                <span className="text-5xl font-extrabold text-gray-900">R$ 299</span>
                <span className="text-gray-500">/mês</span>
              </div>
              <p className="mt-2 text-sm text-gray-400">
                Valor final depende das funcionalidades contratadas
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100 mb-8" />

            {/* Base plan */}
            <p className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Já incluso no plano base:
            </p>
            <ul className="space-y-3 mb-6">
              {baseFeatures.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Additional modules */}
            <p className="text-sm font-semibold text-gray-800 uppercase tracking-wider mb-4">
              Módulos adicionais:
            </p>
            <ul className="space-y-3 mb-8">
              {additionalModules.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full border-2 border-orange-300 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  </span>
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              onClick={() => onNavigate('demoRequest')}
              className="group w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-xl shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              Ver plano ideal pro meu negócio
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-xs text-gray-400 text-center">
              Sem cartão de crédito. Sem pegadinhas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
