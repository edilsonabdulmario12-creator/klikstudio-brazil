import { motion } from 'motion/react';
import { Briefcase, Heart, GraduationCap, Users, Camera } from 'lucide-react';

const services = [
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Empresarial",
    desc: "Fotografia corporativa, retratos executivos e cobertura de congressos com olhar estratégico."
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Casamentos",
    desc: "A eternização do momento mais sublime com técnica cinematográfica e sensibilidade."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Networking",
    desc: "Eventos sociais e de negócios capturados para potencializar sua imagem profissional."
  },
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Marcas",
    desc: "Lifestyle e produtos que conectam o propósito da sua marca aos seus clientes."
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Formaturas",
    desc: "A celebração de uma conquista monumental, registrada com a grandiosidade que merece."
  }
];

export const Services = () => {
  return (
    <section id="servicos" className="py-24 px-6 bg-black">
      <div className="container mx-auto">
        <div className="mb-16">
          <span className="text-brand-cyan font-medium tracking-[0.2em] uppercase text-xs mb-2 block">O que fazemos</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight">SERVIÇOS DE ELITE</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-morphism p-10 rounded-3xl group hover:border-brand-cyan/30 transition-all duration-500"
            >
              <div className="text-brand-cyan mb-6 group-hover:scale-110 transition-transform origin-left">
                {s.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{s.title}</h3>
              <p className="text-white/50 font-light leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
