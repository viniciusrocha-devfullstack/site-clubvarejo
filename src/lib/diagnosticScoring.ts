// diagnosticScoring.ts — Algoritmo de scoring por dimensão, classificação e estimativa de ROI

import type { Dimension } from './diagnosticConfig';
import {
  CLASSIFICATIONS,
  REVENUE_MIDPOINTS,
  SEGMENT_BENCHMARKS,
  RECOMMENDATIONS,
} from './diagnosticConfig';

export type Answers = Record<string, string | string[]>;

export interface DimensionScore {
  dimension: Dimension;
  label: string;
  score: number; // 0-100
  maxPoints: number;
  earnedPoints: number;
}

export interface DiagnosticResult {
  overall: number;
  dimensions: DimensionScore[];
  classification: typeof CLASSIFICATIONS[number];
  roiEstimate: number;
  segmentBenchmark: number;
  recommendations: typeof RECOMMENDATIONS[number][];
}

// --- Scoring rules per question ---

function scoreQuestion(questionId: string, answer: string | string[]): number {
  const val = typeof answer === 'string' ? answer : '';
  const arr = Array.isArray(answer) ? answer : [];

  switch (questionId) {
    // Conhecimento do Cliente
    case 'monthly_customers':
      return val === 'nao_sei' ? 0 : 10;
    case 'avg_ticket':
      return val === 'nao_sei' ? 0 : 10;
    case 'identify_best':
      if (val === 'nao') return 0;
      if (val === 'intuicao') return 5;
      return 10; // com_dados
    case 'loyalty_program':
      if (val === 'nao') return 0;
      if (val === 'cartao_papel') return 4;
      if (val === 'digital') return 8;
      return 10; // cashback

    // Marketing & Comunicação
    case 'channels': {
      const selected = arr.filter(v => v !== 'nenhum');
      if (selected.length === 0) return 0;
      if (selected.length === 1) return 3;
      if (selected.length === 2) return 6;
      return 10; // 3+
    }
    case 'promo_frequency':
      if (val === 'nao_faco') return 0;
      if (val === 'esporadico') return 3;
      if (val === 'semanal') return 7;
      return 10; // diario
    case 'personalization':
      if (val === 'nunca') return 0;
      if (val === 'as_vezes') return 5;
      return 10; // sempre

    // Inteligência de Dados
    case 'crm':
      if (val === 'nao') return 0;
      if (val === 'planilha') return 4;
      return 10; // software
    case 'metrics':
      if (val === 'nao') return 0;
      if (val === 'parcialmente') return 5;
      return 10; // sim
    case 'reports':
      if (val === 'nao') return 0;
      if (val === 'basicos') return 5;
      return 10; // detalhados

    default:
      return 0;
  }
}

const DIMENSION_QUESTIONS: Record<Dimension, string[]> = {
  customer: ['monthly_customers', 'avg_ticket', 'identify_best', 'loyalty_program'],
  marketing: ['channels', 'promo_frequency', 'personalization'],
  data: ['crm', 'metrics', 'reports'],
};

const DIMENSION_MAX: Record<Dimension, number> = {
  customer: 40, // 10+10+10+10
  marketing: 30, // 10+10+10
  data: 30,      // 10+10+10
};

const DIMENSION_LABELS_MAP: Record<Dimension, string> = {
  customer: 'Conhecimento do Cliente',
  marketing: 'Marketing & Comunicação',
  data: 'Inteligência de Dados',
};

export function calculateScores(answers: Answers): DiagnosticResult {
  const dimensions: DimensionScore[] = (Object.keys(DIMENSION_QUESTIONS) as Dimension[]).map(dim => {
    const qIds = DIMENSION_QUESTIONS[dim];
    const maxPoints = DIMENSION_MAX[dim];
    let earnedPoints = 0;

    for (const qId of qIds) {
      const answer = answers[qId];
      if (answer !== undefined) {
        earnedPoints += scoreQuestion(qId, answer);
      }
    }

    const score = Math.round((earnedPoints / maxPoints) * 100);

    return {
      dimension: dim,
      label: DIMENSION_LABELS_MAP[dim],
      score,
      maxPoints,
      earnedPoints,
    };
  });

  // Overall = média simples das 3 dimensões (33/33/33)
  const overall = Math.round(dimensions.reduce((sum, d) => sum + d.score, 0) / dimensions.length);

  // Classificação
  const classification = CLASSIFICATIONS.find(
    c => overall >= c.range[0] && overall <= c.range[1]
  ) || CLASSIFICATIONS[0];

  // ROI — usando midpoint do faturamento × 12%
  const revenueKey = (answers.revenue as string) || 'ate_50k';
  const midpoint = REVENUE_MIDPOINTS[revenueKey] || 30000;
  const roiEstimate = Math.round(midpoint * 0.12);

  // Benchmark do segmento
  const segment = (answers.segment as string) || 'outro';
  const segmentBenchmark = SEGMENT_BENCHMARKS[segment] || 35;

  // Recomendações — top 3 das dimensões mais fracas
  const triggered = RECOMMENDATIONS.filter(rec => {
    const answer = answers[rec.questionId];
    if (!answer) return false;
    if (Array.isArray(answer)) {
      // Para multi-select (channels): trigger se "nenhum" for selecionado ou se array inclui algum trigger
      return rec.triggerValues.some(tv => answer.includes(tv));
    }
    return rec.triggerValues.includes(answer);
  });

  // Ordenar por dimensão com menor score, pegar top 3
  const dimScoreMap = Object.fromEntries(dimensions.map(d => [d.dimension, d.score]));
  triggered.sort((a, b) => (dimScoreMap[a.dimension] || 0) - (dimScoreMap[b.dimension] || 0));
  const recommendations = triggered.slice(0, 3);

  return {
    overall,
    dimensions,
    classification,
    roiEstimate,
    segmentBenchmark,
    recommendations,
  };
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
