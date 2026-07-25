import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, BrandMeta } from './types';
import { PRODUCTS_DATA } from './data/products';
import { TopBanner } from './components/TopBanner';
import { MainHeader } from './components/MainHeader';
import { HeroBanner } from './components/HeroBanner';
import { PopularProductsGrid } from './components/PopularProductsGrid';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all'); // 'all', 'new', 'trending', 'promo'
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  
  // Filter States
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(1200000);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [brandSearch, setBrandSearch] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('popular');

  // UI State
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<number[]>([1, 4]); // default items
  const [cart, setCart] = useState<CartItem[]>([
    { ...PRODUCTS_DATA[0], selectedSize: 'M', selectedColor: 'Sable', quantity: 1 }
  ]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Calculate Available Brands with item count
  const brandsMeta = useMemo<BrandMeta[]>(() => {
    const map: Record<string, number> = {};
    PRODUCTS_DATA.forEach(p => {
      map[p.brand] = (map[p.brand] || 0) + 1;
    });
    return Object.keys(map).map(b => ({ name: b, count: map[b] }));
  }, []);

  // Filter logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(p => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchCat) return false;
      }

      // Category
      if (selectedCategory !== 'Tous' && p.category !== selectedCategory) return false;

      // Home Quick Tabs
      if (selectedTab === 'new' && !p.isNew) return false;
      if (selectedTab === 'trending' && !p.isTrending) return false;
      if (selectedTab === 'promo' && !p.isPromo) return false;

      // Sidebar Brands
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;

      // Price range
      if (p.price > priceRange) return false;

      // Sizes
      if (selectedSizes.length > 0) {
        const hasSize = p.sizes.some(s => selectedSizes.includes(s));
        if (!hasSize) return false;
      }

      // Colors
      if (selectedColors.length > 0) {
        const hasColor = p.colors.some(c => selectedColors.includes(c.name));
        if (!hasColor) return false;
      }

      // Stock
      if (inStockOnly && p.stock <= 0) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return b.rating - a.rating; // default popular
    });
  }, [searchQuery, selectedCategory, selectedTab, selectedBrands, priceRange, selectedSizes, selectedColors, inStockOnly, sortBy]);

  // Cart Actions
  const addToCart = (product: Product, size = 'M', color: string | null = null, qty = 1) => {
    const finalColor = color || (product.colors[0] ? product.colors[0].name : '');
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size && item.selectedColor === finalColor);
      if (existing) {
        return prev.map(item => item === existing ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { ...product, selectedSize: size, selectedColor: finalColor, quantity: qty }];
    });
    showToast(`"${product.name}" ajouté au panier !`);
  };

  const updateQuantity = (id: number, size: string, color: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(id, size, color);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === id && item.selectedSize === size && item.selectedColor === color
        ? { ...item, quantity: newQty }
        : item
    ));
  };

  const removeFromCart = (id: number, size: string, color: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size && item.selectedColor === color)));
  };

  // Wishlist Toggle
  const toggleWishlist = (id: number) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      showToast("Retiré des favoris");
    } else {
      setWishlist([...wishlist, id]);
      showToast("Ajouté à vos favoris !");
    }
  };

  const resetFilters = () => {
    setSelectedBrands([]);
    setPriceRange(1200000);
    setSelectedSizes([]);
    setSelectedColors([]);
    setInStockOnly(false);
    setBrandSearch('');
    setSearchQuery('');
    setSelectedCategory('Tous');
    setSelectedTab('all');
  };

  return (
    <div className="min-h-full flex flex-col bg-slate-50">
      <TopBanner />
      
      <MainHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cart.reduce((a, c) => a + c.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => showToast(`Vous avez ${wishlist.length} article(s) dans votre wishlist`)}
      />

      <Toast message={toastMessage} />

      <main className="flex-1 max-w-7xl w-full mx-auto pb-16">
        
        {/* Hero Section */}
        <HeroBanner />

        {/* Popular Products Grid Section */}
        <PopularProductsGrid 
          products={PRODUCTS_DATA}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={(p, size, color) => addToCart(p, size, color)}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
        />

        {/* Navigation / Category Bar */}
        <motion.div 
          id="catalog" 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="px-4 sm:px-6 lg:px-8 my-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            
            {/* Home Category Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto hide-scrollbar py-1">
              {['Tous', 'Chemises', 'Pulls', 'T-Shirts', 'Manteaux', 'Pantalons'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Quick Collection Tabs */}
            <div className="flex items-center bg-slate-200/70 p-1 rounded-xl text-xs font-semibold">
              <button 
                onClick={() => setSelectedTab('all')}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${selectedTab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
              >
                Tout Voir
              </button>
              <button 
                onClick={() => setSelectedTab('new')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 cursor-pointer ${selectedTab === 'new' ? 'bg-cyan-500 text-white shadow-sm' : 'text-slate-600'}`}
              >
                <span>🔥 Nouveautés</span>
              </button>
              <button 
                onClick={() => setSelectedTab('trending')}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${selectedTab === 'trending' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}
              >
                ⭐ Tendances
              </button>
            </div>
          </div>
        </motion.div>

        {/* Product Grid Layout with Filter Sidebar */}
        <div className="px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar Filter (Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="hidden lg:block lg:col-span-1"
          >
            <FilterSidebar 
              brands={brandsMeta}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedSizes={selectedSizes}
              setSelectedSizes={setSelectedSizes}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              resetFilters={resetFilters}
              brandSearch={brandSearch}
              setBrandSearch={setBrandSearch}
            />
          </motion.div>

          {/* Main Products Listing Area */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* Catalog Toolbar */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-3">
                {/* Mobile Filter Button (Visible on screens < lg) */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm transition active:scale-95"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filtres</span>
                  {(selectedBrands.length + selectedSizes.length + selectedColors.length + (inStockOnly ? 1 : 0)) > 0 && (
                    <span className="w-5 h-5 bg-emerald-500 text-white font-mono text-[10px] font-extrabold rounded-full flex items-center justify-center">
                      {selectedBrands.length + selectedSizes.length + selectedColors.length + (inStockOnly ? 1 : 0)}
                    </span>
                  )}
                </button>

                <div className="text-xs font-bold text-slate-700">
                  <span className="text-slate-900 text-sm font-extrabold">{filteredProducts.length}</span> résultats trouvés
                </div>
              </div>

              {/* Sort dropdown */}
              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-500 font-medium hidden sm:inline">Trier par:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-slate-800 font-bold rounded-xl px-2.5 sm:px-3 py-1.5 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="popular">Popularité & Avis</option>
                  <option value="price-asc">Prix : croissant</option>
                  <option value="price-desc">Prix : décroissant</option>
                  <option value="newest">Nouveautés d'abord</option>
                </select>
              </div>
            </motion.div>

            {/* Active Filter Pills */}
            {(selectedBrands.length > 0 || selectedSizes.length > 0 || selectedColors.length > 0 || inStockOnly) && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] text-slate-400 font-bold">Filtres actifs :</span>
                {selectedBrands.map(b => (
                  <span key={b} className="text-[11px] bg-slate-200 text-slate-800 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                    {b}
                    <button onClick={() => setSelectedBrands(selectedBrands.filter(x => x !== b))}>&times;</button>
                  </span>
                ))}
                {inStockOnly && (
                  <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                    En stock uniquement
                  </span>
                )}
                <button onClick={resetFilters} className="text-[11px] text-cyan-600 font-bold underline ml-2 cursor-pointer">
                  Effacer tout
                </button>
              </div>
            )}

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-slate-800 text-base mb-1">Aucun vêtement ne correspond à vos critères</h3>
                <p className="text-xs text-slate-500 mb-6">Essayez de réinitialiser vos filtres de recherche.</p>
                <button 
                  onClick={resetFilters}
                  className="bg-slate-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-cyan-600 transition cursor-pointer"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                  >
                    <ProductCard 
                      product={product}
                      onQuickView={(p) => setQuickViewProduct(p)}
                      onAddToCart={(p) => addToCart(p)}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductDetailModal 
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWishlist={toggleWishlist}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onStartCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onCompleteOrder={() => {
          setCart([]);
          showToast("Commande validée avec succès !");
        }}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />

      {/* Mobile Filter Slide-Over Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-xs sm:max-w-sm bg-white h-full shadow-2xl z-10 flex flex-col overflow-y-auto p-5"
            >
              <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                <h3 className="font-extrabold text-slate-900 text-lg">Filtres du catalogue</h3>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition cursor-pointer"
                  aria-label="Fermer les filtres"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-2">
                <FilterSidebar 
                  brands={brandsMeta}
                  selectedBrands={selectedBrands}
                  setSelectedBrands={setSelectedBrands}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  selectedSizes={selectedSizes}
                  setSelectedSizes={setSelectedSizes}
                  selectedColors={selectedColors}
                  setSelectedColors={setSelectedColors}
                  inStockOnly={inStockOnly}
                  setInStockOnly={setInStockOnly}
                  resetFilters={resetFilters}
                  brandSearch={brandSearch}
                  setBrandSearch={setBrandSearch}
                />
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3 bg-slate-900 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
                >
                  Voir les {filteredProducts.length} vêtements
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
