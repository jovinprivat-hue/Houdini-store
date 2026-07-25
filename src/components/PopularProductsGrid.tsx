import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Star, ShoppingBag, Eye, Heart, Check, Sparkles, TrendingUp } from 'lucide-react';
import { Product } from '../types';

interface PopularProductsGridProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size?: string, color?: string | null) => void;
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
}

export const PopularProductsGrid: React.FC<PopularProductsGridProps> = ({
  products,
  onQuickView,
  onAddToCart,
  wishlist,
  onToggleWishlist,
}) => {
  // Filter popular products (either isTrending, isPromo, or highest rating)
  const popularProducts = products
    .filter(p => p.isTrending || p.rating >= 4.7)
    .slice(0, 3); // Max 3 popular items

  // Track added animation state for quick feedback button
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const chosenSize = selectedSizes[product.id] || product.sizes[0] || 'M';
    onAddToCart(product, chosenSize, product.colors[0]?.name || null);
    
    // Show checkmark temporary feedback
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 1800);
  };

  const handleSizeChange = (productId: number, size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="my-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 lg:p-10 text-white relative overflow-hidden shadow-2xl border border-slate-800">
        
        {/* Background Decorative Glow Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-slate-800"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-extrabold text-xs uppercase tracking-wider mb-3">
              <Flame className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 animate-bounce" />
              <span>Grille des Meilleures Ventes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              <span>Produits les plus populaires</span>
              <Sparkles className="w-6 h-6 text-emerald-400 hidden sm:inline-block" />
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
              Plébiscités par nos clients pour leur qualité exceptionnelle. Ajoutez rapidement vos tailles préférées directement à votre panier.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <strong className="text-white font-mono">{popularProducts.length}</strong> pépites en tendance
            </span>
          </div>
        </motion.div>

        {/* Grid of Popular Products (Exactly 3 items on 1 single row in desktop/tablet) */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {popularProducts.map((product, index) => {
            const isWishlisted = wishlist.includes(product.id);
            const isAdded = addedItems[product.id];
            const currentSelectedSize = selectedSizes[product.id] || product.sizes[0] || 'M';

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="group relative bg-slate-800/60 hover:bg-slate-800/90 rounded-2xl border border-slate-700/80 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-emerald-950/30"
              >
                {/* Ranking Tag Badge */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-1 bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                  <span>N°{index + 1} Vente</span>
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className={`absolute top-3 right-3 z-20 p-2.5 sm:p-3 rounded-full backdrop-blur-md transition-all duration-200 active:scale-90 ${
                    isWishlisted
                      ? 'bg-rose-500 text-white shadow-md'
                      : 'bg-slate-900/70 text-slate-300 hover:text-rose-400 hover:bg-slate-900'
                  }`}
                  title={isWishlisted ? "Retirer des favoris" : "Ajouter aux favoris"}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>

                {/* Image Container matching rest of page ratio (aspect-[3/4]) */}
                <div 
                  className="relative aspect-[3/4] overflow-hidden bg-slate-950 cursor-pointer"
                  onClick={() => onQuickView(product)}
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className={`w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                      product.images.length > 1 ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                    }`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "https://placehold.co/600x800/1e293b/ffffff?text=Populaire";
                    }}
                  />

                  {/* Hover Secondary Image if available */}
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

                  {/* Dark Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />

                  {/* Quick View Button on Image */}
                  <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="w-full bg-slate-900/90 hover:bg-white text-white hover:text-slate-900 text-xs sm:text-sm font-bold py-2.5 sm:py-3 rounded-xl border border-slate-700/80 backdrop-blur transition-all flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Aperçu détaillé</span>
                    </button>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Brand & Category */}
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 mb-1">
                      <span className="text-emerald-400 uppercase tracking-wider">{product.brand}</span>
                      <span className="text-slate-500 font-normal">{product.category}</span>
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => onQuickView(product)}
                      className="font-bold text-white text-sm hover:text-emerald-400 transition cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-1.5 mt-1 text-xs">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="ml-1 font-bold font-mono text-slate-200">{product.rating}</span>
                      </div>
                      <span className="text-slate-500 text-[11px]">({product.reviewsCount} avis)</span>
                    </div>
                  </div>

                  {/* Size Quick Picker Row */}
                  <div className="pt-2 border-t border-slate-700/60">
                    <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5 flex justify-between">
                      <span>Taille :</span>
                      <span className="text-emerald-400 font-mono font-bold">{currentSelectedSize}</span>
                    </div>
                    <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-1">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={(e) => handleSizeChange(product.id, size, e)}
                          className={`text-xs font-bold px-2.5 py-1.5 rounded-lg transition border cursor-pointer ${
                            currentSelectedSize === size
                              ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold'
                              : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price & Quick Add Button */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
                    <div>
                      <div className="text-sm font-black font-mono text-white">
                        {product.price.toLocaleString('fr-FR')} Ar
                      </div>
                      {product.originalPrice > product.price && (
                        <div className="text-[10px] text-slate-400 line-through font-mono">
                          {product.originalPrice.toLocaleString('fr-FR')} Ar
                        </div>
                      )}
                    </div>

                    {/* Quick Add to Cart Button */}
                    <button
                      onClick={(e) => handleQuickAdd(product, e)}
                      disabled={product.stock === 0}
                      className={`relative inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold px-4 py-2.5 sm:px-4.5 sm:py-3 rounded-xl transition-all duration-300 cursor-pointer shadow-md ${
                        isAdded
                          ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                          : product.stock > 0
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20 hover:shadow-emerald-500/30 active:scale-95'
                          : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {isAdded ? (
                          <motion.span
                            key="added"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="flex items-center gap-1 font-extrabold text-slate-950"
                          >
                            <Check className="w-4 h-4 stroke-[3]" />
                            <span>Ajouté !</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="add"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            <span>Ajout Rapide</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
};
