import { Product } from '../types';

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: "Polo Soft Cotton Essentiel",
    brand: "Uniqlo",
    category: "Chemises",
    price: 180000,
    originalPrice: 250000,
    rating: 4.8,
    reviewsCount: 128,
    stock: 12,
    isNew: true,
    isPromo: true,
    isTrending: true,
    sizes: ["XXS", "XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sable", hex: "#e2d8ce" },
      { name: "Noir", hex: "#18181b" },
      { name: "Blanc", hex: "#ffffff" },
      { name: "Bleu Ciel", hex: "#38bdf8" }
    ],
    images: [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Fabriqué à partir d'un coton peigné ultra-doux respirant. Propose une coupe ajustée moderne idéale pour un look décontracté chic au quotidien.",
    details: ["100% Coton biologique", "Col polo structuré", "Lavage en machine à 30°C", "Coupe droite moderne"]
  },
  {
    id: 2,
    name: "Pull Col Montant Zippé",
    brand: "Uniqlo",
    category: "Pulls",
    price: 290000,
    originalPrice: 290000,
    rating: 4.9,
    reviewsCount: 94,
    stock: 8,
    isNew: true,
    isPromo: false,
    isTrending: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Gris Chine", hex: "#9ca3af" },
      { name: "Noir Intense", hex: "#0f172a" },
      { name: "Vert Olive", hex: "#4d7c0f" }
    ],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Maille fine thermorégulatrice avec fermeture demi-zip métallique élégante. Un indispensable de mi-saison confortable et raffiné.",
    details: ["80% Laine Mérinos, 20% Polyamide", "Fermeture zippée YKK", "Finition bords-côtes"]
  },
  {
    id: 3,
    name: "T-Shirt Manche Longue Classic",
    brand: "Zara",
    category: "T-Shirts",
    price: 150000,
    originalPrice: 200000,
    rating: 4.6,
    reviewsCount: 62,
    stock: 0,
    isNew: false,
    isPromo: true,
    isTrending: false,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Gris Clair", hex: "#cbd5e1" },
      { name: "Blanc", hex: "#ffffff" },
      { name: "Marine", hex: "#1e3a8a" }
    ],
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Basique incontournable du vestiaire masculin/féminin. Tissu lourd haut de gamme gardant sa forme après de nombreux lavages.",
    details: ["100% Coton Jersey Lourd", "Col ras du cou renforcé", "Toucher fluide et doux"]
  },
  {
    id: 4,
    name: "Veste Chemise Oversize En Laine",
    brand: "Nike",
    category: "Manteaux",
    price: 540000,
    originalPrice: 680000,
    rating: 4.9,
    reviewsCount: 210,
    stock: 15,
    isNew: true,
    isPromo: true,
    isTrending: true,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Beige Camel", hex: "#d97706" },
      { name: "Gris Anthracite", hex: "#374151" }
    ],
    images: [
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Surchemise structurée en laine mélangée. Design urbain minimaliste doté de grandes poches plaquées sur la poitrine.",
    details: ["Mélange Laine & Viscose", "Poches poitrine boutonnées", "Doublure satinée intérieure"]
  },
  {
    id: 5,
    name: "Pantalon Chino Fluid Tailored",
    brand: "Adidas",
    category: "Pantalons",
    price: 335000,
    originalPrice: 335000,
    rating: 4.7,
    reviewsCount: 45,
    stock: 5,
    isNew: false,
    isPromo: false,
    isTrending: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Noir", hex: "#0f172a" },
      { name: "Khaki", hex: "#78716c" },
      { name: "Beige", hex: "#fef3c7" }
    ],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Un pantalon chino moderne à la coupe droite légèrement fuselée. Idéal avec des baskets minimalistes ou des mocassins.",
    details: ["98% Coton, 2% Élasthanne", "Fermeture par agrafe et zip", "Poches latérales discrètes"]
  },
  {
    id: 6,
    name: "Sweatshirt à Capuche Minimalist",
    brand: "New Balance",
    category: "Pulls",
    price: 270000,
    originalPrice: 360000,
    rating: 4.8,
    reviewsCount: 88,
    stock: 22,
    isNew: true,
    isPromo: true,
    isTrending: false,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sable", hex: "#d6c7b2" },
      { name: "Gris", hex: "#94a3b8" }
    ],
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Hoodie molletonné doublé en polaire douce. Coupe décontractée streetwear chic sans logos ostentatoires.",
    details: ["Coton molleton dense 400 GSM", "Poche kangourou invisible", "Capuche doublée double épaisseur"]
  },
  {
    id: 7,
    name: "Chemise Popeline Coton Pima",
    brand: "Puma",
    category: "Chemises",
    price: 225000,
    originalPrice: 225000,
    rating: 4.5,
    reviewsCount: 31,
    stock: 18,
    isNew: false,
    isPromo: false,
    isTrending: false,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blanc Pur", hex: "#ffffff" },
      { name: "Bleu Ciel", hex: "#bae6fd" }
    ],
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Chemise formelle et casual en popeline de coton Pima. Tissu infroissable idéal pour les journées de travail ou sorties.",
    details: ["100% Coton Pima extra-long", "Boutons en nacre", "Repassage facile (Easy care)"]
  },
  {
    id: 8,
    name: "Manteau Long Laine Structuré",
    brand: "Apple",
    category: "Manteaux",
    price: 850000,
    originalPrice: 1080000,
    rating: 5.0,
    reviewsCount: 142,
    stock: 3,
    isNew: true,
    isPromo: true,
    isTrending: true,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Noir Profond", hex: "#000000" },
      { name: "Camel Elegance", hex: "#b45309" }
    ],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Manteau long sur-mesure coupe tailleur. Apporte une prestance instantanée avec ses revers crantés et son draps de laine noble.",
    details: ["70% Laine vierge, 30% Cachemire", "Fente d'aisance au dos", "Nettoyage à sec recommandé"]
  }
];
