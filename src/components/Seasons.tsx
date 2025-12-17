import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Film } from 'lucide-react';

export const Seasons = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, 0.2);

  const seasons = [
    {
      number: '01',
      title: 'TEMPORADA UM',
      description:
        'Lançada em 2016, apresentou o desaparecimento de Will Byers e revelou o Mundo Invertido.',
      year: '2016',
    },
    {
      number: '02',
      title: 'TEMPORADA DOIS',
      description:
        'Lançada em 2017, aprofundou o Mundo Invertido e introduziu o Devorador de Mentes.',
      year: '2017',
    },
    {
      number: '03',
      title: 'TEMPORADA TRÊS',
      description:
        'Lançada em 2019, trouxe novos perigos para Hawkins e a batalha no shopping Starcourt.',
      year: '2019',
    },
    {
      number: '04',
      title: 'TEMPORADA QUATRO',
      description:
        'Lançada em 2022, apresentou Vecna e revelou segredos sombrios do Mundo Invertido.',
      year: '2022',
    },
    {
      number: '05',
      title: 'TEMPORADA FINAL',
      description:
        'Com lançamento previsto, encerrará a história com o confronto definitivo entre Hawkins e o Mundo Invertido.',
      year: '2025',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black py-20 px-6 md:px-12"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-black to-red-950/20" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <Film className="w-16 h-16 text-red-600 mx-auto mb-6 animate-pulse" />
          <h2 className="text-5xl md:text-7xl font-bold stranger-title mb-6">
            TEMPORADAS
          </h2>
          <div className="w-32 h-1 bg-red-600 mx-auto" />
        </div>

        <div className="space-y-8">
          {seasons.map((season, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-r from-red-950/20 to-transparent border-l-4 border-red-600 p-8 md:p-12 transition-all duration-1000 hover:border-l-8 hover:from-red-950/40 ${
                isInView
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                <div className="flex-1">
                  <div className="text-8xl md:text-9xl font-bold text-red-900/30 absolute -top-4 -left-4 group-hover:text-red-800/40 transition-colors">
                    {season.number}
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-4xl md:text-5xl font-bold text-red-500 mb-4 tracking-wider">
                      {season.title}
                    </h3>
                    <p className="text-xl text-gray-400 mb-2">
                      {season.description}
                    </p>
                  </div>
                </div>
                <div className="text-6xl font-bold text-red-600/30 group-hover:text-red-600/50 transition-colors mt-4 md:mt-0">
                  {season.year}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
