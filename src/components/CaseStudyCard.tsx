
import React from 'react';
import { IconProps } from './icons'; // Assuming IconProps is defined in your icons file

export interface CaseStudyResult {
  icon: React.ReactElement<IconProps>;
  metric: string;
  label: string;
}

export interface CaseStudyProps {
  clientLogoUrl: string;
  title: string;
  categories: string[];
  segment?: string;
  challenge: string;
  solution: string;
  results: CaseStudyResult[];
  imageUrl: string;
  accentColor?: 'orange' | 'sky' | 'green' | 'amber' | 'pink' | 'purple'; // Add more as needed
}

export const CaseStudyCard: React.FC<CaseStudyProps> = ({
  clientLogoUrl,
  title,
  categories,
  segment,
  challenge,
  solution,
  results,
  imageUrl,
  accentColor = 'orange', // Default accent color
}) => {
  const accentColorVariants = {
    orange: {
      border: 'border-orange-500',
      bg: 'bg-orange-500',
      text: 'text-orange-600',
      tagBg: 'bg-orange-100',
      tagText: 'text-orange-700',
    },
    sky: {
      border: 'border-sky-500',
      bg: 'bg-sky-500',
      text: 'text-sky-600',
      tagBg: 'bg-sky-100',
      tagText: 'text-sky-700',
    },
    green: {
      border: 'border-green-500',
      bg: 'bg-green-500',
      text: 'text-green-600',
      tagBg: 'bg-green-100',
      tagText: 'text-green-700',
    },
    amber: {
      border: 'border-amber-500',
      bg: 'bg-amber-500',
      text: 'text-amber-600',
      tagBg: 'bg-amber-100',
      tagText: 'text-amber-700',
    },
    pink: {
      border: 'border-pink-500',
      bg: 'bg-pink-500',
      text: 'text-pink-600',
      tagBg: 'bg-pink-100',
      tagText: 'text-pink-700',
    },
    purple: {
        border: 'border-purple-500',
        bg: 'bg-purple-500',
        text: 'text-purple-600',
        tagBg: 'bg-purple-100',
        tagText: 'text-purple-700',
    }
  };

  const colors = accentColorVariants[accentColor] || accentColorVariants.orange;

  return (
    <article className={`bg-white rounded-xl shadow-xl overflow-hidden flex flex-col h-full border-2 ${colors.border} border-opacity-50 hover:shadow-2xl transition-shadow duration-300`}>
      <div className="relative">
        <img src={imageUrl} alt={`Imagem ilustrativa: ${title}`} className="w-full h-64 object-cover object-[center_30%]" />
        <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
            {categories.map(cat => (
                <div key={cat} className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.tagBg} ${colors.tagText} shadow-sm`}>
                    {cat}
                </div>
            ))}
            {segment && (
                <div className={`px-3 py-1 rounded-full text-xs font-semibold bg-gray-200 text-gray-800 shadow-sm`}>
                    {segment}
                </div>
            )}
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-4">
          <h3 className={`text-2xl font-bold ${colors.text}`}>{title}</h3>
        </div>

        <div className="mb-5">
          <h4 className="font-semibold text-gray-700 mb-1">O Desafio:</h4>
          <p className="text-gray-600 text-sm">{challenge}</p>
        </div>

        <div className="mb-6">
          <h4 className="font-semibold text-gray-700 mb-1">A Solução Clubvarejo AI:</h4>
          <p className="text-gray-600 text-sm">{solution}</p>
        </div>
        
        <div className="mt-auto">
            <h4 className="font-semibold text-gray-700 mb-2">Resultados Chave:</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
            {results.map((result, index) => (
                <div key={index} className={`p-3 rounded-lg ${colors.tagBg} bg-opacity-60`}>
                    <div className={`inline-block p-2 rounded-full ${colors.bg} bg-opacity-20 mb-1`}>
                         {React.cloneElement(result.icon, { className: `w-6 h-6 ${colors.text}`, title: result.icon.props.title || result.label } as IconProps)}
                    </div>
                    <p className={`text-lg font-bold ${colors.text}`}>{result.metric}</p>
                    <p className="text-xs text-gray-600">{result.label}</p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </article>
  );
};
