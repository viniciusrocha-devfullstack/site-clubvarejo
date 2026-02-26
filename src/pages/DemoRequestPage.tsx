
import React, { useState } from 'react';
import {
  ArrowLeftIcon, ArrowRightIcon, UserCircleIcon, EnvelopeIcon, PhoneIcon,
  BuildingOfficeIcon, CubeIcon, LightBulbIcon, ClockIcon, CheckCircleIcon
} from '../components/icons';
import { supabase } from '../lib/supabaseClient';
import { WHATSAPP_NUMBER } from '../lib/constants';

const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

interface DemoRequestPageProps {
  onNavigateBack: () => void;
}

interface DemoFormData {
  fullName: string;
  corporateEmail: string;
  phone: string;
  companyName: string;
  numberOfStores: string;
  mainInterest: string;
  contactTime: string;
}

const initialFormData: DemoFormData = {
    fullName: '',
    corporateEmail: '',
    phone: '',
    companyName: '',
    numberOfStores: '',
    mainInterest: '',
    contactTime: '',
};

const buildDemoWhatsAppUrl = (data: DemoFormData): string => {
  const msg = encodeURIComponent(
    `Oi! Quero agendar uma demonstração do ClubVarejo.\n\n` +
    `Nome: ${data.fullName}\n` +
    `Email: ${data.corporateEmail}\n` +
    `Telefone: ${data.phone}\n` +
    `Empresa: ${data.companyName}\n` +
    (data.numberOfStores ? `Lojas: ${data.numberOfStores}\n` : '') +
    (data.mainInterest ? `Interesse: ${data.mainInterest}\n` : '') +
    (data.contactTime ? `Melhor horário: ${data.contactTime}\n` : '')
  );
  return `${WHATSAPP_BASE}?text=${msg}`;
};

export const DemoRequestPage: React.FC<DemoRequestPageProps> = ({ onNavigateBack }) => {
  const [formData, setFormData] = useState<DemoFormData>(initialFormData);
  const [submissionState, setSubmissionState] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName || !formData.corporateEmail || !formData.phone || !formData.companyName) {
      alert('Por favor, preencha os campos obrigatórios: Nome Completo, Email Corporativo, Telefone e Nome da Empresa.');
      return;
    }

    setSubmissionState('submitting');
    setErrorMessage('');

    const { error } = await supabase
      .from('demo_requests')
      .insert([
        {
          full_name: formData.fullName,
          corporate_email: formData.corporateEmail,
          phone: formData.phone,
          company_name: formData.companyName,
          number_of_stores: formData.numberOfStores || null,
          main_interest: formData.mainInterest || null,
          contact_time: formData.contactTime || null,
        }
      ]);
    
    if (error) {
        console.warn('Supabase save failed, falling back to WhatsApp:', error.message);
        window.open(buildDemoWhatsAppUrl(formData), '_blank');
        setSubmissionState('submitted');
    } else {
        setSubmissionState('submitted');
    }
  };

  const inputBaseClasses = "block w-full px-4 py-3 rounded-lg border bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 shadow-sm transition-colors";
  const inputNormalClasses = `${inputBaseClasses} border-gray-300 focus:border-orange-500 focus:ring-orange-500/50`;
  const labelClasses = "block text-sm font-medium text-gray-700 mb-1 ml-1";
  const storeOptions = ["1", "2-5", "6-10", "11-20", "21+"];

  if (submissionState === 'submitted') {
    return (
      <div className="bg-white min-h-screen py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="bg-white p-8 sm:p-10 rounded-xl shadow-2xl border border-gray-200/80 text-center">
            <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Solicitação Enviada!</h1>
            <p className="mt-4 text-lg text-gray-600">
              Obrigado pelo seu interesse. Nossa equipe de especialistas entrará em contato em breve para agendar sua demonstração personalizada.
            </p>
            <div className="mt-8">
              <button
                onClick={onNavigateBack}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors transform hover:scale-105 inline-flex items-center justify-center"
              >
                <ArrowLeftIcon className="mr-2 w-5 h-5" />
                Voltar para a Página Inicial
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <button
          onClick={onNavigateBack}
          className="inline-flex items-center text-sm font-medium text-orange-500 hover:text-orange-600 mb-8 group"
          aria-label="Voltar"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar
        </button>

        <div className="bg-white p-8 sm:p-10 rounded-xl shadow-2xl border border-gray-200/80">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Agende uma Demonstração Personalizada</h1>
            <p className="mt-3 text-lg text-gray-600">
              Descubra como o Clubvarejo AI pode revolucionar seu negócio. Preencha o formulário e nossa equipe entrará em contato.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className={labelClasses}>Nome Completo <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserCircleIcon className="w-5 h-5 text-gray-400" />
                  </div>
                  <input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="Seu nome" required aria-required="true" />
                </div>
              </div>
              <div>
                <label htmlFor="corporateEmail" className={labelClasses}>Email Corporativo <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <EnvelopeIcon className="w-5 h-5 text-gray-400" />
                  </div>
                  <input type="email" name="corporateEmail" id="corporateEmail" value={formData.corporateEmail} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="seu@email.com" required aria-required="true" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className={labelClasses}>Telefone/WhatsApp <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <PhoneIcon className="w-5 h-5 text-gray-400" />
                  </div>
                  <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="(00) 00000-0000" required aria-required="true" />
                </div>
              </div>
              <div>
                <label htmlFor="companyName" className={labelClasses}>Nome da Empresa <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <BuildingOfficeIcon className="w-5 h-5 text-gray-400" />
                  </div>
                  <input type="text" name="companyName" id="companyName" value={formData.companyName} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="Sua empresa" required aria-required="true" />
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="numberOfStores" className={labelClasses}>Número de Lojas</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <CubeIcon className="w-5 h-5 text-gray-400" />
                </div>
                <select name="numberOfStores" id="numberOfStores" value={formData.numberOfStores} onChange={handleChange} className={`${inputNormalClasses} pl-10 appearance-none`}>
                  <option value="">Selecione...</option>
                  {storeOptions.map(option => <option key={option} value={option}>{option}</option>)}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 fill-current text-gray-500" viewBox="0 0 20 20"><path d="M5.516 7.548c.436-.446 1.043-.48 1.576 0L10 10.405l2.908-2.857c.533-.48 1.14-.446 1.576 0 .436.445.408 1.197 0 1.615l-3.734 3.705c-.533.535-1.379.535-1.897-.02L5.516 9.163c-.389-.418-.436-1.17 0-1.615z"/></svg>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="mainInterest" className={labelClasses}>Principal Interesse ou Desafio</label>
              <div className="relative">
                <div className="absolute top-3.5 left-0 pl-3 flex items-start pointer-events-none">
                  <LightBulbIcon className="w-5 h-5 text-gray-400" />
                </div>
                <textarea name="mainInterest" id="mainInterest" rows={3} value={formData.mainInterest} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="Ex: Melhorar segmentação de clientes, aumentar vendas, etc."></textarea>
              </div>
            </div>

            <div>
              <label htmlFor="contactTime" className={labelClasses}>Melhor dia/horário para contato</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <ClockIcon className="w-5 h-5 text-gray-400" />
                </div>
                <input type="text" name="contactTime" id="contactTime" value={formData.contactTime} onChange={handleChange} className={`${inputNormalClasses} pl-10`} placeholder="Ex: Qualquer dia à tarde, Terça às 10h" />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={submissionState === 'submitting'}
                className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors transform hover:scale-105 disabled:bg-gray-400 disabled:scale-100 disabled:cursor-not-allowed"
              >
                {submissionState === 'submitting' ? 'Enviando...' : 'Solicitar Demonstração'}
                {submissionState !== 'submitting' && <ArrowRightIcon className="ml-2 w-5 h-5" />}
              </button>
            </div>
             {submissionState === 'error' && (
                <p className="text-sm text-red-600 text-center">{errorMessage}</p>
            )}
            <p className="text-xs text-gray-500 text-center">
                Seus dados estão seguros conosco e não serão compartilhados. <span className="text-red-500">*</span> Campos obrigatórios.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
