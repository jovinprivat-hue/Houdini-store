import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      
      {/* Top Image Container with Smooth Hover Cross-Fade */}
      <div 
        className="relative aspect-[3/4] bg-slate-100 overflow-hidden cursor-pointer" 
        onClick={() => onQuickView(product)}
      >
        {/* Primary Image */}
        <img 
          src={product.images[0]} 
          alt={product.name}
          className={`w-full h-full object-cover object-center transition-all duration-500 ease-out ${
            product.images.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
          }`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null;
            target.src = "https://placehold.co/600x800/f1f5f9/333333?text=Vêtement+Houdini";
          }}
        />

        {/* Secondary Image on Hover */}
        {product.images.length > 1 && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} - Vue 2`}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = product.images[0];
            }}
          />
        )}

        {/* Status Badges - Upper Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 items-start">
          {product.isNew && (
            <span className="bg-cyan-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              + Nouveau
            </span>
          )}
          {product.isPromo && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              Promo -20%
            </span>
          )}
          {product.stock === 0 ? (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              Rupture de stock
            </span>
          ) : product.stock <= 5 ? (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
              Plus que {product.stock} !
            </span>
          ) : null}
        </div>

        {/* Wishlist Heart Button - Upper Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2.5 sm:p-3 rounded-full shadow-md transition-transform duration-200 active:scale-90 z-10 ${
            isWishlisted 
              ? 'bg-rose-500 text-white' 
              : 'bg-white/90 text-slate-700 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hidden sm:block">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full bg-white/95 backdrop-blur text-slate-900 text-sm font-bold py-3 px-4 rounded-xl shadow-lg hover:bg-slate-900 hover:text-white transition-colors"
          >
            Aperçu Rapide
          </button>
        </div>
      </div>

      {/* Product Info Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand Name */}
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            {product.brand}
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="font-semibold text-slate-900 text-sm hover:text-cyan-600 transition cursor-pointer line-clamp-1 mb-1"
          >
            {product.name}
          </h3>

          {/* Stock Indicator Label */}
          <div className="flex items-center gap-1 mb-2">
            <span className={`w-1.5 h-1.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            <span className={`text-[11px] font-medium ${product.stock > 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              {product.stock > 0 ? 'En stock' : 'Rupture de stock'}
            </span>
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base font-extrabold text-slate-900 font-mono">
              {product.price.toLocaleString('fr-FR')} Ar
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through font-mono">
                {product.originalPrice.toLocaleString('fr-FR')} Ar
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className={`p-2.5 sm:p-3 rounded-xl transition cursor-pointer ${
              product.stock > 0 
                ? 'bg-slate-100 text-slate-900 hover:bg-cyan-500 hover:text-white active:scale-95 shadow-sm' 
                : 'bg-slate-100 text-slate-300 cursor-not-allowed'
            }`}
            title={product.stock > 0 ? "Ajouter au panier" : "En rupture"}
          >
            <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </div>
  );
};
