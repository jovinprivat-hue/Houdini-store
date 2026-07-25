import React from 'react';
import { ShoppingBag, X, Check, Trash2, ChevronRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, size: string, color: string, newQty: number) => void;
  onRemoveItem: (id: number, size: string, color: string) => void;
  onStartCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onStartCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const freeShippingThreshold = 350000;
  const shippingFee = 20000;
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Drawer Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-cyan-600" />
              <h2 className="font-extrabold text-slate-900 text-lg">Mon Panier</h2>
              <span className="text-xs bg-cyan-100 text-cyan-700 px-2.5 py-1 rounded-full font-bold">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} articles
              </span>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 text-slate-500 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free shipping gauge */}
          <div className="bg-slate-900 text-white p-3.5 px-5 text-xs">
            <div className="flex justify-between items-center mb-1.5 font-medium">
              {remainingForFreeShipping === 0 ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Vous bénéficiez de la livraison GRATUITE !
                </span>
              ) : (
                <span>Plus que <strong className="text-cyan-400">{remainingForFreeShipping.toLocaleString('fr-FR')} Ar</strong> pour la livraison offerte !</span>
              )}
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-cyan-500 transition-all duration-500" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-slate-100">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-12">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-slate-300" />
                </div>
                <p className="font-bold text-slate-700 mb-1">Votre panier est vide</p>
                <p className="text-xs text-slate-400 mb-6">Découvrez nos collections minimalistes</p>
                <button 
                  onClick={onClose}
                  className="bg-slate-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-cyan-600 transition"
                >
                  Découvrir la boutique
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                  <img 
                    src={item.images[0]} 
                    alt={item.name} 
                    className="w-16 h-20 object-cover rounded-xl bg-slate-100"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h4>
                        <button 
                          onClick={() => onRemoveItem(item.id, item.selectedSize, item.selectedColor)}
                          className="text-slate-400 hover:text-rose-500 transition p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500 space-x-2 mt-0.5">
                        <span>Taille: <strong className="text-slate-700">{item.selectedSize}</strong></span>
                        {item.selectedColor && (
                          <span>• Couleur: <strong className="text-slate-700">{item.selectedColor}</strong></span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="px-3 py-1.5 text-slate-600 hover:text-slate-900 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold font-mono">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="px-3 py-1.5 text-slate-600 hover:text-slate-900 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-extrabold text-xs text-slate-900 font-mono">
                        {(item.price * item.quantity).toLocaleString('fr-FR')} Ar
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer / Checkout CTA */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span className="font-bold text-slate-900 font-mono">{subtotal.toLocaleString('fr-FR')} Ar</span>
                </div>
                <div className="flex justify-between">
                  <span>Frais de livraison</span>
                  <span className="font-bold text-emerald-600">
                    {remainingForFreeShipping === 0 ? 'Gratuit' : `${shippingFee.toLocaleString('fr-FR')} Ar`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total TTC</span>
                  <span className="font-mono text-cyan-600">
                    {(subtotal + (remainingForFreeShipping === 0 ? 0 : shippingFee)).toLocaleString('fr-FR')} Ar
                  </span>
                </div>
              </div>

              <button 
                onClick={onStartCheckout}
                className="w-full bg-slate-900 hover:bg-cyan-600 text-white font-extrabold text-sm py-4 rounded-xl shadow-xl transition flex items-center justify-center gap-2.5 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Passer la commande</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
