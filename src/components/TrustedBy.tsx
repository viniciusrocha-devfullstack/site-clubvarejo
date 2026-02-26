import React from 'react';

export const TrustedBy: React.FC = () => {
  const logos = [
    { src: 'https://i.imgur.com/BtmM4Mw.png', alt: 'Supermercado Caminho Novo' },
    { src: 'https://i.imgur.com/lRvhr5c.png', alt: 'Família Pires' },
    { src: 'https://i.imgur.com/sJmdGIv.png', alt: 'Hortifruti Terra Nossa' },
    { src: 'https://i.imgur.com/OTWmPPJ.png', alt: 'Panificadora Itabirana' },
    { src: 'https://i.imgur.com/YLBo15d.png', alt: 'MDF Auto Posto' },
    { src: 'https://i.imgur.com/A2XV8ky.png', alt: 'Comercial Silva' },
    { src: 'https://i.imgur.com/e8d8YRR.png', alt: 'Xingu Supermercado' },
    { src: 'https://i.imgur.com/fWCMvcw.png', alt: 'Comercial Faissal' },
  ];

  return (
    <section className="py-12 sm:py-14 bg-white border-y border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Varejistas que confiam no ClubVarejo
        </p>
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-x-12 sm:gap-x-16 md:gap-x-20 items-center">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  title={logo.alt}
                  className="h-9 sm:h-10 w-auto object-contain filter grayscale opacity-50 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </div>
    </section>
  );
};
