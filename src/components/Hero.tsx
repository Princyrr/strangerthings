import { motion, useTransform, useScroll } from 'framer-motion';
import { Zap } from 'lucide-react';

import strangerBg from '../img/strangething.jpg';
import strangerPerson from '../img/stranger.png';

export const Hero = () => {
  const { scrollYProgress } = useScroll();

  // IMAGEM PRINCIPAL — cresce apenas com scroll
  const imageScale = useTransform(scrollYProgress, [0, 0.6], [1, 1.9]);
  const imageY = 0;

  // CONTEÚDO — some no scroll
  const contentOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // RAIOS
  const lightning = Array.from({ length: 5 }).map((_, i) => ({
    left: 5 + i * 18 + '%',
    height: 80 + Math.random() * 80,
    duration: 0.6 + Math.random() * 0.5,
    delay: Math.random() * 0.5,
  }));

  return (
    <section className="relative h-screen overflow-hidden bg-black">

      {/* FUNDO — ENTRA DE CIMA PARA BAIXO LEVEMENTE */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1.2,
          ease: 'easeOut',
        }}
        style={{
          opacity: contentOpacity,
          backgroundImage: `url(${strangerBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/30 to-black" />
      </motion.div>

      {/* IMAGEM PRINCIPAL — SOBE DE BAIXO PRA CIMA */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 flex justify-center z-40 pointer-events-none "
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1.3, ease: 'easeOut' }}
        style={{
          scale: imageScale,
          y: imageY,
          filter: `
            drop-shadow(0 0 40px rgba(220,38,38,0.6))
            drop-shadow(0 0 120px rgba(220,38,38,0.35))
          `,
        }}
      >
        <img
          src={strangerPerson}
          alt="Stranger Things"
          className="w-[380px] sm:w-[420px] md:w-[640px] lg:w-[860px]"
        />
      </motion.div>

      {/* TEXTO */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-30 "
        style={{ opacity: contentOpacity }}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15, delayChildren: 1.6 } },
        }}
      >
        <div className="text-center px-4">
          <Zap className="w-14 h-14 md:w-16 md:h-16 text-red-600 mx-auto mb-6 animate-pulse" />

          {['STRANGER', 'THINGS'].map((word, index) => (
            <motion.h1
              key={index}
              className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold stranger-title"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              {word}
            </motion.h1>
          ))}
        </div>
      </motion.div>

      {/* RAIOS */}
      {lightning.map((l, i) => (
        <motion.div
          key={i}
          className="absolute w-1 bg-red-600 rounded-lg"
          style={{ left: l.left, height: l.height }}
          initial={{ y: -l.height, opacity: 0 }}
          animate={{ y: 900, opacity: [0, 1, 0] }}
          transition={{
            repeat: Infinity,
            repeatType: 'loop',
            duration: l.duration,
            delay: l.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </section>
  );
};
