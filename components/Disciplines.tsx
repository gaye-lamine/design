
import React from 'react';
import { motion } from 'framer-motion';
import { DISCIPLINES, ICON_MAP } from '../constants';
import ScrollReveal from './ScrollReveal';

const DisciplineCard: React.FC<{ discipline: any; index: number }> = ({ discipline, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group relative bg-zinc-900 border border-zinc-800 p-8 rounded-sm overflow-hidden transition-all duration-300 hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-600/10"
    >
      <div className="relative z-10">
        <div className="text-red-600 mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 inline-block">
          {(ICON_MAP as any)[discipline.icon]}
        </div>
        <h3 className="text-2xl font-bold mb-4 group-hover:text-red-600 transition-colors">
          {discipline.title}
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
          {discipline.description}
        </p>
        <div className="w-12 h-1 bg-red-600/30 group-hover:w-full transition-all duration-500" />
      </div>
      
      {/* Subtle image overlay on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
        <img src={discipline.image} alt={discipline.title} className="w-full h-full object-cover" />
      </div>
    </motion.div>
  );
};

const Disciplines: React.FC = () => {
  return (
    <section id="disciplines" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Nos Disciplines</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto" />
          <p className="text-zinc-500 mt-6 max-w-2xl mx-auto">
            Une approche complète de l'art martial, adaptée à tous les niveaux, du débutant au compétiteur.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISCIPLINES.map((d, i) => (
            <DisciplineCard key={d.id} discipline={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Disciplines;
