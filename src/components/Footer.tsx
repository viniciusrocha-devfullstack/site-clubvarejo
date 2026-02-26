import React from 'react';
import type { Page } from '../App';
import { buildWhatsAppUrl, LOGO_URL } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, quero agendar uma demonstração do ClubVarejo!');

interface FooterProps {
  onNavigate: (page: Page, payload?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const linkClasses = "text-gray-500 hover:text-white transition-colors text-sm";

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <button onClick={() => onNavigate('home')} className="mb-4">
              <img src={LOGO_URL} alt="Clubvarejo Logo" className="h-8 w-auto" />
            </button>
            <p className="text-gray-500 text-sm leading-relaxed">
              Fidelização e inteligência de dados para o varejo alimentar.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Uma empresa do grupo ClubPetro
            </p>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Navegação</h3>
            <ul className="space-y-2.5">
              <li><button onClick={() => onNavigate('solutions')} className={linkClasses}>Soluções</button></li>
              <li><button onClick={() => onNavigate('cases')} className={linkClasses}>Histórias de Sucesso</button></li>
              <li><button onClick={() => onNavigate('blog')} className={linkClasses}>Blog</button></li>
              <li><button onClick={() => onNavigate('materials')} className={linkClasses}>Materiais</button></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Contato</h3>
            <button
              onClick={() => window.open(WHATSAPP_URL, '_blank')}
              className="bg-white/10 hover:bg-white/15 text-white font-medium py-2.5 px-5 rounded-xl text-sm transition-all w-full text-center"
            >
              Fale conosco
            </button>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} ClubVarejo — Uma empresa do grupo ClubPetro. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
