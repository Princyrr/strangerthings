import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Tv, Radio, Lightbulb } from 'lucide-react';

export const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, 0.2);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-black py-20 px-6 md:px-12"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-5xl md:text-7xl font-bold stranger-title mb-6">
            A HISTÓRIA
          </h2>
          <div className="w-32 h-1 bg-red-600 mx-auto mb-8" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: Tv,
              title: 'HAWKINS, 1983',
              description:
                'Quando um garoto desaparece misteriosamente, uma pequena cidade descobre um segredo sombrio envolvendo experimentos governamentais e forças sobrenaturais aterrorizantes.',
              delay: 200,
            },
            {
              icon: Radio,
              title: 'O MUNDO INVERTIDO',
              description:
                'Uma dimensão paralela sombria que existe junto ao mundo humano, repleta de perigos e criaturas além da imaginação.',
              delay: 400,
            },
            {
              icon: Lightbulb,
              title: 'PODERES EXTRAORDINÁRIOS',
              description:
                'Uma garota com habilidades psicocinéticas se torna a chave para desvendar os mistérios que ameaçam a cidade.',
              delay: 600,
            },
          ].map((item, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br from-red-950/30 to-black border border-red-900/30 p-8 rounded-lg backdrop-blur-sm transition-all duration-1000 hover:scale-105 hover:border-red-500/50 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${item.delay}ms` }}
            >
              <item.icon className="w-16 h-16 text-red-600 mb-6 mx-auto" />
              <h3 className="text-2xl font-bold text-red-500 mb-4 text-center tracking-wider">
                {item.title}
              </h3>
              <p className="text-gray-400 text-center leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
