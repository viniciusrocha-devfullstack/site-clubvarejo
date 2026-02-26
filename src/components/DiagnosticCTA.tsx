import React, { useState, useEffect, useRef } from 'react';
import type { Page } from '../App';
import { ArrowRightIcon } from './icons';
import { buildWhatsAppUrl } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, vi o site e quero agendar uma demonstração!');

interface DiagnosticCTAProps {
  onNavigate: (page: Page, payload?: any) => void;
}

const faqs = [
  {
    question: 'Preciso trocar meu sistema/ERP?',
    answer: 'Não. Integramos com os ERPs mais comuns do mercado (TOTVS, Linx, Senior, entre outros). Você não precisa mudar nada no seu dia a dia.',
  },
  {
    question: 'Quanto tempo leva pra implementar?',
    answer: 'Em até 30 dias. Nossa equipe cuida de toda a configuração. Você só precisa validar.',
  },
  {
    question: 'Funciona pro meu tipo de negócio?',
    answer: 'Se você vende no varejo alimentar — padaria, supermercado, conveniência, açougue, hortifruti — sim. A plataforma foi feita pra esse mercado.',
  },
  {
    question: 'Preciso de alguém técnico pra operar?',
    answer: 'Não. A plataforma é simples de usar e oferecemos suporte completo. Se você sabe usar WhatsApp, sabe usar o ClubVarejo.',
  },
  {
    question: 'Qual o diferencial vs concorrentes?',
    answer: '10+ anos de experiência em fidelização via ClubPetro (1.500+ postos). IA proprietária que analisa dados de consumo real, não chutes.',
  },
];

const FAQItem: React.FC<{ question: string; answer: string; defaultOpen?: boolean }> = ({
  question,
  answer,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 last:border-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-base font-semibold text-gray-800 group-hover:text-orange-600 transition-colors pr-4">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all ${
            isOpen ? 'rotate-45 bg-orange-500 border-orange-500 text-white' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-40 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-gray-500 leading-relaxed text-sm">{answer}</p>
      </div>
    </div>
  );
};

export const DiagnosticCTA: React.FC<DiagnosticCTAProps> = ({ onNavigate }) => {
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
      {/* FAQ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="reveal text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Perguntas frequentes
              </h2>
              <p className="reveal mt-4 text-gray-500">
                As dúvidas que todo varejista tem antes de começar.
              </p>
            </div>

            <div className="reveal">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28 bg-[#FAFAF8]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Seus clientes já estão comprando.{' '}
              <span className="text-orange-500">A pergunta é: estão voltando?</span>
            </h2>
            <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">
              Descubra em uma conversa rápida como o ClubVarejo pode aumentar a recorrência e o faturamento da sua loja.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.open(WHATSAPP_URL, '_blank')}
                className="group bg-gray-900 hover:bg-gray-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg shadow-gray-900/20 transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
              >
                Agendar Demo Grátis
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onNavigate('diagnosticAI')}
                className="text-gray-600 hover:text-orange-600 font-medium py-4 px-4 transition-colors flex items-center gap-2"
              >
                Ou faça o Diagnóstico de Maturidade →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
