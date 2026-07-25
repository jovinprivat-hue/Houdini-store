import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <span className="text-2xl font-extrabold tracking-tight text-white flex items-center mb-3">
            <span className="text-cyan-500 font-serif mr-0.5">$</span>houdini
          </span>
          <p className="text-slate-400 leading-relaxed">
            Boutique de prêt-à-porter haut de gamme. Simplicité, élégance et qualité au juste prix.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Aide & Services</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Suivre ma commande</a></li>
            <li><a href="#" className="hover:text-white transition">Retours & Remboursements</a></li>
            <li><a href="#" className="hover:text-white transition">Guide des tailles</a></li>
            <li><a href="#" className="hover:text-white transition">Acheter en tant qu'invité</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Catégories</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Chemises Soft Cotton</a></li>
            <li><a href="#" className="hover:text-white transition">Pulls Zippés & Maille</a></li>
            <li><a href="#" className="hover:text-white transition">Manteaux & Surchemises</a></li>
            <li><a href="#" className="hover:text-white transition">Pantalons Chino & Tailored</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider mb-3">Newsletter</h4>
          <p className="mb-3 text-slate-400">Recevez 10% de réduction sur votre première commande.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Votre email" className="bg-slate-800 text-white px-3 py-2 rounded-xl text-xs flex-1 border border-slate-700 focus:outline-none focus:border-cyan-500" />
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-4 py-2 rounded-xl transition cursor-pointer">Ok</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 pt-6 flex flex-wrap justify-between items-center text-[11px] text-slate-500">
        <p>© 2026 Houdini Clothing Inc. Tous droits réservés.</p>
        <div className="flex space-x-4">
          <a href="#" className="hover:text-slate-300">Mentions Légales</a>
          <a href="#" className="hover:text-slate-300">Confidentialité</a>
          <a href="#" className="hover:text-slate-300">CGV</a>
        </div>
      </div>
    </footer>
  );
};
