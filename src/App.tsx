import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform,
  useSpring,
  useMotionValue
} from 'motion/react';
import { 
  Calculator, 
  Home, 
  Globe, 
  Zap, 
  Leaf, 
  MapPin, 
  ArrowRight, 
  Cpu, 
  Factory, 
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Phone
} from 'lucide-react';

// --- Types ---
interface CardProps {
  title: string;
  subtitle: string;
  image?: string;
  icon: React.ReactNode;
  buttonText?: string;
  onClick?: () => void;
  className?: string;
  large?: boolean;
}

// --- Components ---

const Background = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-premium-black pointer-events-none">
      {/* Texture Layer */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
      
      {/* Animated Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-copper-metallic/20 blur-[120px]"
      />
      
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -40, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-burnt-orange/10 blur-[150px]"
      />

      {/* Tech Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

const SmartCard = ({ title, subtitle, image, icon, buttonText, onClick, large = false }: CardProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 400 };
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), springConfig);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      className={`relative group overflow-hidden rounded-3xl glass-premium ${large ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square md:aspect-auto md:h-80'}`}
      onClick={onClick}
    >
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0 z-0">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-premium-black via-premium-black/40 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 h-full p-6 flex flex-col justify-end">
        <motion.div 
          style={{ translateZ: 50 }}
          className="w-12 h-12 rounded-2xl bg-copper-metallic/20 border border-copper-metallic/30 flex items-center justify-center mb-4 text-copper-metallic group-hover:bg-copper-metallic group-hover:text-white transition-colors duration-300"
        >
          {icon}
        </motion.div>
        
        <div style={{ translateZ: 40 }}>
          <h3 className="text-xl md:text-2xl font-bold mb-1 tracking-tight text-white group-hover:text-amber-glow transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {subtitle}
          </p>
        </div>

        {buttonText && (
          <motion.button 
            style={{ translateZ: 30 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-copper-metallic border border-white/10 text-sm font-medium transition-all group-hover:border-copper-metallic/50 active:scale-95"
          >
            {buttonText}
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -inset-1 bg-gradient-to-r from-copper-metallic/20 to-amber-glow/20 blur-xl" />
      </div>
    </motion.div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const whatsappNumber = "553192020603";
  const locationUrl = "https://www.google.com/maps/search/?api=1&query=Rua+Serra+Verde+39205-000+Tres+Marias+MG";

  const handleWhatsApp = () => window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  const handleLocation = () => window.open(locationUrl, '_blank');

  return (
    <div ref={containerRef} className="relative min-h-screen selection:bg-copper-metallic selection:text-white">
      <Background />

      <motion.main 
        key="content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20"
      >
        {/* HUD Status Bar */}
        <div className="fixed top-0 left-0 right-0 z-40 px-6 py-4 flex justify-between items-center pointer-events-none opacity-50 text-[10px] uppercase tracking-widest font-mono text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><div className="w-1 h-3 bg-copper-metallic" /><div className="w-1 h-3 bg-copper-metallic" /><div className="w-1 h-3 bg-gray-700" /> SIGNAL_STABLE</span>
            <span className="hidden md:inline">LAT: -18.2045 / LONG: -45.2366</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">VER: 4.0.1_STABLE</span>
            <span className="flex items-center gap-1">PWR_CELL <div className="w-6 h-3 border border-gray-700 p-0.5 rounded-sm"><div className="w-full h-full bg-copper-metallic" /></div></span>
          </div>
        </div>

        {/* Header */}
        <header className="mb-20 text-center">
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-block p-4 mb-8 glass-premium rounded-3xl"
           >
             <div className="w-16 h-8 bg-industrial-brown rounded-md border border-copper-metallic flex justify-around items-center px-2">
                <div className="w-2 h-2 rounded-full bg-copper-metallic/50" />
                <div className="w-2 h-2 rounded-full bg-copper-metallic/50" />
             </div>
           </motion.div>
           <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
             Tecnologia inteligente para <span className="text-copper-metallic">construir melhor.</span>
           </h1>
           <div className="flex flex-wrap justify-center gap-4 text-gray-400 text-sm md:text-base">
             <span className="flex items-center gap-1"><Cpu className="w-4 h-4 text-copper-metallic" /> Mais economia</span>
             <span className="flex items-center gap-1 text-white/10 md:inline hidden">•</span>
             <span className="flex items-center gap-1"><Zap className="w-4 h-4 text-copper-metallic" /> Mais rapidez</span>
             <span className="flex items-center gap-1 text-white/10 md:inline hidden">•</span>
             <span className="flex items-center gap-1"><Leaf className="w-4 h-4 text-copper-metallic" /> Menos desperdício</span>
           </div>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* CARD 1 — ORÇAMENTO */}
          <SmartCard 
            large
            title="Solicitar Orçamento"
            subtitle="Simule sua obra agora e descubra a revolução do tijolo ecológico."
            icon={<Calculator />}
            buttonText="WhatsApp Rápido"
            image="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
            onClick={handleWhatsApp}
          />

          {/* CARD 2 — PROJETOS */}
          <SmartCard 
            title="Projetos Realizados"
            subtitle="Explore obras modernas e sustentáveis."
            icon={<Home />}
            image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
            onClick={handleWhatsApp}
            buttonText="Ver obras"
          />

          {/* CARD 3 — SITE */}
          <SmartCard 
            title="Visitar o Site"
            subtitle="Conheça todos os detalhes da nossa tecnologia proprietária."
            icon={<Globe />}
            buttonText="Abrir site"
            image="https://images.unsplash.com/photo-1541888941255-081d746fedff?auto=format&fit=crop&q=80&w=800"
            onClick={() => window.open('https://terrabricks.com.br', '_blank')}
          />

          {/* CARD 4 — COMO FUNCIONA */}
          <SmartCard 
            title="Como Funciona"
            subtitle="Sistema estrutural inteligente com encaixe perfeito."
            icon={<Zap />}
            image="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800"
            onClick={handleWhatsApp}
            buttonText="Conhecer sistema"
          />

          {/* CARD 5 — BENEFÍCIOS */}
          <SmartCard 
            title="Benefícios"
            subtitle="Conforto térmico, resistência e sustentabilidade real."
            icon={<ShieldCheck />}
            image="https://images.unsplash.com/photo-1460574283810-2aab119d8511?auto=format&fit=crop&q=80&w=800"
            onClick={handleWhatsApp}
            buttonText="Vantagens"
          />

          {/* CARD 6 — LOCALIZAÇÃO */}
          <SmartCard 
            large
            title="Localização"
            subtitle="Rua Serra Verde, Três Marias - MG. Conheça nossa fábrica e nossa tecnologia de perto."
            icon={<MapPin />}
            image="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200"
            onClick={handleLocation}
            buttonText="Abrir Mapa"
          />

        </div>

        {/* Footer */}
        <footer className="mt-32 pb-20 text-center">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12" />
          <h2 className="text-xl font-bold tracking-tight mb-2">TERRABRICKS — Fábrica de Tijolos</h2>
          <p className="text-gray-500 max-w-sm mx-auto">
            Construção sustentável com tecnologia inteligente. © 2026
          </p>
        </footer>

        {/* Floating Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-copper-metallic rounded-full flex items-center justify-center shadow-lg shadow-copper-metallic/40 border border-white/20"
          title="Solicitar Orçamento"
          onClick={handleWhatsApp}
        >
          <Phone className="w-8 h-8 text-white fill-white/10" />
        </motion.button>
      </motion.main>
    </div>
  );
}
