import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { TrustedBy } from './components/TrustedBy';
import { RevolutionizeBusiness } from './components/RevolutionizeBusiness';
import { SegmentsCTA } from './components/SegmentsCTA';
import { DiagnosticCTA } from './components/DiagnosticCTA';
import { Chatbot } from './components/Chatbot';

// Lazy-loaded pages (code-splitting)
const SolutionsPage = lazy(() => import('./pages/SolutionsPage').then(m => ({ default: m.SolutionsPage })));
const CasesPage = lazy(() => import('./pages/CasesPage').then(m => ({ default: m.CasesPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const MaterialsPage = lazy(() => import('./pages/MaterialsPage').then(m => ({ default: m.MaterialsPage })));
const PostDetailPage = lazy(() => import('./pages/PostDetailPage').then(m => ({ default: m.PostDetailPage })));
const LeadCapturePage = lazy(() => import('./pages/LeadCapturePage').then(m => ({ default: m.LeadCapturePage })));
const DiagnosticAIPage = lazy(() => import('./pages/DiagnosticAIPage').then(m => ({ default: m.DiagnosticAIPage })));
const DemoRequestPage = lazy(() => import('./pages/DemoRequestPage').then(m => ({ default: m.DemoRequestPage })));

// --- Utilities ---

const slugify = (text: string): string => {
  if (!text) return '';
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

export const updateMetadata = (title: string, description: string, jsonLd?: object) => {
  document.title = title;

  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', description);

  const existingJsonLd = document.getElementById('json-ld-script');
  if (existingJsonLd) existingJsonLd.remove();

  if (jsonLd) {
    const script = document.createElement('script');
    script.id = 'json-ld-script';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }
};

// --- Types ---

export type Page =
  | 'home'
  | 'solutions'
  | 'cases'
  | 'blog'
  | 'materials'
  | 'diagnosticLead'
  | 'diagnosticAI'
  | 'postDetail'
  | 'demoRequest';

export type PageState = {
  page: Page;
  payload?: Record<string, string>;
};

// --- Routing helpers ---

const buildPath = (page: Page, payload?: Record<string, string>): string => {
  if (page === 'home') return '/';
  if (page === 'postDetail' && payload?.id && payload?.title) {
    const slug = slugify(payload.title);
    return `/post/${slug}?id=${payload.id}`;
  }
  if (page === 'solutions' && payload?.open) {
    return `/solutions/${payload.open}`;
  }
  if (page === 'cases' && (payload?.category || payload?.segment)) {
    const params = new URLSearchParams();
    if (payload.category) params.set('category', payload.category);
    if (payload.segment) params.set('segment', payload.segment);
    return `/cases?${params.toString()}`;
  }
  return `/${page}`;
};

const parsePath = (pathname: string, search: string): PageState => {
  const segments = pathname.split('/').filter(Boolean);
  const newPayload: Record<string, string> = {};

  if (search) {
    new URLSearchParams(search).forEach((value, key) => {
      newPayload[key] = value;
    });
  }

  const pageSegment = segments[0];

  if (pageSegment === 'post' && segments[1]) {
    newPayload.postSlug = segments[1];
    if (newPayload.id) {
      newPayload.postId = newPayload.id;
      delete newPayload.id;
    }
    return { page: 'postDetail', payload: newPayload };
  }

  if (pageSegment === 'solutions' && segments[1]) {
    newPayload.open = segments[1];
    return { page: 'solutions', payload: newPayload };
  }

  const validPages: Page[] = [
    'home', 'solutions', 'cases', 'blog', 'materials',
    'diagnosticLead', 'diagnosticAI', 'demoRequest'
  ];

  if (pageSegment && validPages.includes(pageSegment as Page)) {
    return { page: pageSegment as Page, payload: newPayload };
  }

  return { page: 'home', payload: newPayload };
};

// --- Loading fallback ---

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="w-8 h-8 border-3 border-gray-200 border-t-orange-500 rounded-full animate-spin" />
  </div>
);

// --- App ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>(() =>
    parsePath(window.location.pathname, window.location.search)
  );

  const handleNavigation = useCallback(() => {
    const state = parsePath(window.location.pathname, window.location.search);
    setCurrentPage(state);
    window.scrollTo(0, 0);
  }, []);

  const navigateTo = useCallback((page: Page, payload?: Record<string, string>) => {
    const path = buildPath(page, payload);
    window.history.pushState(null, '', path);
    handleNavigation();
  }, [handleNavigation]);

  useEffect(() => {
    window.addEventListener('popstate', handleNavigation);
    return () => window.removeEventListener('popstate', handleNavigation);
  }, [handleNavigation]);

  useEffect(() => {
    const { page } = currentPage;
    const baseUrl = window.location.origin;
    const logo = '/clubvarejo-logo.png';

    switch (page) {
      case 'home':
        updateMetadata(
          'ClubVarejo — Fidelização com IA para o Varejo',
          'Plataforma de fidelização e análise de dados para padarias, supermercados e conveniências. Aumente a recorrência e o faturamento da sua loja.',
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'ClubVarejo',
            url: baseUrl,
            logo: `${baseUrl}${logo}`,
            description: 'Plataforma de fidelização com IA para o varejo alimentar. Powered by ClubPetro.',
          }
        );
        break;
      case 'blog':
        updateMetadata(
          'Blog — ClubVarejo',
          'Insights e estratégias para impulsionar seu varejo com IA e fidelização.',
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Blog ClubVarejo',
            url: `${baseUrl}/blog`,
            publisher: { '@type': 'Organization', name: 'ClubVarejo', logo: `${baseUrl}${logo}` }
          }
        );
        break;
      case 'materials':
        updateMetadata('Materiais Gratuitos | ClubVarejo', 'E-books, planilhas e guias para transformar seu varejo.');
        break;
      case 'diagnosticLead':
      case 'diagnosticAI':
        updateMetadata('Diagnóstico de Maturidade | ClubVarejo', 'Descubra o nível de maturidade de fidelização do seu varejo e receba recomendações personalizadas.');
        break;
      case 'demoRequest':
        updateMetadata('Agendar Demonstração | ClubVarejo', 'Solicite uma demonstração personalizada e descubra como a IA pode aumentar seu faturamento.');
        break;
      default:
        break;
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8]">
      <Header onNavigate={navigateTo} currentPage={currentPage.page} />
      <main className="flex-grow pt-20 lg:pt-[88px]">
        <Suspense fallback={<PageLoader />}>

          {currentPage.page === 'home' && (
            <>
              <Hero onNavigate={navigateTo} />
              <TrustedBy />
              <RevolutionizeBusiness onNavigate={navigateTo} />
              <SegmentsCTA onNavigate={navigateTo} />
              <DiagnosticCTA onNavigate={navigateTo} />
            </>
          )}

          {currentPage.page === 'solutions' && <SolutionsPage onNavigateBack={() => navigateTo('home')} onNavigate={navigateTo} payload={currentPage.payload} />}
          {currentPage.page === 'cases' && <CasesPage onNavigateBack={() => navigateTo('home')} onNavigate={navigateTo} payload={currentPage.payload} />}
          {currentPage.page === 'blog' && <BlogPage onNavigateBack={() => navigateTo('home')} onNavigate={navigateTo} />}
          {currentPage.page === 'materials' && <MaterialsPage onNavigateBack={() => navigateTo('home')} />}
          {currentPage.page === 'postDetail' && <PostDetailPage onNavigateBack={() => navigateTo('blog')} payload={currentPage.payload as { postId: string; postSlug: string }} onNavigate={navigateTo} />}
          {currentPage.page === 'diagnosticLead' && <DiagnosticAIPage onNavigateBack={() => navigateTo('home')} onNavigate={navigateTo} />}
          {currentPage.page === 'diagnosticAI' && <DiagnosticAIPage onNavigateBack={() => navigateTo('home')} onNavigate={navigateTo} />}
          {currentPage.page === 'demoRequest' && <DemoRequestPage onNavigateBack={() => navigateTo('home')} />}

        </Suspense>
      </main>
      <Footer onNavigate={navigateTo} />
      <Chatbot />
    </div>
  );
};

export default App;
