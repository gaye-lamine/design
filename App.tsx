
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Disciplines from './components/Disciplines';
import Values from './components/Values';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

/**
 * GalleryImage component handles the parallax logic for individual images.
 * By tracking the scroll progress of each specific container, we can move the
 * image at a different speed relative to the rest of the page.
 */
const GalleryImage: React.FC<{ src: string }> = ({ src }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this specific image container within the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map the 0-1 scroll progress to a subtle vertical shift
  // This gives the impression of depth (the image content is "behind" the grid)
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div 
      ref={containerRef} 
      className="aspect-[4/5] overflow-hidden group relative bg-zinc-900 border border-zinc-800/50"
    >
      <motion.img 
        src={src} 
        alt="Karaté Club Gallery" 
        style={{ y, scale: 1.2 }} // Initial scale 1.2 provides buffer for parallax movement
        whileHover={{ scale: 1.25 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover grayscale transition-[filter] duration-700 group-hover:grayscale-0"
      />
      {/* Subtle overlay for refined interaction */}
      <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-red-600 selection:text-white selection:bg-opacity-30">
      <Navbar />
      <main>
        <Hero />
        <Disciplines />
        <Values />
        
        {/* Gallery Section - Enhanced with Parallax Scroll */}
        <section className="py-24 bg-zinc-950 overflow-hidden">
          <div className="max-w-[1600px] mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <GalleryImage 
                  key={i} 
                  src={`https://picsum.photos/seed/karate${i}/600/800`} 
                />
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
