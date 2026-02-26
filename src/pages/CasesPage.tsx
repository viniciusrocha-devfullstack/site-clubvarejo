


import React, { useState, useEffect } from 'react';
import {
  ArrowLeftIcon, CheckCircleIcon,
  ChartTrendingUpIcon, SparklesIcon, MegaphoneIcon, ArrowRightIcon,
  UserGroupIcon, CurrencyDollarIcon, TicketIcon
} from '../components/icons';
import { CaseStudyCard, CaseStudyProps } from '../components/CaseStudyCard';
import type { Page } from '../App';
import { updateMetadata } from '../App';
import { buildWhatsAppUrl } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, vi os histórias de sucesso e quero entender como aplicar no meu negócio!');

type CaseCategory = "AI Avançada" | "Campanhas" | "Descontos Segmentados" | "Análise 360º" | "Sorteios Inteligentes";
type RetailSegment = "Todos" | "Supermercado" | "Padaria" | "Hortifruti";

interface CasesPageProps {
  onNavigateBack: () => void;
  onNavigate?: (page: Page, payload?: any) => void;
  payload?: { category?: CaseCategory, segment?: RetailSegment };
}

const mockCaseStudies: CaseStudyProps[] = [
  {
    clientLogoUrl: "https://i.imgur.com/1LUd4xl.png",
    title: "Aumento do lucro líquido com descontos personalizados por IA na Panificadora Itabirana",
    categories: ["Descontos Segmentados", "AI Avançada"],
    segment: "Padaria",
    challenge: "Aumentar o lucro líquido e o faturamento sem afetar o volume de vendas do pão, principal produto da casa.",
    solution: "A ClubVarejo implementou uma estratégia de precificação dinâmica: o preço do pão foi reajustado para o público geral, mas mantido para membros do clube de fidelidade. A ação recompensou a lealdade dos clientes mais valiosos e otimizou a margem de lucro do produto mais vendido.",
    results: [
      { icon: <CurrencyDollarIcon className="w-5 h-5" title="Aumento do Lucro Líquido"/>, metric: "+18%", label: "Lucro Líquido" },
      { icon: <CheckCircleIcon className="w-5 h-5" title="Vendas Mantidas"/>, metric: "Estável", label: "Vendas do Pão" },
      { icon: <UserGroupIcon className="w-5 h-5" title="Adesão ao Clube"/>, metric: "+45%", label: "Novos Membros" },
    ],
    imageUrl: "/panificadora-itabirana.png",
    accentColor: "amber",
  },
  {
    clientLogoUrl: "https://i.imgur.com/IHO85jr.png", 
    title: "Relatório 360º revela oportunidades de negócios com produtos campeões para o Supermercado Caminho Novo",
    categories: ["Análise 360º", "AI Avançada"],
    segment: "Supermercado",
    challenge: "Identificar oportunidades para aumentar o faturamento e as margens de lucro em produtos de alta venda, sem impactar negativamente a percepção de preço dos clientes.",
    solution: "Analisando o perfil de consumo dos clientes fidelizados e não fidelizados, o Relatório 360º da ClubVarejo identificou produtos campeões onde era seguro ajustar preços e margens. A solução permitiu a criação de estratégias de precificação diferenciadas, otimizando o faturamento.",
    results: [
      { icon: <CurrencyDollarIcon className="w-5 h-5" title="Aumento do Faturamento"/>, metric: "+9%", label: "Faturamento Geral" },
      { icon: <ChartTrendingUpIcon className="w-5 h-5" title="Aumento da Margem"/>, metric: "+4 p.p.", label: "Margem nos Campeões" },
      { icon: <CheckCircleIcon className="w-5 h-5" title="Retenção de Clientes"/>, metric: "Mantida", label: "Lealdade do Cliente" },
    ],
    imageUrl: "/caminho-novo.png",
    accentColor: "purple",
  },
  {
    clientLogoUrl: "https://i.imgur.com/IHO85jr.png",
    title: "Sorteio de PlayStation 5 na Padaria Família Pires incentiva resgate de pontos e aumenta a recorrência",
    categories: ["Sorteios Inteligentes", "AI Avançada"],
    segment: "Padaria",
    challenge: "Aumentar o uso do programa de fidelidade e impulsionar a recorrência de clientes, transformando pontos acumulados em engajamento real.",
    solution: "A ClubVarejo estruturou um sorteio de alto valor (um PlayStation 5) exclusivo para membros do clube que resgatassem seus pontos. A estratégia gamificou a experiência de fidelidade, criando um forte incentivo para a participação ativa e o consumo contínuo.",
    results: [
      { icon: <SparklesIcon className="w-5 h-5" title="Resgate de Pontos"/>, metric: "+70%", label: "Resgate de Pontos" },
      { icon: <UserGroupIcon className="w-5 h-5" title="Recorrência de Clientes"/>, metric: "+25%", label: "Recorrência" },
      { icon: <TicketIcon className="w-5 h-5" title="Engajamento com Sorteio"/>, metric: "+30%", label: "Engajamento" },
    ],
    imageUrl: "https://i.imgur.com/q3vgjdj.png",
    accentColor: "sky",
  },
  {
    clientLogoUrl: "https://i.imgur.com/1LUd4xl.png",
    title: "Campanha com horário personalizado na Panificadora Itabirana aumenta ticket médio",
    categories: ["Campanhas", "AI Avançada"],
    segment: "Padaria",
    challenge: "Aumentar as vendas de produtos complementares durante os horários de pico e incentivar os clientes a não se limitarem apenas aos itens básicos como o pão.",
    solution: "A ClubVarejo configurou campanhas automatizadas e multicanais (SMS, Push) ativadas por horário. Mensagens com ofertas de combos (ex: 'Pão quentinho + Café com 15% OFF') eram enviadas momentos antes dos horários de pico, estimulando a compra por impulso e o aumento do valor gasto por visita.",
    results: [
      { icon: <ChartTrendingUpIcon className="w-5 h-5" title="Aumento do Ticket Médio"/>, metric: "+12%", label: "Ticket Médio" },
      { icon: <UserGroupIcon className="w-5 h-5" title="Aumento da Recorrência"/>, metric: "+18%", label: "Recorrência" },
      { icon: <MegaphoneIcon className="w-5 h-5" title="Interação com Campanhas"/>, metric: "+60%", label: "Interação" },
    ],
    imageUrl: "/panificadora-itabirana.png",
    accentColor: "pink",
  },
];

const solutionCategories: CaseCategory[] = ["AI Avançada", "Campanhas", "Descontos Segmentados", "Análise 360º", "Sorteios Inteligentes"];
const retailSegments: RetailSegment[] = ["Todos", "Supermercado", "Padaria", "Hortifruti"];

export const CasesPage: React.FC<CasesPageProps> = ({ onNavigateBack, onNavigate, payload }) => {
  const [selectedCategory, setSelectedCategory] = useState<CaseCategory | null>(null);
  const [selectedSegment, setSelectedSegment] = useState<RetailSegment>("Todos");

  useEffect(() => {
    if (payload) {
      setSelectedCategory(payload.category || null);
      setSelectedSegment(payload.segment || "Todos");
    }
  }, [payload]);
  
  useEffect(() => {
    let title = 'Histórias de Sucesso - Varejo e IA | Clubvarejo';
    let description = 'Veja como empresas de varejo aumentaram seu faturamento e lucro com as soluções de IA da Clubvarejo.';

    if (selectedCategory) {
      title = `${selectedCategory} - Histórias de Sucesso | Clubvarejo`;
      description = `Explore nossos histórias de sucesso de ${selectedCategory} e veja resultados reais de nossas soluções de IA para o varejo.`;
    }
    if (selectedSegment !== "Todos") {
      title = `Histórias de Sucesso para ${selectedSegment} | Clubvarejo`;
      description = `Resultados comprovados de nossas soluções de IA para o segmento de ${selectedSegment}. Veja os cases.`;
    }

    updateMetadata(title, description);
  }, [selectedCategory, selectedSegment]);

  const handleCategoryToggle = (category: CaseCategory) => {
    setSelectedCategory(prev => prev === category ? null : category);
  };

  const filteredCases = mockCaseStudies.filter(study => {
    const categoryMatch = !selectedCategory || study.categories.includes(selectedCategory);
    const segmentMatch = selectedSegment === "Todos" || study.segment === selectedSegment;
    return categoryMatch && segmentMatch;
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <button
        onClick={onNavigateBack}
        className="inline-flex items-center text-sm font-medium text-orange-500 hover:text-orange-600 mb-8 group"
        aria-label="Voltar"
      >
        <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
        Voltar
      </button>

      <div className="mb-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
          Histórias de Sucesso ClubVarejo
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Descubra como nossas soluções de Inteligência Artificial estão transformando o varejo, gerando resultados reais e impulsionando o crescimento de empresas como a sua.
        </p>
      </div>

      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3" role="group" aria-label="Filtrar por tipo de solução">
          {solutionCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryToggle(category)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-150 ease-in-out border-2
                ${selectedCategory === category
                  ? 'bg-orange-500 text-white border-orange-600 shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-300'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 border-t border-gray-200 pt-4" role="group" aria-label="Filtrar por segmento de varejo">
          {retailSegments.map((segment) => (
             <button
              key={segment}
              onClick={() => setSelectedSegment(segment)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ease-in-out
                ${selectedSegment === segment
                  ? 'bg-slate-600 text-white shadow-md' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              {segment}
            </button>
          ))}
        </div>
      </div>

      {filteredCases.length > 0 ? (
        <div id="cases-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10" role="region" aria-live="polite">
          {filteredCases.map((caseStudy, index) => (
            <CaseStudyCard key={`${caseStudy.title}-${index}`} {...caseStudy} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-xl text-gray-600">Nenhum case encontrado para a combinação de filtros selecionada.</p>
            <p className="text-gray-500 mt-2">Tente alterar ou limpar os filtros.</p>
        </div>
      )}


      <section className="mt-16 sm:mt-24 text-center bg-slate-50 p-8 sm:p-12 rounded-xl shadow-xl border border-gray-200/80">
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
          Pronto para Escrever sua Própria História de Sucesso?
        </h2>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">
          Varejistas como você já estão aumentando faturamento e fidelizando clientes com o ClubVarejo. Agende uma demonstração e descubra como podemos ajudar.
        </p>
        <button 
          onClick={() => window.open(WHATSAPP_URL, '_blank')}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors transform hover:scale-105 text-base sm:text-lg inline-flex items-center"
        >
          Agendar Demonstração Gratuita
          <ArrowRightIcon className="ml-2 w-4 h-4" />
        </button>
      </section>
    </div>
  );
};