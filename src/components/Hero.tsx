import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-12">
      {/* Background Blobs matching Immersive UI */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-brand-cyan/20 rounded-full blur-[120px] z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[150px] z-0" />

      <div className="container mx-auto z-10 flex flex-col items-start text-left">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-4 px-3 py-1 border border-brand-accent/30 w-fit rounded-full bg-brand-accent/5">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-cyan">Photography Excellence</span>
          </div>
          
          <h1 className="font-serif italic text-white text-5xl md:text-7xl lg:text-8xl leading-tight mb-6">
            Memórias do<br />
            <span className="not-italic font-sans font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 uppercase">amanhã</span>
          </h1>

          <p className="text-white/50 max-w-md text-lg md:text-xl leading-relaxed mb-10 font-light">
            Capturando a essência de eventos corporativos, marcas e celebrações com um olhar futurista e profissional.
          </p>
          
          <div className="flex flex-wrap gap-6 mb-16">
            <a 
              href="#portfolio" 
              className="px-10 py-4 bg-white text-black text-[12px] font-bold uppercase tracking-widest hover:bg-brand-cyan transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Ver Portfólio
            </a>
            <a 
              href="mailto:klikstudio.brazil@gmail.com" 
              className="px-10 py-4 border border-white/20 text-white text-[12px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
            >
              Orçamentos
            </a>
          </div>

          <div className="flex items-center gap-8 border-t border-white/10 pt-8 mt-4">
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">150+</span>
              <span className="text-[10px] uppercase tracking-tighter text-white/40">Eventos Realizados</span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-2xl">45k</span>
              <span className="text-[10px] uppercase tracking-tighter text-white/40">Fotos Entregues</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative pulse element from theme */}
      <div className="absolute top-1/2 right-[10%] w-64 h-64 border border-blue-500/10 rounded-full animate-pulse hidden lg:block" />
    </section>
  );
};
