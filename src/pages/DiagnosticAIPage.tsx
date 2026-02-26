import React, { useState, useMemo, useCallback, useEffect } from 'react';
import {
  ArrowLeftIcon, ArrowRightIcon, LightBulbIcon, ChartBarIcon,
  MegaphoneIcon, CheckIcon, UserCircleIcon, PhoneIcon, EnvelopeIcon,
  BriefcaseIcon, BuildingOfficeIcon, SparklesIcon,
} from '../components/icons';
import type { Page } from '../App';
import { buildWhatsAppUrl } from '../lib/constants';
import { supabase } from '../lib/supabaseClient';
import {
  DIAGNOSTIC_STEPS, TOTAL_QUESTIONS, SEGMENT_BENCHMARKS,
  type DiagnosticQuestion,
} from '../lib/diagnosticConfig';
import {
  calculateScores, formatCurrency,
  type Answers, type DiagnosticResult,
} from '../lib/diagnosticScoring';

const WHATSAPP_DEMO_URL = buildWhatsAppUrl('Oi, fiz o Diagnóstico de Maturidade e quero agendar uma demonstração!');
const TOTAL_WIZARD_STEPS = DIAGNOSTIC_STEPS.length + 2; // 4 question steps + lead capture + result

interface DiagnosticAIPageProps {
  onNavigateBack: () => void;
  onNavigate: (page: Page, payload?: any) => void;
}

// --- Lead Capture Form Data ---
interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  role: string;
  cnpj: string;
}

// --- Progress Bar ---
const ProgressBar: React.FC<{ current: number; total: number }> = ({ current, total }) => {
  const pct = Math.min((current / total) * 100, 100);
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between text-xs text-gray-400 mb-1.5">
        <span>Etapa {Math.min(current, total)} de {total}</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-orange-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

// --- Score Gauge (SVG) ---
const ScoreGauge: React.FC<{ score: number; color: string }> = ({ score, color }) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="160" height="160" viewBox="0 0 120 120" className="transform -rotate-90">
        <circle
          stroke="#E5E7EB"
          strokeWidth="10"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
        />
        <circle
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="60"
          cy="60"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 1.2s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-gray-800">{score}</span>
        <span className="text-sm text-gray-500">de 100</span>
      </div>
    </div>
  );
};

// --- Dimension Bar ---
const DimensionBar: React.FC<{
  label: string;
  score: number;
  benchmark: number;
  color: string;
}> = ({ label, score, benchmark, color }) => {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="mb-5">
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="font-semibold text-gray-800">{score}%</span>
      </div>
      <div className="relative w-full h-4 bg-gray-100 rounded-full overflow-visible">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: animated ? `${score}%` : '0%', backgroundColor: color }}
        />
        {/* Benchmark marker */}
        <div
          className="absolute top-0 h-full w-0.5 border-l-2 border-dashed border-gray-400"
          style={{ left: `${benchmark}%` }}
          title={`Média do segmento: ${benchmark}%`}
        />
      </div>
    </div>
  );
};

// --- Recommendation Icon ---
const RecommendationIcon: React.FC<{ type: 'lightbulb' | 'chart' | 'megaphone' }> = ({ type }) => {
  const cls = "w-6 h-6 text-orange-500 flex-shrink-0";
  if (type === 'chart') return <ChartBarIcon className={cls} />;
  if (type === 'megaphone') return <MegaphoneIcon className={cls} />;
  return <LightBulbIcon className={cls} />;
};

// --- Option Button (single select) ---
const OptionButton: React.FC<{
  selected: boolean;
  label: string;
  onClick: () => void;
}> = ({ selected, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all duration-200 ${
      selected
        ? 'border-orange-500 bg-orange-50 text-gray-900 shadow-sm'
        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
    }`}
  >
    <div className="flex items-center gap-3">
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
        selected ? 'border-orange-500 bg-orange-500' : 'border-gray-300'
      }`}>
        {selected && <CheckIcon className="w-3 h-3 text-white" />}
      </div>
      <span className="font-medium text-sm">{label}</span>
    </div>
  </button>
);

// --- Chip (multi select) ---
const ChipButton: React.FC<{
  selected: boolean;
  label: string;
  onClick: () => void;
}> = ({ selected, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-all duration-200 ${
      selected
        ? 'border-orange-500 bg-orange-500 text-white shadow-sm'
        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
    }`}
  >
    {label}
  </button>
);

// --- Question Renderer ---
const QuestionBlock: React.FC<{
  question: DiagnosticQuestion;
  answer: string | string[] | undefined;
  onAnswer: (questionId: string, value: string | string[]) => void;
  index: number;
}> = ({ question, answer, onAnswer, index }) => {
  if (question.type === 'multi') {
    const selected = (answer as string[]) || [];
    const handleToggle = (val: string) => {
      // "Nenhum" is exclusive
      if (val === 'nenhum') {
        onAnswer(question.id, ['nenhum']);
        return;
      }
      let next = selected.filter(v => v !== 'nenhum');
      if (next.includes(val)) {
        next = next.filter(v => v !== val);
      } else {
        next = [...next, val];
      }
      onAnswer(question.id, next.length > 0 ? next : []);
    };

    return (
      <div className="mb-6">
        <p className="text-base font-semibold text-gray-800 mb-3">
          <span className="text-orange-500 mr-1">{index}.</span>
          {question.text}
        </p>
        <div className="flex flex-wrap gap-2">
          {question.options.map(opt => (
            <ChipButton
              key={opt.value}
              label={opt.label}
              selected={selected.includes(opt.value)}
              onClick={() => handleToggle(opt.value)}
            />
          ))}
        </div>
      </div>
    );
  }

  // Single select
  const currentVal = answer as string | undefined;
  return (
    <div className="mb-6">
      <p className="text-base font-semibold text-gray-800 mb-3">
        <span className="text-orange-500 mr-1">{index}.</span>
        {question.text}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.options.map(opt => (
          <OptionButton
            key={opt.value}
            label={opt.label}
            selected={currentVal === opt.value}
            onClick={() => onAnswer(question.id, opt.value)}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export const DiagnosticAIPage: React.FC<DiagnosticAIPageProps> = ({ onNavigateBack }) => {
  // wizardStep: 0..3 = question steps, 4 = lead capture, 5 = result
  const [wizardStep, setWizardStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [leadForm, setLeadForm] = useState<LeadFormData>({ name: '', phone: '', email: '', role: '', cnpj: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('left');

  // Question numbering offset per step
  const questionOffset = useMemo(() => {
    let offset = 0;
    return DIAGNOSTIC_STEPS.map(step => {
      const current = offset;
      offset += step.questions.length;
      return current;
    });
  }, []);

  // Is current question step fully answered?
  const isStepComplete = useCallback((stepIdx: number) => {
    if (stepIdx >= DIAGNOSTIC_STEPS.length) return true;
    const step = DIAGNOSTIC_STEPS[stepIdx];
    return step.questions.every(q => {
      const a = answers[q.id];
      if (q.type === 'multi') return Array.isArray(a) && a.length > 0;
      return typeof a === 'string' && a.length > 0;
    });
  }, [answers]);

  const handleAnswer = useCallback((questionId: string, value: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  }, []);

  const goNext = useCallback(() => {
    setSlideDir('left');
    setWizardStep(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setSlideDir('right');
    setWizardStep(prev => Math.max(0, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Lead capture submission
  const handleLeadSubmit = useCallback(async () => {
    if (!leadForm.name.trim() || !leadForm.phone.trim()) {
      setLeadError('Nome e telefone são obrigatórios.');
      return;
    }
    setIsSubmitting(true);
    setLeadError(null);

    const scores = calculateScores(answers);
    setResult(scores);

    const payload = {
      name: leadForm.name.trim(),
      phone: leadForm.phone.trim(),
      email: leadForm.email.trim() || null,
      role: leadForm.role.trim() || null,
      cnpj: leadForm.cnpj.trim() || null,
      source: 'diagnostic_v2',
      diagnostic_data: {
        answers,
        scores: {
          overall: scores.overall,
          customer: scores.dimensions.find(d => d.dimension === 'customer')?.score ?? 0,
          marketing: scores.dimensions.find(d => d.dimension === 'marketing')?.score ?? 0,
          data: scores.dimensions.find(d => d.dimension === 'data')?.score ?? 0,
        },
        classification: scores.classification.key,
        roi_estimate: scores.roiEstimate,
      },
    };

    try {
      const { error } = await supabase.from('leads').insert([payload]);
      if (error) {
        console.warn('Supabase save failed:', error.message);
      }
    } catch {
      console.warn('Supabase unavailable');
    }

    // Sempre mostra o resultado, independente do Supabase
    setIsSubmitting(false);
    setSlideDir('left');
    setWizardStep(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [leadForm, answers]);

  const handleReset = useCallback(() => {
    setAnswers({});
    setLeadForm({ name: '', phone: '', email: '', role: '', cnpj: '' });
    setResult(null);
    setWizardStep(0);
    window.scrollTo({ top: 0 });
  }, []);

  // --- Slide animation class (using existing Tailwind theme keyframes) ---
  const slideClass = slideDir === 'left'
    ? 'animate-slide-in-left'
    : 'animate-slide-in-right';

  // ============================================================
  // RENDER: RESULT VIEW (step 5)
  // ============================================================
  if (wizardStep === 5 && result) {
    const segment = (answers.segment as string) || 'outro';
    const benchmarkScore = SEGMENT_BENCHMARKS[segment] || 35;
    const revenueLabel = DIAGNOSTIC_STEPS[0].questions.find(q => q.id === 'revenue')
      ?.options.find(o => o.value === answers.revenue)?.label || '';

    return (
      <div className="bg-[#FAFAF8] min-h-screen py-10 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <button
            onClick={onNavigateBack}
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-6 group transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Voltar para Home
          </button>

          <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold mb-4">
                <SparklesIcon className="w-3.5 h-3.5" />
                Relatório de Maturidade
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Seu Diagnóstico de Fidelização
              </h1>
              <p className="mt-2 text-gray-500">
                Veja como seu negócio se compara ao mercado e onde estão as oportunidades.
              </p>
            </div>

            {/* Score Gauge */}
            <div className="flex flex-col items-center mb-8">
              <ScoreGauge score={result.overall} color={result.classification.color} />
              <div className="mt-4 text-center">
                <span
                  className="inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: result.classification.color }}
                >
                  {result.classification.label}
                </span>
                <p className="mt-3 text-gray-600 max-w-md mx-auto">{result.classification.description}</p>
              </div>
            </div>

            {/* Dimension Bars */}
            <div className="mb-8 p-5 bg-gray-50 rounded-xl">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Score por Dimensão</h2>
              {result.dimensions.map(dim => (
                <DimensionBar
                  key={dim.dimension}
                  label={dim.label}
                  score={dim.score}
                  benchmark={benchmarkScore}
                  color={result.classification.color}
                />
              ))}
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                <div className="w-4 h-0.5 border-t-2 border-dashed border-gray-400" />
                <span>Média do segmento ({segment})</span>
              </div>
            </div>

            {/* ROI Estimate */}
            <div className="mb-8 p-5 bg-orange-50 rounded-xl border border-orange-200">
              <h2 className="text-sm font-semibold text-orange-700 uppercase tracking-wider mb-2">Potencial Estimado</h2>
              <p className="text-3xl font-extrabold text-orange-600">
                {formatCurrency(result.roiEstimate)}<span className="text-lg font-semibold">/mês</span>
              </p>
              <p className="mt-2 text-sm text-orange-700/80">
                {revenueLabel && <>Com faturamento de <strong>{revenueLabel}</strong>, estimamos que você poderia recuperar até{' '}
                <strong>{formatCurrency(result.roiEstimate)}/mês</strong> em clientes que não retornam.</>}
                {!revenueLabel && <>Estimativa baseada no perfil informado. Varejistas sem programa de fidelidade perdem ~12% do faturamento em clientes que não retornam.</>}
              </p>
            </div>

            {/* Recommendations */}
            {result.recommendations.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Top Recomendações</h2>
                <div className="space-y-3">
                  {result.recommendations.map((rec, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                      <RecommendationIcon type={rec.icon} />
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">{rec.title}</h3>
                        <p className="text-sm text-gray-600 mt-0.5">{rec.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={handleReset}
                className="w-full sm:w-auto px-6 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors text-sm"
              >
                Refazer Diagnóstico
              </button>
              <button
                onClick={() => window.open(WHATSAPP_DEMO_URL, '_blank')}
                className="w-full sm:w-auto group bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-orange-500/20 transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Agendar Demo Grátis
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER: LEAD CAPTURE (step 4)
  // ============================================================
  if (wizardStep === 4) {
    const inputBase = "block w-full px-4 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 shadow-sm transition-colors border-gray-200 focus:border-orange-500 focus:ring-orange-500/30";

    return (
      <div className="bg-[#FAFAF8] min-h-screen py-10 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <button
            onClick={onNavigateBack}
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-6 group transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
            Voltar para Home
          </button>

          <div className={`bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-100 ${slideClass}`}>
            <ProgressBar current={5} total={TOTAL_WIZARD_STEPS - 1} />

            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Quase lá!</h1>
              <p className="mt-2 text-gray-500">
                Preencha seus dados para desbloquear o resultado completo.
              </p>
            </div>

            {leadError && (
              <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {leadError}
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Nome completo <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <UserCircleIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={leadForm.name}
                      onChange={e => setLeadForm(p => ({ ...p, name: e.target.value }))}
                      className={`${inputBase} pl-10`}
                      placeholder="Seu nome completo"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Telefone <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <PhoneIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      value={leadForm.phone}
                      onChange={e => setLeadForm(p => ({ ...p, phone: e.target.value }))}
                      className={`${inputBase} pl-10`}
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={leadForm.email}
                      onChange={e => setLeadForm(p => ({ ...p, email: e.target.value }))}
                      className={`${inputBase} pl-10`}
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Cargo</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <BriefcaseIcon className="w-4 h-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={leadForm.role}
                      onChange={e => setLeadForm(p => ({ ...p, role: e.target.value }))}
                      className={`${inputBase} pl-10`}
                      placeholder="Ex: Proprietário, Gerente"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">CNPJ</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <BuildingOfficeIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={leadForm.cnpj}
                    onChange={e => setLeadForm(p => ({ ...p, cnpj: e.target.value }))}
                    className={`${inputBase} pl-10`}
                    placeholder="00.000.000/0000-00"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-8">
              <button
                onClick={goBack}
                className="px-5 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors text-sm"
              >
                Voltar
              </button>
              <button
                onClick={handleLeadSubmit}
                disabled={isSubmitting}
                className="flex-1 group flex justify-center items-center py-3 px-4 rounded-xl text-base font-semibold text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {isSubmitting ? 'Processando...' : 'Ver meu resultado'}
                {!isSubmitting && <ArrowRightIcon className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
              </button>
            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
              Seus dados estão seguros. <span className="text-red-400">*</span> Campos obrigatórios.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER: QUESTION STEPS (0-3)
  // ============================================================
  const currentStep = DIAGNOSTIC_STEPS[wizardStep];
  const stepComplete = isStepComplete(wizardStep);

  return (
    <div className="bg-[#FAFAF8] min-h-screen py-10 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <button
          onClick={wizardStep === 0 ? onNavigateBack : goBack}
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-6 group transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          {wizardStep === 0 ? 'Voltar para Home' : 'Voltar'}
        </button>

        <div className={`bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-gray-100 ${slideClass}`} key={wizardStep}>
          <ProgressBar current={wizardStep + 1} total={TOTAL_WIZARD_STEPS - 1} />

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{currentStep.title}</h1>
            <p className="mt-2 text-gray-500">{currentStep.subtitle}</p>
          </div>

          <div>
            {currentStep.questions.map((q, i) => (
              <QuestionBlock
                key={q.id}
                question={q}
                answer={answers[q.id]}
                onAnswer={handleAnswer}
                index={questionOffset[wizardStep] + i + 1}
              />
            ))}
          </div>

          <div className="flex items-center gap-3 mt-6">
            {wizardStep > 0 && (
              <button
                onClick={goBack}
                className="px-5 py-3 border border-gray-200 rounded-xl font-medium text-gray-600 hover:bg-gray-50 transition-colors text-sm"
              >
                Voltar
              </button>
            )}
            <button
              onClick={goNext}
              disabled={!stepComplete}
              className="flex-1 group flex justify-center items-center py-3 px-4 rounded-xl text-base font-semibold text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0"
            >
              {wizardStep === DIAGNOSTIC_STEPS.length - 1 ? 'Preencher dados' : 'Próximo'}
              <ArrowRightIcon className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="flex justify-center mt-4">
            <span className="text-xs text-gray-400">
              {TOTAL_QUESTIONS - questionOffset[wizardStep] - currentStep.questions.length} perguntas restantes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
