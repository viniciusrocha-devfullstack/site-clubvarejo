import React, { useState } from 'react';
import {
  ArrowLeftIcon, ArrowRightIcon, BuildingOfficeIcon, PhoneIcon, UserCircleIcon,
  BriefcaseIcon, CogIcon, EnvelopeIcon
} from '../components/icons';
import { supabase } from '../lib/supabaseClient';
import { WHATSAPP_NUMBER } from '../lib/constants';

interface LeadCapturePageProps {
  onNavigateBack: () => void;
  onSubmitSuccess: () => void;
}

interface FormData {
  cnpj: string;
  phone: string;
  name: string;
  email: string;
  role: string;
  erp: string;
  objective: string;
}

const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const LeadCapturePage: React.FC<LeadCapturePageProps> = ({ onNavigateBack, onSubmitSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    cnpj: '',
    phone: '',
    name: '',
    email: '',
    role: '',
    erp: '',
    objective: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const buildLeadWhatsAppUrl = (data: FormData): string => {
    const msg = encodeURIComponent(
      `Oi! Fiz o Diagnóstico Rápido no site.\n\n` +
      `Nome: ${data.name}\n` +
      `CNPJ: ${data.cnpj}\n` +
      `Telefone: ${data.phone}\n` +
      (data.email ? `Email: ${data.email}\n` : '') +
      (data.role ? `Função: ${data.role}\n` : '') +
      (data.erp ? `ERP: ${data.erp}\n` : '') +
      (data.objective ? `Objetivo: ${data.objective}\n` : '') +
      `\nQuero evoluir meu varejo!`
    );
    return `${WHATSAPP_BASE}?text=${msg}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.cnpj) {
      setSubmitError('Preencha os campos obrigatórios: Nome, Telefone e CNPJ.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Try saving to Supabase
      const { error } = await supabase
        .from('leads')
        .insert([{
          name: formData.name,
          cnpj: formData.cnpj,
          phone: formData.phone,
          email: formData.email || null,
          role: formData.role || null,
          erp: formData.erp || null,
          objective: formData.objective || null,
          source: 'diagnostic',
        }]);

      if (error) {
        console.warn('Supabase save failed, falling back to WhatsApp:', error.message);
        // Fallback: open WhatsApp with all data
        window.open(buildLeadWhatsAppUrl(formData), '_blank');
      }
    } catch {
      console.warn('Supabase unavailable, falling back to WhatsApp');
      window.open(buildLeadWhatsAppUrl(formData), '_blank');
    }

    // Always proceed to diagnostic regardless
    setIsSubmitting(false);
    onSubmitSuccess();
  };

  const inputBaseClasses = "block w-full px-4 py-3 rounded-xl border bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 shadow-sm transition-colors";
  const inputNormalClasses = `${inputBaseClasses} border-gray-200 focus:border-orange-500 focus:ring-orange-500/30`;
  const labelClasses = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="bg-[#FAFAF8] min-h-screen py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
        <button
          onClick={onNavigateBack}
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 mb-8 group transition-colors"
          aria-label="Voltar para a página inicial"
        >
          <ArrowLeftIcon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar
        </button>

        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Quase lá!</h1>
            <p className="mt-3 text-gray-500">
              Preencha seus dados pra iniciar o Diagnóstico Rápido. Leva 2 minutos.
            </p>
          </div>

          {submitError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="cnpj" className={labelClasses}>CNPJ <span className="text-red-400">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <BuildingOfficeIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="cnpj"
                    id="cnpj"
                    value={formData.cnpj}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="00.000.000/0000-00"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className={labelClasses}>Telefone <span className="text-red-400">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <PhoneIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="(00) 00000-0000"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className={labelClasses}>Nome Completo <span className="text-red-400">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <UserCircleIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="Seu nome completo"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className={labelClasses}>Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <EnvelopeIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="role" className={labelClasses}>Sua Função</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <BriefcaseIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="role"
                    id="role"
                    value={formData.role}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="Ex: Gerente, Sócio(a)"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="erp" className={labelClasses}>ERP (se houver)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <CogIcon className="w-4 h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="erp"
                    id="erp"
                    value={formData.erp}
                    onChange={handleChange}
                    className={`${inputNormalClasses} pl-10`}
                    placeholder="Ex: TOTVS, Linx"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="objective" className={labelClasses}>Principal objetivo</label>
              <textarea
                name="objective"
                id="objective"
                rows={3}
                value={formData.objective}
                onChange={handleChange}
                className={inputNormalClasses}
                placeholder="O que você espera melhorar no seu negócio?"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group w-full flex justify-center items-center py-3.5 px-4 rounded-xl text-base font-semibold text-white bg-gray-900 hover:bg-gray-800 shadow-lg shadow-gray-900/20 transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
            >
              {isSubmitting ? 'Enviando...' : 'Iniciar Diagnóstico'}
              {!isSubmitting && <ArrowRightIcon className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
            </button>

            <p className="text-xs text-gray-400 text-center">
              Seus dados estão seguros. <span className="text-red-400">*</span> Campos obrigatórios.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
