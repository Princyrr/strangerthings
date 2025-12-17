import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { Users } from 'lucide-react';
import Eleven from '../img/eleven.jpg'
import Mike from '../img/mike.jpg'
import Will from '../img/will.jpg'
import Lucas from '../img/lucas.jpg'


export const Characters = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, 0.2);

  const characters = [
    {
      name: 'ELEVEN',
      role: 'Millie Bobby Brown',
      image: Eleven,
    },
    {
      name: 'MIKE',
      role: 'Finn Wolfhard',
      image: Mike,
    },
    {
      name: 'WILL',
      role: 'Noah Schnapp',
      image: Will,
    },
    {
      name: 'LUCAS',
      role: 'Caleb McLaughlin',
      image: Lucas,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-gradient-to-b from-black via-red-950/10 to-black py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <Users className="w-16 h-16 text-red-600 mx-auto mb-6 animate-pulse" />
          <h2 className="text-5xl md:text-7xl font-bold stranger-title mb-6">
            THE PARTY
          </h2>
          <div className="w-32 h-1 bg-red-600 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {characters.map((character, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg transition-all duration-1000 hover:scale-105 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 border-2 border-red-600/0 group-hover:border-red-600/50 transition-colors" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <h3 className="text-3xl font-bold text-red-500 mb-2 tracking-wider">
                  {character.name}
                </h3>
                <p className="text-gray-400 tracking-wide">{character.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
