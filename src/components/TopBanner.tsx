import React from 'react';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

export const TopBanner: React.FC = () => {
  return (
    <div className="bg-[#0d131a] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center space-x-6 text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 hover:text-white transition">
            <Truck className="w-3.5 h-3.5 text-cyan-500" />
            Livraison Express Gratuite dès 350 000 Ar
          </span>
          <span className="hidden sm:flex items-center gap-1.5 hover:text-white transition">
            <RotateCcw className="w-3.5 h-3.5 text-cyan-500" />
            Retours Faciles sous 30 Jours
          </span>
          <span className="hidden md:flex items-center gap-1.5 hover:text-white transition">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
            Paiement 100% Sécurisé
          </span>
        </div>
        <div className="flex items-center space-x-4 text-[11px] sm:text-xs">
          <span className="flex items-center gap-1">
            🇲🇬 MGA (Ar)
          </span>
          <span className="text-slate-600">|</span>
          <span className="cursor-pointer hover:text-white">Aide & FAQ</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-200 font-medium cursor-pointer hover:text-cyan-400">
            Bienvenue, Abdel Rahman
          </span>
        </div>
      </div>
    </div>
  );
};
