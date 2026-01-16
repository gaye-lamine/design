
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 flex items-center justify-center font-bold text-lg rounded">B</div>
            <span className="font-bold tracking-widest">BANLIEU KARATÉ CLUB</span>
          </div>
          
          <div className="flex gap-8 text-zinc-500 text-xs uppercase tracking-widest font-medium">
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Conditions d'adhésion</a>
          </div>

          <div className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} BKC Dakar. Tous droits réservés.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
