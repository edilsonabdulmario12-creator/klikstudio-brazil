import { motion } from 'motion/react';

const portfolioItems = [
  { id: 1, title: 'Corporate Summit', cat: 'Eventos', url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200' },
  { id: 2, title: 'Eternal Vows', cat: 'Casamentos', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200' },
  { id: 3, title: 'Tech Branding', cat: 'Marcas', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200' },
  { id: 4, title: 'Grand Celebration', cat: 'Formaturas', url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200' },
  { id: 5, title: 'Urban Networking', cat: 'Networking', url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200' },
  { id: 6, title: 'Artistic Portrayal', cat: 'Retratos', url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200' },
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-brand-cyan font-medium tracking-[0.2em] uppercase text-xs mb-2 block">Nossa Galeria</span>
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight">O VISUAL QUE VICIA</h2>
          </div>
          <button className="text-xs uppercase tracking-widest font-bold border-b border-white/20 pb-2 hover:text-brand-cyan hover:border-brand-cyan transition-all">
            Ver galeria completa
          </button>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-2xl cursor-pointer border border-white/5 shadow-2xl bg-zinc-900/50 backdrop-blur-sm"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full md:grayscale md:opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-brand-cyan text-[10px] uppercase tracking-[0.3em] font-bold mb-2">{item.cat}</span>
                <h3 className="text-2xl font-serif italic text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
