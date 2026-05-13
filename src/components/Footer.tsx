export const Footer = () => {
  return (
    <footer className="px-12 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center z-10 bg-black/20 backdrop-blur-md gap-8">
      <div className="flex gap-12 text-[11px] text-white/40 tracking-wider">
        <div className="flex flex-col">
          <span className="text-white/80 uppercase mb-2 font-semibold">E-mail</span>
          <a href="mailto:klikstudio.brazil@gmail.com" className="hover:text-brand-cyan transition-colors">
            klikstudio.brazil@gmail.com
          </a>
        </div>
        <div className="flex flex-col">
          <span className="text-white/80 uppercase mb-2 font-semibold">Localização</span>
          <span>Brasil | Projetos Globais</span>
        </div>
      </div>
      
      <div className="flex flex-col items-center md:items-end gap-4">
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mr-2">© 2024 KlikStudio</span>
          <a 
            href="https://wa.me/258852340888" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 px-6 py-3 rounded-full transition-all group"
          >
            <div className="w-2 h-2 bg-[#25D366] rounded-full group-hover:shadow-[0_0_8px_#25D366]"></div>
            <span className="text-[#25D366] font-bold text-[10px] tracking-widest uppercase">Direct Contact</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
