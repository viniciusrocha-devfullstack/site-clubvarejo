import React, { useEffect, useRef } from 'react';
import {
  TagIcon, CpuChipIcon,
  ChartPieIcon, BullseyeIcon,
  CheckCircleIcon, ArrowRightIcon,
  ShoppingCartIcon, ShoppingBagIcon, BreadIcon
} from '../components/icons';
import type { Page } from '../App';
import { updateMetadata } from '../App';
import { buildWhatsAppUrl } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, me interessei pelas soluções do ClubVarejo. Como funciona?');

interface SolutionsPageProps {
  onNavigateBack: () => void;
  onNavigate: (page: Page, payload?: any) => void;
  payload?: { open?: string };
}

interface SolutionDetail {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  imageUrl: string;
  color: string;
  badge: string;
}

const segments: SolutionDetail[] = [
  {
    id: 'segment-supermercado',
    badge: 'Eficiência em Larga Escala',
    icon: <ShoppingCartIcon className="w-6 h-6" />,
    title: "Inteligência para Supermercados",
    description: "Gerencie milhares de SKUs com a precisão da IA. Identificamos automaticamente os produtos com maior elasticidade de preço e sugerimos ofertas que aumentam o ticket médio sem sacrificar sua margem.",
    benefits: ["Análise automatizada de cesta de compras", "Predição de demanda sazonal", "Segmentação dinâmica de base de clientes", "Dashboards de performance por categoria"],
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop",
    color: "sky"
  },
  {
    id: 'segment-padaria',
    badge: 'Recorrência Diária',
    icon: <BreadIcon className="w-6 h-6" />,
    title: "Fidelização para Padarias",
    description: "Transforme o hábito diário em lealdade absoluta. Crie gatilhos mentais com notificações de 'fornada quente' e combos matinais personalizados que garantem que o cliente escolha você todos os dias.",
    benefits: ["Notificações push por geolocalização", "Gestão de combos e kits de conveniência", "Clube de assinaturas de itens essenciais", "Análise de fluxo em tempo real"],
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop",
    color: "amber"
  },
  {
    id: 'segment-hortifruti',
    badge: 'Qualidade e Frescor',
    icon: <ShoppingBagIcon className="w-6 h-6" />,
    title: "Otimização para Hortifrutis",
    description: "Reduza perdas e maximize o giro de perecíveis. Nossa IA avisa sobre a necessidade de promoções relâmpago para evitar desperdício, baseando-se no tempo de prateleira e histórico de vendas.",
    benefits: ["Gestão inteligente de desperdício", "Promoções dinâmicas de itens da estação", "Criação de cestas saudáveis personalizadas", "Incentivo à compra de produtos premium"],
    imageUrl: "https://images.unsplash.com/photo-1518843875459-f738682238a6?q=80&w=2070&auto=format&fit=crop",
    color: "green"
  }
];

const functionalities = [
  {
    id: 'ia-avancada',
    title: 'IA Preditiva',
    icon: <CpuChipIcon />,
    desc: 'Algoritmos que antecipam o comportamento do consumidor e sugerem ações preventivas.',
    color: 'orange'
  },
  {
    id: 'campanhas-personalizadas',
    title: 'Omnichannel',
    icon: <BullseyeIcon />,
    desc: 'Comunicação integrada via SMS, WhatsApp e Push com 98% de taxa de entrega.',
    color: 'blue'
  },
  {
    id: 'descontos-exclusivos',
    title: 'Pricing Dinâmico',
    icon: <TagIcon />,
    desc: 'Descontos calculados individualmente para maximizar a conversão de cada cliente.',
    color: 'lime'
  },
  {
    id: 'analise-360',
    title: 'Data Intelligence',
    icon: <ChartPieIcon />,
    desc: 'Visão 360º de LTV, Churn e Saúde da Base em dashboards executivos.',
    color: 'rose'
  }
];

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigateBack, onNavigate, payload }) => {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    updateMetadata(
      'Soluções Avançadas de IA para Varejo | Clubvarejo',
      'Tecnologia de ponta para transformar dados em lucro. Conheça nossas soluções especializadas por segmento.'
    );

    if (payload?.open && sectionRefs.current[payload.open]) {
      sectionRefs.current[payload.open]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [payload]);

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">

      {/* Hero Section Profissional */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-orange-50 via-white to-white -z-10"></div>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 max-w-4xl mx-auto">
            A solução definitiva para o <span className="text-orange-500">crescimento sustentável</span> do seu varejo
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Combinamos inteligência artificial proprietária com estratégias de fidelização testadas para transformar cada transação em uma oportunidade de lucro.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => window.open(WHATSAPP_URL, '_blank')}
              className="w-full sm:w-auto px-8 py-4 bg-orange-500 text-white font-bold rounded-2xl shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all hover:scale-105 active:scale-95"
            >
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>

      {/* Seções de Segmentos Alternadas (Z-Pattern) */}
      <section id="segmentos" className="py-24 space-y-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Soluções por Segmento</h2>
            <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
          </div>

          {segments.map((item, index) => (
            <div 
              key={item.id} 
              ref={(el: HTMLDivElement | null) => { if (el) sectionRefs.current[item.id] = el; }}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Conteúdo Textual */}
              <div className="flex-1 space-y-6">
                <span className="text-sm font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-lg uppercase tracking-wide">
                  {item.badge}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {item.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {item.benefits.map((benefit, bIndex) => (
                    <div key={bIndex} className="flex items-start">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-sm font-medium text-slate-700">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <button 
                    onClick={() => window.open(WHATSAPP_URL, '_blank')}
                    className="inline-flex items-center text-orange-600 font-bold hover:text-orange-700 transition-colors group"
                  >
                    Ver detalhes para meu negócio
                    <ArrowRightIcon className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Imagem com Overlay de Design */}
              <div className="flex-1 relative group w-full">
                <div className="absolute -inset-4 bg-gradient-to-tr from-orange-100/50 to-orange-50/20 rounded-[2rem] -z-10 group-hover:scale-105 transition-transform duration-500"></div>
                <div className="overflow-hidden rounded-3xl shadow-2xl h-[400px] border border-gray-100">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                </div>
                {/* Float Card em Mobile some em Desktop é sutil */}
                {/* Metric card removed — will add back with verified data */}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Seção de Funcionalidades (Grid de Tecnologia) */}
      <section id="funcionalidades" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Potencial Tecnológico</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              10+ anos de experiência em fidelização, agora aplicada ao varejo alimentar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {functionalities.map((func) => (
              <div 
                key={func.id} 
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all hover:border-orange-500/50 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                  {React.cloneElement(func.icon as React.ReactElement<{ className?: string }>, { className: 'w-7 h-7 text-white' })}
                </div>
                <h3 className="text-xl font-bold mb-3">{func.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {func.desc}
                </p>
                <button 
                  onClick={() => onNavigate('cases', { category: func.id as any })}
                  className="text-xs font-bold text-orange-400 hover:text-orange-300 transition-colors uppercase tracking-widest flex items-center"
                >
                  Ver História <ArrowRightIcon className="ml-2 w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final de Impacto */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-[3rem] p-10 md:p-20 text-center text-white shadow-2xl shadow-orange-200 relative overflow-hidden">
            {/* Elementos Decorativos */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black mb-6">Transforme seus dados em <br className="hidden md:block" /> lucro real hoje mesmo.</h2>
              <p className="text-orange-50 max-w-2xl mx-auto text-lg mb-10 opacity-90">
                Pare de perder dinheiro com promoções ineficazes. Deixe nossa IA trabalhar para o seu crescimento.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => window.open(WHATSAPP_URL, '_blank')}
                  className="w-full sm:w-auto px-10 py-5 bg-white text-orange-600 font-black rounded-2xl shadow-xl hover:bg-orange-50 transition-all hover:scale-105"
                >
                  Solicitar Demonstração Gratuita
                </button>
                <button 
                  onClick={() => onNavigate('diagnosticLead')}
                  className="w-full sm:w-auto px-10 py-5 bg-orange-700/30 text-white font-black rounded-2xl backdrop-blur-sm hover:bg-orange-700/50 transition-all"
                >
                  Fazer Diagnóstico de Base
                </button>
              </div>
              <p className="mt-8 text-xs font-bold text-orange-200 uppercase tracking-widest opacity-75">
                Implantação em até 30 dias
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
