
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 flex items-center justify-center font-bold text-xl rounded">B</div>
          <span className="font-bold text-lg tracking-wider hidden sm:block">BANLIEU KARATÉ CLUB</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
          <a href="#" className="hover:text-red-600 transition-colors">Accueil</a>
          <a href="#disciplines" className="hover:text-red-600 transition-colors">Disciplines</a>
          <a href="#valeurs" className="hover:text-red-600 transition-colors">Valeurs</a>
          <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
        </div>

        <button className="bg-white text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300">
          Nous Rejoindre
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
