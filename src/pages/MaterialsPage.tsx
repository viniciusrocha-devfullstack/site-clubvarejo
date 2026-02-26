
import React, { useState } from 'react';
import {
  ArrowLeftIcon, ArrowRightIcon, SparklesIcon,
  XMarkIcon
} from '../components/icons';
import { buildWhatsAppUrl } from '../lib/constants';

interface Material {
  id: number;
  title: string;
  type: 'E-book' | 'Planilha' | 'Guia' | 'Checklist';
  description: string;
  imageUrl: string;
  link: string;
}

const materials: Material[] = [
  {
    id: 1,
    title: "Manual da Conveniência 2026",
    type: "E-book",
    description: "Baixe gratuitamente o Manual da Conveniência 2026: o guia definitivo para padarias e mercados que buscam excelência operacional e fidelidade máxima.",
    imageUrl: "/manual-conveniencia-cover.png",
    link: "https://ai.studio/apps/drive/1MAbRt-eNFoCww66kWaPBNL7yXa1ONb2T"
  },
  {
    id: 4,
    title: "Calendário de Varejo 2026",
    type: "Guia",
    description: "As principais datas sazonais e estratégias de IA para cada uma delas.",
    imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2070&auto=format&fit=crop",
    link: "https://calendario.clubvarejo.com.br/"
  },
];

export const MaterialsPage: React.FC<{ onNavigateBack: () => void }> = ({ onNavigateBack }) => {
  const [viewingMaterial, setViewingMaterial] = useState<Material | null>(null);

  const handleAccessMaterial = (material: Material) => {
    setViewingMaterial(material);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseViewer = () => {
    setViewingMaterial(null);
  };

  if (viewingMaterial) {
    return (
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between gap-3 mb-8">
            <button onClick={handleCloseViewer} className="flex items-center text-sm font-bold text-gray-500 hover:text-orange-600 transition-colors flex-shrink-0">
              <ArrowLeftIcon className="w-5 h-5 mr-2" /> <span className="hidden sm:inline">Voltar para lista</span><span className="sm:hidden">Voltar</span>
            </button>
            <h2 className="text-base sm:text-xl font-bold text-gray-800 truncate">{viewingMaterial.title}</h2>
            <button onClick={handleCloseViewer} className="p-2 hover:bg-gray-200 rounded-full flex-shrink-0"><XMarkIcon className="w-6 h-6" /></button>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 p-2 animate-fade-in-up">
            <iframe src={viewingMaterial.link} className="w-full rounded-2xl h-[400px] sm:h-[600px] lg:h-[800px]" title={viewingMaterial.title} frameBorder="0" allowFullScreen />
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => window.open(viewingMaterial.link, '_blank')} className="w-full sm:w-auto px-8 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg">
              {viewingMaterial.id === 4 ? 'Abrir Portal do Calendário' : 'Download do PDF'}
            </button>
            <button onClick={() => window.open(buildWhatsAppUrl('Oi, acessei os materiais gratuitos e quero conversar!'), '_blank')} className="w-full sm:w-auto px-8 py-3 border-2 border-orange-500 text-orange-500 font-bold rounded-2xl hover:bg-orange-50 transition-all">
              Falar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <button onClick={onNavigateBack} className="inline-flex items-center text-sm font-medium text-orange-500 hover:text-orange-600 mb-8 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar para Home
        </button>

        <header className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Materiais Gratuitos</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Acesse ferramentas e conteúdos exclusivos ClubVarejo para transformar a gestão do seu negócio.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {materials.map((material) => (
            <div key={material.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-48 overflow-hidden relative">
                <img src={material.imageUrl} alt={material.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-orange-600 text-xs font-bold rounded-full shadow-sm">{material.type}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col h-[220px]">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">{material.title}</h3>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">{material.description}</p>
                <button onClick={() => handleAccessMaterial(material)} className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-orange-600 transition-colors">
                  {material.id === 4 ? 'Acessar Calendário' : 'Acessar Material'}
                  <ArrowRightIcon className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-24 text-center bg-orange-500 rounded-3xl p-8 sm:p-12 text-white shadow-xl shadow-orange-200">
          <SparklesIcon className="w-12 h-12 mx-auto mb-6 text-white/80" />
          <h2 className="text-3xl font-bold mb-4">Quer uma estratégia personalizada?</h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">Fale com um de nossos especialistas e descubra como aplicar essas ferramentas no seu negócio.</p>
          <button onClick={() => window.open(buildWhatsAppUrl('Oi, acessei os materiais gratuitos e quero conversar!'), '_blank')} className="px-8 py-3 bg-white text-orange-600 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-all transform hover:scale-105">
            Falar com um Especialista
          </button>
        </section>
      </div>
    </div>
  );
};
