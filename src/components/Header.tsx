import React, { useState, useEffect } from 'react';
import { ArrowRightIcon, LightBulbIcon, TrophyIcon, BookOpenIcon, DocumentTextIcon, Bars3Icon, XMarkIcon } from './icons';
import type { Page } from '../App';
import { LOGO_URL } from '../lib/constants';

interface HeaderProps {
  onNavigate: (page: Page, payload?: any) => void;
  currentPage: Page;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  const handleLinkClick = (page: Page, payload?: any) => {
    onNavigate(page, payload);
    setIsMenuOpen(false);
  };

  const isActive = (page: Page) => currentPage === page;

  const navLinkClasses = (page: Page) =>
    `text-[15px] font-medium transition-colors ${
      isActive(page)
        ? 'text-gray-900'
        : 'text-gray-500 hover:text-gray-900'
    }`;

  return (
    <div className="fixed top-0 left-0 right-0 z-50" aria-label="Navegação Principal">
      <header
        className={`mx-auto transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 lg:h-[88px]">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex-shrink-0 focus:outline-none"
            aria-label="Página Inicial"
          >
            <img src={LOGO_URL} alt="Clubvarejo Logo" className="h-9 lg:h-10 w-auto" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => handleLinkClick('solutions')} className={navLinkClasses('solutions')}>
              Soluções
            </button>
            <button onClick={() => handleLinkClick('cases')} className={navLinkClasses('cases')}>
              Histórias de Sucesso
            </button>
            <button onClick={() => handleLinkClick('blog')} className={navLinkClasses('blog')}>
              Blog
            </button>
            <button onClick={() => handleLinkClick('materials')} className={navLinkClasses('materials')}>
              Materiais
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleLinkClick('demoRequest')}
              className="group flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white text-[15px] font-semibold px-6 py-2.5 rounded-xl transition-all hover:shadow-lg"
            >
              Agendar Demo
              <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-lg transition-colors"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
        <div
          className={`absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 transition-transform duration-300 ${
            isMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <div className="flex flex-col gap-1">
            {[
              { page: 'solutions' as Page, label: 'Soluções', icon: <LightBulbIcon className="w-5 h-5" /> },
              { page: 'cases' as Page, label: 'Histórias de Sucesso', icon: <TrophyIcon className="w-5 h-5" /> },
              { page: 'blog' as Page, label: 'Blog', icon: <BookOpenIcon className="w-5 h-5" /> },
              { page: 'materials' as Page, label: 'Materiais', icon: <DocumentTextIcon className="w-5 h-5" /> },
            ].map(({ page, label, icon }) => (
              <button
                key={page}
                onClick={() => handleLinkClick(page)}
                className={`flex items-center gap-3 p-4 rounded-xl text-left transition-colors ${
                  isActive(page)
                    ? 'bg-gray-50 text-gray-900 font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {icon && <span className="text-gray-400">{icon}</span>}
                <span>{label}</span>
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-gray-100">
              <button
                onClick={() => handleLinkClick('demoRequest')}
                className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white p-4 rounded-xl font-semibold transition-all active:scale-95"
              >
                Agendar Demo
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
