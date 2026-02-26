// diagnosticConfig.ts — Perguntas, opções, dimensões, benchmarks e recomendações do Diagnóstico de Maturidade

export type QuestionType = 'single' | 'multi';

export interface QuestionOption {
  value: string;
  label: string;
}

export interface DiagnosticQuestion {
  id: string;
  text: string;
  type: QuestionType;
  options: QuestionOption[];
  /** Para single-select com campo "Outro" */
  allowOther?: boolean;
}

export interface DiagnosticStep {
  title: string;
  subtitle: string;
  questions: DiagnosticQuestion[];
}

export const DIAGNOSTIC_STEPS: DiagnosticStep[] = [
  {
    title: 'Perfil do Negócio',
    subtitle: 'Conte um pouco sobre sua operação',
    questions: [
      {
        id: 'segment',
        text: 'Qual o segmento principal do seu negócio?',
        type: 'single',
        options: [
          { value: 'padaria', label: 'Padaria' },
          { value: 'supermercado', label: 'Supermercado' },
          { value: 'conveniencia', label: 'Conveniência' },
          { value: 'hortifruti', label: 'Hortifruti' },
          { value: 'acougue', label: 'Açougue' },
          { value: 'outro', label: 'Outro' },
        ],
      },
      {
        id: 'stores',
        text: 'Quantas lojas você possui?',
        type: 'single',
        options: [
          { value: '1', label: '1 loja' },
          { value: '2-3', label: '2 a 3 lojas' },
          { value: '4-10', label: '4 a 10 lojas' },
          { value: '10+', label: 'Mais de 10' },
        ],
      },
      {
        id: 'revenue',
        text: 'Qual o faturamento mensal médio?',
        type: 'single',
        options: [
          { value: 'ate_50k', label: 'Até R$50 mil' },
          { value: '50_100k', label: 'R$50 a R$100 mil' },
          { value: '100_300k', label: 'R$100 a R$300 mil' },
          { value: '300_500k', label: 'R$300 a R$500 mil' },
          { value: '500k+', label: 'Acima de R$500 mil' },
        ],
      },
      {
        id: 'erp',
        text: 'Qual ERP você utiliza?',
        type: 'single',
        allowOther: true,
        options: [
          { value: 'linear', label: 'Linear' },
          { value: 'avanco', label: 'Avanço' },
          { value: 'tecnoweb', label: 'Tecnoweb' },
          { value: 'outro', label: 'Outro' },
        ],
      },
    ],
  },
  {
    title: 'Conhecimento do Cliente',
    subtitle: 'O quanto você conhece quem compra na sua loja?',
    questions: [
      {
        id: 'monthly_customers',
        text: 'Quantos clientes únicos passam pela sua loja por mês?',
        type: 'single',
        options: [
          { value: 'ate_500', label: 'Até 500' },
          { value: '500_1k', label: '500 a 1.000' },
          { value: '1k_3k', label: '1.000 a 3.000' },
          { value: '3k_5k', label: '3.000 a 5.000' },
          { value: '5k+', label: 'Mais de 5.000' },
          { value: 'nao_sei', label: 'Não sei' },
        ],
      },
      {
        id: 'avg_ticket',
        text: 'Qual o ticket médio estimado das compras?',
        type: 'single',
        options: [
          { value: 'ate_20', label: 'Até R$20' },
          { value: '20_50', label: 'R$20 a R$50' },
          { value: '50_100', label: 'R$50 a R$100' },
          { value: '100_200', label: 'R$100 a R$200' },
          { value: '200+', label: 'Acima de R$200' },
          { value: 'nao_sei', label: 'Não sei' },
        ],
      },
      {
        id: 'identify_best',
        text: 'Você consegue identificar seus melhores clientes?',
        type: 'single',
        options: [
          { value: 'com_dados', label: 'Sim, com dados' },
          { value: 'intuicao', label: 'Sim, por intuição' },
          { value: 'nao', label: 'Não' },
        ],
      },
      {
        id: 'loyalty_program',
        text: 'Você tem algum programa de fidelidade?',
        type: 'single',
        options: [
          { value: 'nao', label: 'Não tenho' },
          { value: 'cartao_papel', label: 'Cartão de papel' },
          { value: 'digital', label: 'Digital (app/sistema)' },
          { value: 'cashback', label: 'Cashback' },
        ],
      },
    ],
  },
  {
    title: 'Marketing & Comunicação',
    subtitle: 'Como você se relaciona com seus clientes?',
    questions: [
      {
        id: 'channels',
        text: 'Por quais canais você se comunica com clientes?',
        type: 'multi',
        options: [
          { value: 'nenhum', label: 'Nenhum' },
          { value: 'whatsapp', label: 'WhatsApp manual' },
          { value: 'sms', label: 'SMS' },
          { value: 'email', label: 'Email' },
          { value: 'redes_sociais', label: 'Redes sociais' },
          { value: 'app', label: 'App próprio' },
        ],
      },
      {
        id: 'promo_frequency',
        text: 'Com que frequência você faz promoções?',
        type: 'single',
        options: [
          { value: 'nao_faco', label: 'Não faço' },
          { value: 'esporadico', label: 'Esporádico' },
          { value: 'semanal', label: 'Semanal' },
          { value: 'diario', label: 'Diário' },
        ],
      },
      {
        id: 'personalization',
        text: 'Você personaliza promoções por perfil de cliente?',
        type: 'single',
        options: [
          { value: 'nunca', label: 'Nunca' },
          { value: 'as_vezes', label: 'Às vezes' },
          { value: 'sempre', label: 'Sempre' },
        ],
      },
    ],
  },
  {
    title: 'Inteligência de Dados',
    subtitle: 'O quanto dados orientam suas decisões?',
    questions: [
      {
        id: 'crm',
        text: 'Você usa algum sistema de CRM?',
        type: 'single',
        options: [
          { value: 'nao', label: 'Não' },
          { value: 'planilha', label: 'Planilha' },
          { value: 'software', label: 'Software dedicado' },
        ],
      },
      {
        id: 'metrics',
        text: 'Você acompanha métricas como ticket médio, recorrência e churn?',
        type: 'single',
        options: [
          { value: 'nao', label: 'Não' },
          { value: 'parcialmente', label: 'Parcialmente' },
          { value: 'sim', label: 'Sim' },
        ],
      },
      {
        id: 'reports',
        text: 'Você tem relatórios de vendas por produto e por cliente?',
        type: 'single',
        options: [
          { value: 'nao', label: 'Não' },
          { value: 'basicos', label: 'Sim, básicos' },
          { value: 'detalhados', label: 'Sim, detalhados' },
        ],
      },
    ],
  },
];

export const TOTAL_QUESTIONS = DIAGNOSTIC_STEPS.reduce((sum, s) => sum + s.questions.length, 0);

// Benchmarks médios por segmento (hardcoded)
export const SEGMENT_BENCHMARKS: Record<string, number> = {
  padaria: 32,
  supermercado: 45,
  conveniencia: 38,
  hortifruti: 28,
  acougue: 25,
  outro: 35,
};

// Faixas de faturamento → midpoint para cálculo de ROI
export const REVENUE_MIDPOINTS: Record<string, number> = {
  ate_50k: 30000,
  '50_100k': 75000,
  '100_300k': 200000,
  '300_500k': 400000,
  '500k+': 650000,
};

// Classificações por faixa de score
export interface Classification {
  key: string;
  label: string;
  range: [number, number];
  description: string;
  color: string;
}

export const CLASSIFICATIONS: Classification[] = [
  {
    key: 'iniciante',
    label: 'Iniciante',
    range: [0, 25],
    description: 'Sua loja ainda opera no escuro. Há muito potencial inexplorado.',
    color: '#EF4444', // red-500
  },
  {
    key: 'em_desenvolvimento',
    label: 'Em Desenvolvimento',
    range: [26, 50],
    description: 'Você já dá os primeiros passos, mas falta estrutura.',
    color: '#F97316', // orange-500
  },
  {
    key: 'intermediario',
    label: 'Intermediário',
    range: [51, 75],
    description: 'Boa base, mas há oportunidades claras de otimização.',
    color: '#EAB308', // yellow-500
  },
  {
    key: 'avancado',
    label: 'Avançado',
    range: [76, 100],
    description: 'Parabéns! Você está acima da média. Veja como ir ainda mais longe.',
    color: '#22C55E', // green-500
  },
];

// Dimensões scoráveis
export type Dimension = 'customer' | 'marketing' | 'data';

export const DIMENSION_LABELS: Record<Dimension, string> = {
  customer: 'Conhecimento do Cliente',
  marketing: 'Marketing & Comunicação',
  data: 'Inteligência de Dados',
};

// Recomendações baseadas nas respostas mais fracas
export interface Recommendation {
  dimension: Dimension;
  questionId: string;
  /** Valores que disparam a recomendação */
  triggerValues: string[];
  icon: 'lightbulb' | 'chart' | 'megaphone';
  title: string;
  text: string;
}

export const RECOMMENDATIONS: Recommendation[] = [
  // Conhecimento do Cliente
  {
    dimension: 'customer',
    questionId: 'monthly_customers',
    triggerValues: ['nao_sei'],
    icon: 'chart',
    title: 'Conheça seu fluxo de clientes',
    text: 'Sem saber quantos clientes passam pela loja, fica impossível medir recorrência. Um programa de fidelidade digital resolve isso automaticamente.',
  },
  {
    dimension: 'customer',
    questionId: 'avg_ticket',
    triggerValues: ['nao_sei'],
    icon: 'chart',
    title: 'Mapeie seu ticket médio',
    text: 'Conhecer o ticket médio por perfil de cliente abre portas para ações de cross-sell e up-sell que aumentam o valor de cada compra.',
  },
  {
    dimension: 'customer',
    questionId: 'identify_best',
    triggerValues: ['nao', 'intuicao'],
    icon: 'lightbulb',
    title: 'Identifique seus melhores clientes com dados',
    text: 'Intuição ajuda, mas dados revelam padrões invisíveis. Clientes VIP geram até 5x mais receita — e merecem tratamento especial.',
  },
  {
    dimension: 'customer',
    questionId: 'loyalty_program',
    triggerValues: ['nao', 'cartao_papel'],
    icon: 'lightbulb',
    title: 'Implemente fidelidade digital',
    text: 'Cartões de papel se perdem. Um programa digital identifica clientes automaticamente e gera dados valiosos para personalizar ofertas.',
  },
  // Marketing & Comunicação
  {
    dimension: 'marketing',
    questionId: 'channels',
    triggerValues: ['nenhum'],
    icon: 'megaphone',
    title: 'Abra canais de comunicação',
    text: 'Sem canal direto com o cliente, toda promoção depende de ele passar pela loja. WhatsApp e SMS levam a oferta certa no momento certo.',
  },
  {
    dimension: 'marketing',
    questionId: 'promo_frequency',
    triggerValues: ['nao_faco', 'esporadico'],
    icon: 'megaphone',
    title: 'Aumente a frequência de promoções',
    text: 'Promoções regulares mantêm sua loja na mente do cliente. Varejistas com promoções semanais têm até 40% mais recorrência.',
  },
  {
    dimension: 'marketing',
    questionId: 'personalization',
    triggerValues: ['nunca'],
    icon: 'megaphone',
    title: 'Personalize suas ofertas',
    text: 'Promoções genéricas convertem pouco. Com dados de compra, você oferece o produto certo para quem realmente quer comprar.',
  },
  // Inteligência de Dados
  {
    dimension: 'data',
    questionId: 'crm',
    triggerValues: ['nao'],
    icon: 'chart',
    title: 'Centralize dados em um CRM',
    text: 'Sem CRM, informações ficam espalhadas ou perdidas. Centralizar dados é o primeiro passo para tomar decisões baseadas em evidência.',
  },
  {
    dimension: 'data',
    questionId: 'metrics',
    triggerValues: ['nao'],
    icon: 'chart',
    title: 'Comece a acompanhar métricas-chave',
    text: 'Ticket médio, recorrência e churn são os 3 números que todo varejista precisa saber. Quem mede, melhora.',
  },
  {
    dimension: 'data',
    questionId: 'reports',
    triggerValues: ['nao'],
    icon: 'chart',
    title: 'Gere relatórios de vendas detalhados',
    text: 'Relatórios por produto e por cliente revelam o que vende mais, quem compra mais e onde estão as oportunidades escondidas.',
  },
];
