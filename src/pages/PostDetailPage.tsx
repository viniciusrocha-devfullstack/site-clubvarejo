


import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { ArrowLeftIcon, CalendarDaysIcon, UserCircleIcon, ArrowRightIcon } from '../components/icons';
import type { Page } from '../App';
import { updateMetadata } from '../App';
import { marked } from 'marked';
import { buildWhatsAppUrl, LOGO_URL } from '../lib/constants';

const WHATSAPP_URL = buildWhatsAppUrl('Oi, vi um artigo no blog e quero saber mais sobre o ClubVarejo!');

interface PostDetailPageProps {
  onNavigateBack: () => void;
  onNavigate: (page: Page, payload?: any) => void;
  payload: { postId: string; postSlug: string; };
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  author: string | null;
  category: string | null;
  content: string | null;
  published_at: string;
  featured: boolean;
}

export const PostDetailPage: React.FC<PostDetailPageProps> = ({ onNavigateBack, payload, onNavigate }) => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { postId, postSlug } = payload;

  useEffect(() => {
    if (!postId) {
      setError("ID do post não fornecido.");
      setLoading(false);
      return;
    }

    const fetchPost = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', postId)
        .single();

      if (error) {
        console.error('Error fetching post:', error);
        setError('Não foi possível carregar o post. Verifique o link ou tente novamente mais tarde.');
        setPost(null);
      } else {
        setPost(data);
      }
      setLoading(false);
    };

    fetchPost();
  }, [postId]);

  useEffect(() => {
    if (post) {
      updateMetadata(
        `${post.title} | Blog Clubvarejo`,
        post.excerpt || 'Leia este artigo do blog Clubvarejo para insights sobre o varejo e IA.',
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${window.location.origin}${window.location.pathname}#/post/${postSlug}?id=${post.id}`,
          },
          headline: post.title,
          description: post.excerpt,
          image: post.image_url,
          author: {
            '@type': 'Person',
            name: post.author || 'Equipe Clubvarejo',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Clubvarejo',
            logo: {
              '@type': 'ImageObject',
              url: `${window.location.origin}${LOGO_URL}`,
            },
          },
          datePublished: post.published_at,
          dateModified: post.published_at, // Assuming no separate modified date for now
        }
      );
    }
  }, [post, postSlug]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };
  
  const renderBody = () => {
    if (loading) {
      return (
        <div className="text-center py-20">
          <p className="text-lg text-gray-600">Carregando post...</p>
        </div>
      );
    }

    if (error || !post) {
      return (
        <div className="text-center py-20 bg-red-50 rounded-lg">
          <p className="text-xl text-red-700">{error || "Post não encontrado."}</p>
        </div>
      );
    }

    return (
      <article>
        <header className="mb-8">
          {post.category && <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">{post.category}</span>}
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-500 text-sm">
            <div className="flex items-center space-x-2">
              <UserCircleIcon className="w-5 h-5" />
              <span>Por <strong>{post.author || 'Equipe Clubvarejo'}</strong></span>
            </div>
            <div className="flex items-center space-x-2">
              <CalendarDaysIcon className="w-5 h-5" />
              <span>{formatDate(post.published_at)}</span>
            </div>
          </div>
        </header>

        {post.image_url && (
          <div className="my-8 rounded-xl overflow-hidden shadow-2xl">
            <img src={post.image_url} alt={post.title} className="w-full h-auto" />
          </div>
        )}

        {post.excerpt && (
          <blockquote className="border-l-4 border-orange-400 pl-4 py-2 my-6 bg-orange-50/50 text-base sm:text-xl text-gray-700 italic">
            {post.excerpt}
          </blockquote>
        )}

        <div
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: marked.parse(post.content || '') }}
        />

        <footer className="mt-12 pt-8 border-t border-gray-200">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800">Gostou do que leu?</h3>
            <p className="mt-2 text-gray-600">Descubra como o ClubVarejo pode ajudar seu negócio a crescer.</p>
            <button 
              onClick={() => window.open(WHATSAPP_URL, '_blank')}
              className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors transform hover:scale-105 inline-flex items-center"
            >
              Agendar Demonstração
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </button>
          </div>
        </footer>
      </article>
    );
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-12 sm:py-16">
        <button
          onClick={onNavigateBack}
          className="inline-flex items-center text-sm font-medium text-orange-500 hover:text-orange-600 mb-8 group"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar para o Blog
        </button>
        {renderBody()}
      </div>
    </div>
  );
};