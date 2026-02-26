
import React from 'react';
import { 
  GlobeAltIcon, ChatBubbleLeftRightIcon, BellIcon, EnvelopeIcon, MegaphoneIcon, ShieldCheckIcon,
  CpuChipIcon, LightBulbIcon, ChatBubbleLeftEllipsisIcon, SparklesIcon, ChartTrendingUpIcon, ArrowRightIcon,
  TagIcon, UserCircleIcon, CheckCircleIcon, GiftIcon, CogIcon, ShoppingCartIcon, IconProps, StarIcon,
  ChartPieIcon, TicketIcon, WrenchScrewdriverIcon, ClipboardDocumentCheckIcon, ChartBarIcon, ClockIcon
} from './icons';
import type { Page } from '../App'; // Import Page type

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  visualContent: React.ReactNode;
  listItems?: string[];
  detailsPage?: Page;
  onNavigate?: (page: Page) => void;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, visualContent, listItems, detailsPage, onNavigate }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full border border-gray-200/80">
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-orange-500">{icon}</span>
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>
        {listItems && (
          <ul className="space-y-2 mb-4">
            {listItems.map((item, index) => (
              <li key={index} className="flex items-start text-sm text-gray-600">
                <svg className="w-4 h-4 mr-2 mt-0.5 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
                {item}
              </li>
            ))}
          </ul>
        )}
        {detailsPage && onNavigate && (
          <button
            onClick={() => onNavigate(detailsPage)}
            className="mt-auto self-start inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-orange-500 transition-colors"
          >
            Ver Detalhes
            <ArrowRightIcon className="ml-2 w-4 h-4" />
          </button>
        )}
      </div>
      <div 
        className="bg-slate-50 min-h-[200px] flex items-center justify-center p-4 border-t border-gray-200/80 relative overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)',
          backgroundSize: '15px 15px', // Slightly smaller grid
        }}
        >
        {visualContent}
      </div>
    </div>
  );
};

// Enhanced Visual placeholder components
export const SegmentedDiscountsVisual: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center p-2 relative">
    <svg width="180" height="120" viewBox="0 0 180 120" aria-labelledby="segmentedDiscountsTitle">
      <title id="segmentedDiscountsTitle">Visualização de descontos segmentados para diferentes usuários</title>
      {/* User 1 - Generic */}
      <g transform="translate(20, 30)" role="group" aria-label="Usuário Genérico com 10% de desconto">
        <UserCircleIcon className="w-12 h-12 text-orange-400" />
        <rect x="5" y="50" width="40" height="18" rx="3" fill="#fb923c" />
        <text x="25" y="62" fontSize="10" fill="white" textAnchor="middle">-10%</text>
      </g>
      {/* User 2 - VIP */}
      <g transform="translate(70, 15)" role="group" aria-label="Usuário VIP com etiqueta VIP">
        <UserCircleIcon className="w-14 h-14 text-amber-500" />
        <StarIcon className="w-5 h-5 text-amber-400" x="28" y={-5} title="VIP Star"/>
        <rect x="10" y="58" width="35" height="18" rx="3" fill="#f59e0b" />
        <text x="27.5" y="70" fontSize="10" fill="white" textAnchor="middle">VIP</text>
      </g>
      {/* User 3 - Cart */}
      <g transform="translate(120, 35)" role="group" aria-label="Usuário com carrinho de compras e 15% de desconto">
        <UserCircleIcon className="w-10 h-10 text-sky-500" />
        <ShoppingCartIcon className="w-4 h-4 text-sky-400" x={30} y={0} title="Shopping Cart"/>
        <rect x="2" y="45" width="40" height="18" rx="3" fill="#38bdf8" />
        <text x="22" y="57" fontSize="10" fill="white" textAnchor="middle">-15%</text>
      </g>
    </svg>
  </div>
);

export const CampaignsVisual: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center p-4 relative" aria-label="Visualização de criação de campanha multicanal">
    {/* Central campaign UI element */}
    <div className="w-40 h-32 bg-white rounded-lg shadow-xl p-2 flex flex-col items-center border border-gray-300 z-10" role="application" aria-label="Interface de criação de campanha">
      <div className="w-full h-4 bg-orange-500 rounded-t-md mb-1.5"></div>
      <div className="w-full px-1 space-y-1">
        <div className="h-2 bg-gray-300 rounded-sm w-3/4" aria-hidden="true"></div>
        <div className="h-5 bg-gray-200 rounded-sm flex items-center justify-between px-1" aria-hidden="true">
            <div className="w-4 h-2 bg-green-400 rounded-sm"></div>
            <div className="w-3 h-2 bg-sky-400 rounded-sm"></div>
            <div className="w-5 h-2 bg-pink-400 rounded-sm"></div>
        </div>
        <div className="h-2 bg-gray-300 rounded-sm w-full" aria-hidden="true"></div>
         <div className="h-2 bg-gray-300 rounded-sm w-1/2" aria-hidden="true"></div>
      </div>
       <button className="mt-auto w-full text-xs py-1 bg-orange-500 text-white rounded-sm hover:bg-orange-600 transition-colors">Lançar</button>
    </div>

    {/* Surrounding channel icons */}
    {[
      { icon: <GlobeAltIcon className="w-5 h-5 text-sky-500" title="Canal Web" />, angle: -45, dist: 70 },
      { icon: <ChatBubbleLeftRightIcon className="w-5 h-5 text-green-500" title="Canal SMS/Chat" />, angle: 45, dist: 75 },
      { icon: <BellIcon className="w-5 h-5 text-yellow-500" title="Canal Notificação Push" />, angle: 135, dist: 70 },
      { icon: <EnvelopeIcon className="w-5 h-5 text-red-500" title="Canal Email" />, angle: 225, dist: 75 },
    ].map((item, idx) => (
      <React.Fragment key={idx}>
        <div
          className="absolute z-0 p-1.5 bg-white/70 backdrop-blur-sm rounded-full shadow-md"
          style={{
            left: `calc(50% + ${item.dist * Math.cos(item.angle * Math.PI / 180)}px - 0.75rem)`, // 0.75rem is half of p-1.5 effective size
            top: `calc(50% + ${item.dist * Math.sin(item.angle * Math.PI / 180)}px - 0.75rem)`,
          }}
          role="img"
          aria-label={item.icon.props.title}
        >
          {item.icon}
        </div>
      </React.Fragment>
    ))}
  </div>
);

export const AnalysisVisual: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center p-4 relative" aria-label="Visualização de Análise 360 com gráficos">
    <svg width="180" height="120" viewBox="0 0 180 120">
      <title>Gráficos de Análise 360</title>
      {/* Pie Chart */}
      <g transform="translate(35, 35)" role="img" aria-label="Gráfico de Pizza">
        <circle cx="25" cy="25" r="25" fill="#fb923c" opacity="0.3" />
        <path d="M25,25 L25,0 A25,25 0 0,1 50,25 z" fill="#fb923c" />
        <path d="M25,25 L50,25 A25,25 0 0,1 12,45 z" fill="#f97316" />
        <circle cx="25" cy="25" r="10" fill="#f8fafc" />
        <ChartPieIcon className="w-5 h-5 text-orange-600" x="15" y="15" />
      </g>
      {/* Bar Chart */}
      <g transform="translate(100, 20)" role="img" aria-label="Gráfico de Barras">
        <rect x="0" y="40" width="15" height="30" fill="#38bdf8" rx="2" />
        <rect x="20" y="25" width="15" height="45" fill="#38bdf8" rx="2" />
        <rect x="40" y="10" width="15" height="60" fill="#38bdf8" rx="2" />
        <ChartBarIcon className="w-5 h-5 text-sky-600" x="18" y="55" transform="rotate(90 25 60)"/>
      </g>
       {/* Trend Line */}
      <g transform="translate(20, 90)" role="img" aria-label="Gráfico de Tendência">
        <path d="M0,20 Q15,0 30,10 T60,5 L70,15" stroke="#10b981" strokeWidth="2" fill="none" />
        <ChartTrendingUpIcon className="w-5 h-5 text-green-500" x="65" y="-5"/>
      </g>
    </svg>
  </div>
);

export const SweepstakesVisual: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center p-4 space-y-3" aria-label="Visualização de Sorteios Inteligentes">
    <TicketIcon className="w-16 h-16 text-orange-500" title="Ícone Principal de Sorteio"/>
    <div className="flex space-x-4">
        <div className="p-3 bg-pink-100 rounded-full shadow-md" role="img" aria-label="Prêmio Surpresa">
            <GiftIcon className="w-7 h-7 text-pink-500"/>
        </div>
        <div className="p-3 bg-amber-100 rounded-full shadow-md" role="img" aria-label="Sorteio por Estrelas/Pontos">
            <StarIcon className="w-7 h-7 text-amber-500"/>
        </div>
        <div className="p-3 bg-sky-100 rounded-full shadow-md" role="img" aria-label="Sorteio de Tempo Limitado">
            <ClockIcon className="w-7 h-7 text-sky-500"/>
        </div>
    </div>
    <p className="text-sm text-gray-600 italic">Crie sorteios engajadores!</p>
  </div>
);

export const AdvancedAIVisual: React.FC = () => (
  <div className="w-full h-full flex items-center justify-center p-4 relative" aria-label="Visualização de Inteligência Artificial Avançada">
    <CpuChipIcon className="w-20 h-20 text-orange-500 opacity-80" title="Chip de IA Central" />
    {[
      { icon: <LightBulbIcon className="w-6 h-6" />, color: 'text-yellow-500', angle: 0, dist: 55, title: "Sugestões Inteligentes" },
      { icon: <ChatBubbleLeftEllipsisIcon className="w-6 h-6" />, color: 'text-sky-500', angle: 90, dist: 50, title: "Suporte com IA" },
      { icon: <MegaphoneIcon className="w-6 h-6" />, color: 'text-pink-500', angle: 180, dist: 55, title: "Campanhas Otimizadas por IA" },
      { icon: <ChartTrendingUpIcon className="w-6 h-6" />, color: 'text-green-500', angle: 270, dist: 50, title: "Análise Preditiva" },
    ].map((item, idx) => (
      <div 
        key={idx} 
        className={`absolute p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg ${item.color}`}
        style={{
            left: `calc(50% + ${item.dist * Math.cos(item.angle * Math.PI / 180)}px - 1rem)`, // 1rem is half of p-2 effective size
            top: `calc(50% + ${item.dist * Math.sin(item.angle * Math.PI / 180)}px - 1rem)`,
        }}
        role="img"
        aria-label={item.title}
        title={item.title}
      >
        {item.icon}
      </div>
    ))}
  </div>
);

export const SimpleOperationVisual: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center p-4 space-y-3" aria-label="Visualização de Operação Simples e Segura">
    <div className="flex items-center space-x-3">
      <CogIcon className="w-10 h-10 text-sky-500" title="Configuração Fácil"/>
      <ShieldCheckIcon className="w-14 h-14 text-green-500" title="Segurança Robusta"/>
      <WrenchScrewdriverIcon className="w-10 h-10 text-gray-500" title="Integração"/>
    </div>
    <div className="w-4/5 h-8 bg-white rounded-md shadow-md border border-gray-200 flex items-center px-2">
        <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
            <CheckCircleIcon className="w-3 h-3 text-white" title="Status OK"/>
        </div>
        <p className="ml-2 text-xs text-gray-600">Sistema integrado e operando.</p>
    </div>
     <p className="text-sm text-gray-600 italic">Fácil de usar, seguro e integrado.</p>
  </div>
);

export const CasesVisual: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center p-4 space-y-3" aria-label="Visualização de Histórias de Sucesso">
    <ClipboardDocumentCheckIcon className="w-16 h-16 text-orange-500" title="Ícone Principal de Histórias de Sucesso"/>
    <div className="flex space-x-2">
        <div className="w-16 h-10 bg-sky-100 rounded-md shadow flex items-center justify-center text-xs text-sky-700 font-semibold" role="img" aria-label="Case AI">AI</div>
        <div className="w-20 h-10 bg-green-100 rounded-md shadow flex items-center justify-center text-xs text-green-700 font-semibold" role="img" aria-label="Case Campanhas">Campanhas</div>
        <div className="w-24 h-10 bg-amber-100 rounded-md shadow flex items-center justify-center text-xs text-amber-700 font-semibold" role="img" aria-label="Case Promoções">Promoções</div>
    </div>
    <p className="text-sm text-gray-600 italic">Resultados comprovados!</p>
  </div>
);

export const DiagnosticAIVisual: React.FC = () => (
  <div className="w-full h-full flex items-center justify-around p-4" aria-label="Visualização do Diagnóstico Rápido de Fidelização">
    {/* Questionnaire part */}
    <div className="w-2/5 flex flex-col items-center" role="img" aria-label="Questionário">
      <ClipboardDocumentCheckIcon className="w-10 h-10 text-orange-500 mb-2" />
      <div className="w-full bg-white p-1.5 rounded-md shadow-sm border border-gray-200 space-y-1.5">
        <div className="flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-1.5 w-10/12 bg-gray-200 rounded-sm"></div>
        </div>
        <div className="flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-1.5 w-8/12 bg-gray-200 rounded-sm"></div>
        </div>
        <div className="flex items-center space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 bg-white"></div>
          <div className="h-1.5 w-10/12 bg-gray-200 rounded-sm"></div>
        </div>
      </div>
    </div>
    <ArrowRightIcon className="w-6 h-6 text-gray-400" />
    {/* Result part */}
    <div className="w-2/5 flex flex-col items-center" role="img" aria-label="Resultado com pontuação de 62%">
      <svg viewBox="0 0 36 36" className="w-14 h-14">
        <path
          className="text-gray-200"
          strokeWidth="3.8"
          fill="none"
          stroke="currentColor"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className="text-orange-500"
          strokeWidth="3.8"
          strokeDasharray="62, 100"
          strokeLinecap="round"
          fill="none"
          stroke="currentColor"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <text x="18" y="22" textAnchor="middle" className="text-sm font-bold fill-current text-gray-700">62%</text>
      </svg>
      <p className="text-xs font-semibold text-orange-600 mt-1">Preparado</p>
    </div>
  </div>
);
