import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShoppingBag, Truck, Lock, RotateCcw, Headphones } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroBanner: React.FC = () => {
  // Typewriter (Mode écriture) state
  const fullText1 = "Collection Minimaliste";
  const fullText2 = "LESS IS MORE";

  const [typedText1, setTypedText1] = useState("");
  const [typedText2, setTypedText2] = useState("");
  const [isDone1, setIsDone1] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (!isDone1) {
      if (typedText1.length < fullText1.length) {
        timer = setTimeout(() => {
          setTypedText1(fullText1.slice(0, typedText1.length + 1));
        }, 50);
      } else {
        setIsDone1(true);
      }
    } else {
      if (typedText2.length < fullText2.length) {
        timer = setTimeout(() => {
          setTypedText2(fullText2.slice(0, typedText2.length + 1));
        }, 90);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText1, typedText2, isDone1]);

  // Reassurance features data
  const reassuranceItems = [
    {
      icon: Truck,
      title: "Livraison Rapide",
      subtitle: "Offerte dès 200 000 Ar",
    },
    {
      icon: Lock,
      title: "Paiement Sécurisé",
      subtitle: "Transactions 100% cryptées",
    },
    {
      icon: RotateCcw,
      title: "Retours sous 30 jours",
      subtitle: "Satisfait ou remboursé",
    },
    {
      icon: Headphones,
      title: "Support Client 24/7",
      subtitle: "À votre écoute 7j/7",
    },
  ];

  return (
    <div className="relative bg-[#f8f9fb] rounded-3xl overflow-hidden my-6 mx-4 sm:mx-6 lg:mx-8 border border-slate-200/80 shadow-sm">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-10 lg:pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Framed Eyebrow Tag / Cadre Très Visible */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white border-2 border-emerald-500 shadow-md shadow-emerald-500/10 text-slate-900 font-extrabold text-xs uppercase tracking-wider"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-800 font-extrabold">Collection Haute Saison 2026</span>
            </motion.div>

            {/* Titles with Typewriter (Mode Écriture) Animation */}
            <div className="space-y-1 min-h-[100px] sm:min-h-[130px] flex flex-col justify-end">
              <h2 className="text-xl sm:text-2xl font-medium tracking-wide text-slate-600 uppercase font-sans flex items-center">
                <span>{typedText1}</span>
                {!isDone1 && (
                  <span className="inline-block w-2 h-5 bg-emerald-600 ml-1 animate-pulse" />
                )}
              </h2>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-950 font-sans leading-[1.05] flex items-center flex-wrap">
                <span className="inline-block bg-gradient-to-r from-slate-950 via-emerald-600 to-teal-800 bg-clip-text text-transparent uppercase font-black">
                  {typedText2}
                </span>
                {isDone1 && (
                  <span className="inline-block w-3 h-10 sm:h-14 bg-emerald-600 ml-1.5 animate-pulse rounded-sm" />
                )}
              </h1>
            </div>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-600 font-medium max-w-lg leading-relaxed"
            >
              Des pièces intemporelles aux finitions parfaites. Conçues pour durer, pensées pour affirmer votre style.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a 
                href="#catalog"
                className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Explorer le catalogue</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#catalog"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 font-extrabold text-base px-7 py-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-slate-600" />
                <span>Éditions Limitées</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Model with Green Curved Background & Floating Cards */}
          <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] flex items-center justify-center my-4 lg:my-0">
            
            {/* Curved Green Backdrop Oval */}
            <div className="absolute w-[220px] sm:w-[320px] lg:w-[380px] h-[280px] sm:h-[380px] lg:h-[430px] bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 rounded-[45px] sm:rounded-[80px] shadow-2xl rotate-[-8deg] transform scale-100"></div>

            {/* Model Image */}
            <div className="relative z-10 w-[210px] sm:w-[300px] lg:w-[360px] h-[300px] sm:h-[400px] lg:h-[460px] flex items-end justify-center">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" 
                alt="Houdini Collection Minimaliste" 
                className="w-full h-full object-cover object-top drop-shadow-2xl rounded-3xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = "https://placehold.co/600x800/10b981/ffffff?text=HOUDINI+COLLECTION";
                }}
              />
            </div>

            {/* Floating Product Cards (Glassmorphism White Cards with Soft Shadows) */}
            
            {/* Floating Card 1: Top Left */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 -left-1 sm:left-2 z-20 bg-white/95 backdrop-blur-md p-2 sm:p-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 w-36 sm:w-44"
            >
              <img 
                src="https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=200&auto=format&fit=crop" 
                alt="Polo Soft Cotton" 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-900 truncate">Polo Soft</h4>
                <p className="text-[9px] sm:text-[10px] font-extrabold text-emerald-600 font-mono">180 000 Ar</p>
              </div>
            </motion.div>

            {/* Floating Card 2: Top Right */}
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-4 -right-1 sm:right-2 z-20 bg-white/95 backdrop-blur-md p-2 sm:p-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 w-36 sm:w-44"
            >
              <img 
                src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=200&auto=format&fit=crop" 
                alt="Pull Col Montant" 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-900 truncate">Pull Montant</h4>
                <p className="text-[9px] sm:text-[10px] font-extrabold text-emerald-600 font-mono">290 000 Ar</p>
              </div>
            </motion.div>

            {/* Floating Card 3: Middle Left (Hidden on very small phones to prevent screen clutter) */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="hidden sm:flex absolute bottom-14 -left-2 sm:left-4 z-20 bg-white/95 backdrop-blur-md p-2.5 rounded-2xl shadow-xl border border-slate-100 items-center gap-3 w-44 sm:w-48"
            >
              <img 
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=200&auto=format&fit=crop" 
                alt="Sweat Minimalist" 
                className="w-10 h-10 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-[11px] font-bold text-slate-900 truncate">Sweat Minimalist</h4>
                <p className="text-[10px] font-extrabold text-emerald-600 font-mono">270 000 Ar</p>
              </div>
            </motion.div>

            {/* Floating Card 4: Bottom Right */}
            <motion.div 
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-2 -right-1 sm:right-4 z-20 bg-white/95 backdrop-blur-md p-2 sm:p-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2.5 w-36 sm:w-44"
            >
              <img 
                src="https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=200&auto=format&fit=crop" 
                alt="Veste Oversize" 
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div className="overflow-hidden">
                <h4 className="text-[10px] sm:text-[11px] font-bold text-slate-900 truncate">Veste Oversize</h4>
                <p className="text-[9px] sm:text-[10px] font-extrabold text-emerald-600 font-mono">540 000 Ar</p>
              </div>
            </motion.div>

          </div>

        </div>

        {/* Animated Reassurance Section Bar at the Bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="mt-8 sm:mt-10 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {reassuranceItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-center gap-3.5 p-3 sm:p-4 rounded-2xl bg-white/80 hover:bg-white border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-md transition-all duration-300 group cursor-default"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </div>
  );
};

