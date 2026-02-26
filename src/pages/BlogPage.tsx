
import React, { useState, useEffect } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/icons';
import { supabase } from '../lib/supabaseClient';
import type { Page } from '../App';

interface BlogPageProps {
  onNavigateBack: () => void;
  onNavigate: (page: Page, payload?: any) => void;
}

// Tipo para um post de blog correspondente à tabela do Supabase
interface BlogPost {
  id: number;
  title: string;
  excerpt: string | null;
  image_url: string | null;
  author: string | null;
  category: string | null;
  featured: boolean;
  published_at: string;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigateBack, onNavigate }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('published_at', { ascending: false });

      if (error) {
        console.error('Error fetching blog posts:', error);
        setError('Não foi possível carregar os posts. Tente novamente mais tarde.');
      } else {
        setPosts(data || []);
      }
      setLoading(false);
    };

    fetchPosts();
  }, []);

  const featuredPost = posts.find(p => p.featured);
  const otherPosts = posts.filter(p => !p.featured);
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handlePostClick = (postId: number, postTitle: string) => {
    onNavigate('postDetail', { id: postId, title: postTitle });
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Carregando posts...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12">
          <p className="text-lg text-red-600">{error}</p>
        </div>
      );
    }
    
    if (posts.length === 0) {
      return (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-xl text-gray-600">Nenhum post encontrado.</p>
          <p className="text-gray-500 mt-2">Volte mais tarde para conferir as novidades!</p>
        </div>
      );
    }

    return (
      <>
        {/* Featured Post */}
        {featuredPost && (
            <article onClick={() => handlePostClick(featuredPost.id, featuredPost.title)} className="mb-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center group cursor-pointer">
                <div className="overflow-hidden rounded-2xl shadow-xl h-[300px] sm:h-[400px]">
                    <img 
                      src={featuredPost.image_url || ''} 
                      alt={featuredPost.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                </div>
                <div>
                    <span className="text-sm font-semibold text-orange-600 uppercase tracking-wider">{featuredPost.category}</span>
                    <h2 className="mt-2 text-3xl font-bold text-gray-900 group-hover:text-orange-700 transition-colors leading-tight">
                        {featuredPost.title}
                    </h2>
                    <p className="mt-4 text-gray-600 text-lg">
                        {featuredPost.excerpt}
                    </p>
                    <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
                        <span>Por <strong>{featuredPost.author}</strong> em {formatDate(featuredPost.published_at)}</span>
                        <div className="inline-flex items-center font-semibold text-orange-600">
                            Leia mais <ArrowRightIcon className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                    </div>
                </div>
            </article>
        )}

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => {
                return (
                    <article key={post.id} onClick={() => handlePostClick(post.id, post.title)} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group cursor-pointer border border-gray-200/80 hover:border-orange-300 transition-all hover:shadow-2xl">
                        <div className="overflow-hidden h-52">
                            <img 
                              src={post.image_url || ''} 
                              alt={post.title} 
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                            />
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider">{post.category}</span>
                            <h3 className="mt-2 text-lg font-bold text-gray-900 group-hover:text-orange-700 transition-colors line-clamp-2">
                               {post.title}
                            </h3>
                            <p className="mt-3 text-sm text-gray-600 line-clamp-3 mb-4">
                               {post.excerpt}
                            </p>
                            <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                               <span>Por <strong>{post.author}</strong></span>
                               <span>{formatDate(post.published_at)}</span>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
      </>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <button
            onClick={onNavigateBack}
            className="inline-flex items-center text-sm font-medium text-orange-500 hover:text-orange-600 mb-8 group"
        >
            <ArrowLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Voltar para Home
        </button>

        <header className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Blog Clubvarejo</h1>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Insights, tendências e estratégias para impulsionar seu negócio de varejo com o poder da Inteligência Artificial.
            </p>
        </header>

        {renderContent()}

      </div>
    </div>
  );
};
