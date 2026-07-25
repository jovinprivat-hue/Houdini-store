import React, { useState, useEffect } from 'react';
import { X, Star, Minus, Plus, ShoppingBag, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, ProductColor } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size?: string, color?: string | null, quantity?: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  if (!product) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(product.colors[0] || null);
  const [quantity, setQuantity] = useState<number>(1);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(false);

  const images = product.images && product.images.length > 0 ? product.images : [product.images[0]];
  const currentImage = images[selectedImageIndex] || images[0];

  // Preload all product images into browser cache upon modal mount or product change
  useEffect(() => {
    setSelectedImageIndex(0);
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [product]);

  // Keyboard navigation for Escape (close) and Arrow keys (image gallery)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === 'ArrowRight') {
        setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, images.length]);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 cursor-pointer"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200 cursor-default border border-slate-100 my-auto custom-scrollbar"
      >
        {/* Prominent Sticky/Absolute Close Button (Top Right) */}
        <button 
          onClick={onClose}
          aria-label="Fermer le détail du produit"
          title="Fermer / Quitter (Échap)"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-rose-600 text-white font-extrabold text-sm rounded-full shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
        >
          <span className="hidden sm:inline">Fermer</span>
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Gallery Column */}
          <div className="p-5 sm:p-6 bg-slate-50 flex flex-col items-center justify-between relative select-none">
            
            {/* Main Display Image with Motion Fade & Navigation Arrows */}
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-sm bg-slate-100 mb-4 group">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImage}
                  src={currentImage} 
                  alt={product.name}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  onLoad={() => setIsImageLoading(false)}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Image Loading Overlay Spinner */}
              {isImageLoading && (
                <div className="absolute inset-0 bg-slate-100/60 backdrop-blur-xs flex items-center justify-center z-10">
                  <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                </div>
              )}

              {/* Image Index Indicator Badge */}
              {images.length > 1 && (
                <div className="absolute top-3 left-3 z-20 bg-slate-900/80 backdrop-blur text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/20">
                  {selectedImageIndex + 1} / {images.length}
                </div>
              )}

              {/* Prev / Next Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    title="Image précédente (Flèche gauche)"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white backdrop-blur transition-all duration-200 opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[3]" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    title="Image suivante (Flèche droite)"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white backdrop-blur transition-all duration-200 opacity-80 group-hover:opacity-100 hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5 stroke-[3]" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Row with Smooth Hover/Active States */}
            <div className="flex gap-2.5 overflow-x-auto max-w-full pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (idx !== selectedImageIndex) {
                      setIsImageLoading(true);
                      setSelectedImageIndex(idx);
                    }
                  }}
                  className={`relative w-14 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer shrink-0 ${
                    selectedImageIndex === idx 
                      ? 'border-emerald-500 ring-2 ring-emerald-300 shadow-md scale-105' 
                      : 'border-transparent opacity-60 hover:opacity-100 hover:scale-102'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  {selectedImageIndex === idx && (
                    <div className="absolute inset-0 border-2 border-emerald-500 rounded-xl pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Brand & Badges */}
              <div className="flex items-center justify-between mb-2 pr-16 sm:pr-20">
                <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                  {product.brand}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  product.stock > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {product.stock > 0 ? `En Stock (${product.stock} dispo)` : 'Rupture de Stock'}
                </span>
              </div>

              {/* Product Title */}
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                {product.name}
              </h2>

              {/* Price & Rating */}
              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <span className="text-2xl font-extrabold text-slate-900 font-mono">
                  {product.price.toLocaleString('fr-FR')} Ar
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-slate-400 line-through font-mono">
                    {product.originalPrice.toLocaleString('fr-FR')} Ar
                  </span>
                )}
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Color Picker */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-5">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Couleur : <span className="text-slate-600 font-normal">{selectedColor?.name}</span>
                  </label>
                  <div className="flex gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-7 h-7 rounded-full border-2 transition ${
                          selectedColor?.name === color.name ? 'border-emerald-500 scale-110 ring-2 ring-emerald-200' : 'border-slate-200'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Taille Sélectionnée : <span className="text-emerald-600">{selectedSize}</span>
                  </label>
                  <button className="text-[11px] text-slate-500 hover:underline">Guide des tailles</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl border transition cursor-pointer ${
                        selectedSize === size
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Detailed features bullet points */}
              <div className="bg-slate-50 p-3.5 rounded-xl mb-6">
                <h4 className="text-[11px] font-bold uppercase text-slate-500 mb-1">Détails & Entretien</h4>
                <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside">
                  {product.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantity and Add To Cart Actions */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3.5 font-extrabold text-sm font-mono text-slate-900">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="p-3 text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(product, selectedSize, selectedColor?.name, quantity);
                    onClose();
                  }}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-extrabold text-sm transition shadow-lg cursor-pointer ${
                    product.stock > 0 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 active:scale-98' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>{product.stock > 0 ? 'Ajouter au Panier' : 'Rupture de stock'}</span>
                </button>

                <button 
                  onClick={() => onToggleWishlist(product.id)}
                  className={`p-3.5 sm:p-4 rounded-xl border transition cursor-pointer ${
                    isWishlisted ? 'bg-rose-50 border-rose-200 text-rose-500' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title={isWishlisted ? "Retirer des favoris" : "Ajouter aux favoris"}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Secondary Explicit Quit / Close Button */}
              <button
                onClick={onClose}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-bold text-xs sm:text-sm rounded-xl transition flex items-center justify-center gap-2 border border-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-500" />
                <span>Quitter la fiche produit</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
