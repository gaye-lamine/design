
import React from 'react';
import { motion } from 'framer-motion';
import { VALUES, ICON_MAP } from '../constants';
import ScrollReveal from './ScrollReveal';

const ValueItem: React.FC<{ value: any; index: number }> = ({ value, index }) => {
  return (
    <ScrollReveal delay={index * 0.1} className="flex flex-col items-center text-center">
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: index * 0.5
        }}
        className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-red-600 mb-6 hover:border-red-600 transition-colors"
      >
        {(ICON_MAP as any)[value.icon]}
      </motion.div>
      <h4 className="text-xl font-bold mb-3 uppercase tracking-wider">{value.title}</h4>
      <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
        {value.description}
      </p>
    </ScrollReveal>
  );
};

const Values: React.FC = () => {
  return (
    <section id="valeurs" className="py-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {VALUES.map((v, i) => (
            <ValueItem key={v.id} value={v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
