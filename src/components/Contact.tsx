import { motion } from 'motion/react';
import { Mail, MessageCircle, Phone, Instagram, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contacto" className="py-24 px-6 bg-white/[0.02]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-brand-cyan font-medium tracking-[0.2em] uppercase text-xs mb-2 block">Vamos conversar</span>
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-8">TRANSFORME SUA VISÃO EM LEGADO</h2>
            <p className="text-white/60 font-light text-lg mb-12 max-w-md">
              Entre em contato agora para orçamentos personalizados e disponibilidade de agenda na região de Brasil e além.
            </p>
            
            <div className="space-y-6">
              <a 
                href="mailto:klikstudio.brazil@gmail.com" 
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 rounded-full glass-morphism flex items-center justify-center group-hover:bg-brand-cyan group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block mb-1">Email</span>
                  <span className="text-xl font-display group-hover:text-brand-cyan transition-colors">brazilklikstudio@gmail.com</span>
                </div>
              </a>

              <a 
                href="https://wa.me/258852340888" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 rounded-full glass-morphism flex items-center justify-center group-hover:bg-green-500 group-hover:border-transparent transition-all">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block mb-1">WhatsApp</span>
                  <span className="text-xl font-display group-hover:text-green-500 transition-colors">+258 852 340 888</span>
                </div>
              </a>
            </div>
          </div>

          <div className="glass-morphism p-8 md:p-12 rounded-[40px]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-2">Nome Completo</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-cyan transition-all" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-2">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-cyan transition-all" placeholder="seu@email.com" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-2">Serviço de Interesse</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-cyan transition-all appearance-none cursor-pointer">
                  <option className="bg-neutral-900">Eventos Corporativos</option>
                  <option className="bg-neutral-900">Branding / Marcas</option>
                  <option className="bg-neutral-900">Casamento</option>
                  <option className="bg-neutral-900">Formatura</option>
                  <option className="bg-neutral-900">Networking</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:border-brand-cyan transition-all" placeholder="Fale um pouco sobre o seu projeto..."></textarea>
              </div>
              <button className="w-full bg-brand-cyan text-black py-5 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Enviar Mensagem
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
