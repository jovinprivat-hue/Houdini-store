import React, { useState } from 'react';
import { X, Shield, Check } from 'lucide-react';
import { CartItem, CheckoutFormData } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onCompleteOrder: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onCompleteOrder,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(1);
  const [isGuest, setIsGuest] = useState<boolean>(true);
  const [formData, setFormData] = useState<CheckoutFormData>({
    email: 'client.invite@gmail.com',
    firstName: 'Sophie',
    lastName: 'Ramanantsoa',
    address: 'Lot IVG 123 Isoraka',
    city: 'Antananarivo',
    postalCode: '101',
    shippingMethod: 'standard',
    cardNumber: '4532 •••• •••• 8892',
    cardExpiry: '08/28',
    cardCvc: '•••'
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const freeShippingThreshold = 350000;
  const standardShippingCost = 20000;
  const expressShippingCost = 45000;
  const shippingCost = subtotal >= freeShippingThreshold ? 0 : (formData.shippingMethod === 'express' ? expressShippingCost : standardShippingCost);
  const total = subtotal + shippingCost;

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header Process Progress */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <span className="text-cyan-500 font-serif">$</span> HOUDINI — Commande Sécurisée
            </h3>
            <p className="text-[11px] text-slate-400">Étape {step} sur 4</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Stepper */}
        {step < 4 && (
          <div className="bg-slate-100 px-6 py-2.5 flex justify-between text-[11px] font-bold text-slate-500 border-b border-slate-200">
            <span className={step >= 1 ? "text-cyan-600" : ""}>1. Mode d'Achat</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? "text-cyan-600" : ""}>2. Adresse</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? "text-cyan-600" : ""}>3. Paiement</span>
          </div>
        )}

        <div className="p-6">
          {/* STEP 1: GUEST VS ACCOUNT */}
          {step === 1 && (
            <div className="space-y-5">
              <h4 className="font-bold text-slate-900 text-sm">Comment souhaitez-vous commander ?</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div 
                  onClick={() => setIsGuest(true)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                    isGuest ? 'border-cyan-500 bg-cyan-50/50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-slate-900">Achat en tant qu'Invité</span>
                    <input type="radio" checked={isGuest} onChange={() => setIsGuest(true)} className="accent-cyan-500" />
                  </div>
                  <p className="text-[11px] text-slate-500">Fast-track sans création de compte obligatoire ni mot de passe.</p>
                </div>

                <div 
                  onClick={() => setIsGuest(false)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                    !isGuest ? 'border-cyan-500 bg-cyan-50/50' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs text-slate-900">Se Connecter</span>
                    <input type="radio" checked={!isGuest} onChange={() => setIsGuest(false)} className="accent-cyan-500" />
                  </div>
                  <p className="text-[11px] text-slate-500">Accédez à vos adresses enregistrées et cumulez vos points fidélité.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Votre Adresse Email</label>
                <input 
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  placeholder="exemple@domaine.com"
                />
              </div>

              <button 
                onClick={handleNext}
                className="w-full bg-slate-900 hover:bg-cyan-600 text-white font-bold text-xs py-3 rounded-xl transition cursor-pointer"
              >
                Continuer vers la livraison &rarr;
              </button>
            </div>
          )}

          {/* STEP 2: ADDRESS & SHIPPING */}
          {step === 2 && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">Informations de livraison</h4>
              
              <div className="grid grid-cols-2 gap-3">
                <input 
                  type="text" 
                  placeholder="Prénom" 
                  value={formData.firstName}
                  onChange={e => setFormData({...formData, firstName: e.target.value})}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                />
                <input 
                  type="text" 
                  placeholder="Nom" 
                  value={formData.lastName}
                  onChange={e => setFormData({...formData, lastName: e.target.value})}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                />
              </div>

              <input 
                type="text" 
                placeholder="Adresse postale" 
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
              />

              <div className="grid grid-cols-2 gap-3">
                <input 
                  type="text" 
                  placeholder="Code Postal" 
                  value={formData.postalCode}
                  onChange={e => setFormData({...formData, postalCode: e.target.value})}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                />
                <input 
                  type="text" 
                  placeholder="Ville" 
                  value={formData.city}
                  onChange={e => setFormData({...formData, city: e.target.value})}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-cyan-500"
                />
              </div>

              <h4 className="font-bold text-slate-900 text-xs pt-2">Mode de livraison</h4>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="shipping" 
                      checked={formData.shippingMethod === 'standard'} 
                      onChange={() => setFormData({...formData, shippingMethod: 'standard'})}
                      className="accent-cyan-500" 
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Standard Colissimo (2-3 jours)</div>
                      <div className="text-[10px] text-slate-500">Livré à domicile avec suivi</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono">{subtotal >= freeShippingThreshold ? 'Gratuit' : `${standardShippingCost.toLocaleString('fr-FR')} Ar`}</span>
                </label>

                <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="shipping" 
                      checked={formData.shippingMethod === 'express'} 
                      onChange={() => setFormData({...formData, shippingMethod: 'express'})}
                      className="accent-cyan-500" 
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Chrono Express 24h</div>
                      <div className="text-[10px] text-slate-500">Livraison garantie rapidement</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold font-mono">{expressShippingCost.toLocaleString('fr-FR')} Ar</span>
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button onClick={handleBack} className="px-4 py-2.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer">Retour</button>
                <button onClick={handleNext} className="flex-1 bg-slate-900 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-cyan-600 transition cursor-pointer">Étape Paiement &rarr;</button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-xl flex justify-between text-xs border border-slate-200">
                <span className="text-slate-600">Total à régler :</span>
                <span className="font-extrabold text-slate-900 font-mono text-sm">{total.toLocaleString('fr-FR')} Ar</span>
              </div>

              <h4 className="font-bold text-slate-900 text-xs">Paiement Sécurisé par Carte / Mobile</h4>
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Numéro de Carte" 
                  value={formData.cardNumber}
                  readOnly
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-mono text-slate-700"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="MM/YY" value={formData.cardExpiry} readOnly className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-mono text-slate-700" />
                  <input type="text" placeholder="CVC" value={formData.cardCvc} readOnly className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-mono text-slate-700" />
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>Payer {total.toLocaleString('fr-FR')} Ar et Valider Ma Commande</span>
              </button>
            </div>
          )}

          {/* STEP 4: ORDER SUCCESS CONFIRMATION */}
          {step === 4 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">Merci pour votre commande !</h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Commande <strong className="text-slate-900">#HDN-8942</strong> confirmée. Un e-mail de récapitulatif a été envoyé à <strong>{formData.email}</strong>.
              </p>

              <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs space-y-1.5 border border-slate-200 max-w-md mx-auto">
                <div className="flex justify-between text-slate-500">
                  <span>Destinataire :</span>
                  <span className="font-bold text-slate-800">{formData.firstName} {formData.lastName}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Adresse :</span>
                  <span className="font-bold text-slate-800">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Statut :</span>
                  <span className="font-bold text-emerald-600">En cours de préparation</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  onCompleteOrder();
                  onClose();
                }}
                className="bg-slate-900 text-white text-xs font-bold px-8 py-3 rounded-xl hover:bg-cyan-600 transition cursor-pointer"
              >
                Retour à la boutique
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
