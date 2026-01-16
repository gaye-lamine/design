
import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const FinalCTA: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-red-600 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 1.2 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 pointer-events-none select-none flex items-center justify-center"
      >
        <span className="text-[20vw] font-black text-white whitespace-nowrap">JOIN THE CLAN</span>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
            PRÊT À RELEVER LE DÉFI ?
          </h2>
          <p className="text-red-100 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light">
            Rejoignez une communauté de passionnés. Votre premier cours d'essai est offert.
            Venez tester vos limites et découvrir votre potentiel.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: '#000', color: '#fff' }}
            whileTap={{ scale: 0.95, y: 2 }}
            transition={{ duration: 0.2 }}
            className="bg-white text-red-600 px-12 py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-sm shadow-xl"
          >
            S'inscrire Maintenant
          </motion.button>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FinalCTA;
