import React from 'react';
import { Search, Heart, ShoppingBag, User, X } from 'lucide-react';

interface MainHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const MainHeader: React.FC<MainHeaderProps> = ({
  searchQuery,
  setSearchQuery,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center">
            <span className="text-cyan-600 font-serif mr-0.5">$</span>houdini
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-2 sm:mx-6">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Que recherchez-vous aujourd'hui ? (ex: polo, pull, uniqlo...)"
              className="w-full pl-10 pr-9 py-2 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-sm border border-transparent focus:border-cyan-500 rounded-full transition outline-none text-slate-800 placeholder-slate-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Actions Right */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* User Profile */}
          <button className="hidden sm:flex items-center space-x-2 text-slate-700 hover:text-cyan-600 p-2 px-3.5 rounded-xl hover:bg-slate-100 transition cursor-pointer font-bold">
            <User className="w-5 h-5" />
            <span className="text-xs sm:text-sm font-bold">Mon Compte</span>
          </button>

          {/* Wishlist */}
          <button 
            onClick={onOpenWishlist}
            className="relative p-2.5 sm:p-3 text-slate-700 hover:text-rose-500 transition rounded-full hover:bg-slate-100 cursor-pointer"
            title="Mes favoris"
          >
            <Heart className="w-6 h-6" />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button 
            onClick={onOpenCart}
            className="relative flex items-center gap-2.5 bg-slate-900 hover:bg-cyan-600 text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-full transition shadow-md hover:shadow-lg cursor-pointer hover:scale-105 active:scale-95"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-slate-900">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-xs sm:text-sm font-extrabold tracking-wide hidden sm:inline">Panier</span>
          </button>
        </div>
      </div>
    </header>
  );
};
