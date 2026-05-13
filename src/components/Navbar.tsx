import { motion, useScroll, useTransform } from 'motion/react';
import { Camera, Image as ImageIcon, Users, Briefcase, GraduationCap, Heart, Mail, Phone, Instagram, Linkedin, Globe } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-morphism border-b-white/5 px-12 py-8 flex justify-between items-center bg-black/20 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 border-2 border-white flex items-center justify-center rotate-45">
          <div className="w-2 h-2 bg-white"></div>
        </div>
        <span className="font-display font-light text-xl tracking-[0.3em] uppercase ml-2">
          Klikstudio <span className="text-brand-cyan">|</span> Brasil
        </span>
      </div>
      
      <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.2em] font-medium text-white/60">
        <a href="#inicio" className="text-white border-b border-white/50 pb-1">Início</a>
        <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
        <a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a>
        <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
      </div>

      <a 
        href="https://wa.me/258852340888" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hidden lg:flex items-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 px-6 py-3 rounded-full transition-all group"
      >
        <div className="w-2 h-2 bg-[#25D366] rounded-full group-hover:shadow-[0_0_8px_#25D366]"></div>
        <span className="text-[#25D366] font-bold text-[10px] tracking-widest uppercase">Orçamento</span>
      </a>
    </nav>
  );
};
