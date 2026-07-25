import React from 'react';
import { Filter, Search, Check } from 'lucide-react';
import { BrandMeta } from '../types';

interface FilterSidebarProps {
  brands: BrandMeta[];
  selectedBrands: string[];
  setSelectedBrands: (brands: string[]) => void;
  priceRange: number;
  setPriceRange: (price: number) => void;
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  inStockOnly: boolean;
  setInStockOnly: (inStock: boolean) => void;
  resetFilters: () => void;
  brandSearch: string;
  setBrandSearch: (search: string) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  brands,
  selectedBrands,
  setSelectedBrands,
  priceRange,
  setPriceRange,
  selectedSizes,
  setSelectedSizes,
  selectedColors,
  setSelectedColors,
  inStockOnly,
  setInStockOnly,
  resetFilters,
  brandSearch,
  setBrandSearch,
}) => {
  const allSizes = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
  const colorOptions = [
    { name: "Noir", hex: "#18181b" },
    { name: "Blanc", hex: "#ffffff" },
    { name: "Sable", hex: "#e2d8ce" },
    { name: "Gris", hex: "#9ca3af" },
    { name: "Bleu", hex: "#0284c7" },
    { name: "Camel", hex: "#b45309" }
  ];

  const filteredBrandsList = brands.filter(b => b.name.toLowerCase().includes(brandSearch.toLowerCase()));

  const toggleBrand = (brandName: string) => {
    if (selectedBrands.includes(brandName)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brandName));
    } else {
      setSelectedBrands([...selectedBrands, brandName]);
    }
  };

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const toggleColor = (colorName: string) => {
    if (selectedColors.includes(colorName)) {
      setSelectedColors(selectedColors.filter(c => c !== colorName));
    } else {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-600" />
          <h3 className="font-bold text-slate-900 text-base">Filtres</h3>
        </div>
        <button 
          onClick={resetFilters}
          className="text-xs text-cyan-600 hover:text-cyan-700 font-semibold hover:underline"
        >
          Réinitialiser
        </button>
      </div>

      {/* Stock status toggle */}
      <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-between border border-slate-200/60">
        <span className="text-xs font-semibold text-slate-700">En stock uniquement</span>
        <button 
          onClick={() => setInStockOnly(!inStockOnly)}
          className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${inStockOnly ? 'bg-cyan-500' : 'bg-slate-300'}`}
        >
          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${inStockOnly ? 'translate-x-5' : 'translate-x-0'}`}></div>
        </button>
      </div>

      {/* Brand Filter */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Marques</h4>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Rechercher marque..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1 text-xs">
          {filteredBrandsList.map(brand => (
            <label 
              key={brand.name} 
              className="flex items-center justify-between p-1.5 rounded hover:bg-slate-50 cursor-pointer text-slate-700"
            >
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox"
                  checked={selectedBrands.includes(brand.name)}
                  onChange={() => toggleBrand(brand.name)}
                  className="rounded text-cyan-500 focus:ring-cyan-500 w-3.5 h-3.5 border-slate-300"
                />
                <span className="font-medium text-slate-800">{brand.name}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded">
                {brand.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Prix</h4>
          <span className="text-xs font-bold text-cyan-600 font-mono">
            Jusqu'à {priceRange.toLocaleString('fr-FR')} Ar
          </span>
        </div>
        
        {/* Mini Price Histogram Visual */}
        <div className="h-8 flex items-end justify-between gap-1 px-1">
          {[15, 30, 45, 80, 100, 60, 40, 25, 10].map((h, idx) => (
            <div 
              key={idx} 
              style={{ height: `${h}%` }} 
              className={`w-full rounded-t ${(100000 + idx * 120000) <= priceRange ? 'bg-cyan-500' : 'bg-slate-200'}`}
            ></div>
          ))}
        </div>

        <input 
          type="range"
          min="100000"
          max="1200000"
          step="25000"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-cyan-500 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-semibold text-slate-500 font-mono">
          <span>100 000 Ar</span>
          <span>1 200 000 Ar</span>
        </div>
      </div>

      {/* Sizes Selection */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Taille</h4>
        <div className="grid grid-cols-4 gap-1.5">
          {allSizes.map(size => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`py-1.5 text-xs font-medium rounded-lg border transition ${
                  isSelected 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm' 
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors Selection */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Couleurs</h4>
        <div className="flex flex-wrap gap-2.5">
          {colorOptions.map(color => {
            const isSelected = selectedColors.includes(color.name);
            return (
              <button
                key={color.name}
                onClick={() => toggleColor(color.name)}
                title={color.name}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition shadow-sm ${
                  isSelected ? 'border-cyan-500 ring-2 ring-cyan-200 scale-110' : 'border-slate-200 hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check 
                    className={`w-3.5 h-3.5 ${['#ffffff', '#fef3c7', '#e2d8ce'].includes(color.hex) ? 'text-slate-900' : 'text-white'}`} 
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
