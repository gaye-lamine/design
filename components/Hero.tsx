
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const line1 = "Force. Maîtrise.";
  const line2 = "Excellence.";

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } 
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background with slight zoom reveal */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://picsum.photos/seed/dojo/1920/1080" 
          alt="Dojo Background" 
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.h1 variants={item} className="text-6xl md:text-8xl font-black leading-none mb-4">
            {line1}<br />
            <span className="text-red-600">{line2}</span>
          </motion.h1>

          <motion.p variants={item} className="text-xl md:text-2xl text-zinc-400 mb-8 font-light max-w-xl">
            Découvrez l'art du karaté au cœur de la banlieue. Un entraînement d'élite pour forger l'esprit et le corps.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(220, 38, 38, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm transition-all"
            >
              Démarrer l'essai gratuit
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 text-white px-10 py-4 rounded-sm font-bold uppercase tracking-widest text-sm transition-all"
            >
              Nos Disciplines
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative side text */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 right-10 text-9xl font-black uppercase pointer-events-none select-none hidden lg:block"
      >
        KARATE
      </motion.div>
    </section>
  );
};

export default Hero;
