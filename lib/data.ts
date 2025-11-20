import { Brand, Product, Recipe } from '../types';

// Brand Identity: L'Élixirier
export const SITE_NAME = "L'Élixirier";

export const BRANDS: Brand[] = [
  {
    id: 'b1',
    slug: 'maison-elixirier',
    name: "Maison l'Élixirier",
    description: "Notre signature historique. Des sirops cuits au chaudron en Provence.",
    logo: "https://picsum.photos/100/100?random=10",
    coverImage: "https://picsum.photos/800/400?random=10"
  },
  {
    id: 'b2',
    slug: 'botanica-roots',
    name: "Botanica Roots",
    description: "L'essence sauvage des plantes. 100% bio et sans sucres raffinés.",
    logo: "https://picsum.photos/100/100?random=11",
    coverImage: "https://picsum.photos/800/400?random=11"
  },
  {
    id: 'b3',
    slug: 'kyoto-essences',
    name: "Kyoto Essences",
    description: "L'inspiration japonaise pour des thés et cocktails raffinés.",
    logo: "https://picsum.photos/100/100?random=12",
    coverImage: "https://picsum.photos/800/400?random=12"
  },
  {
    id: 'b4',
    slug: 'caribbean-gold',
    name: "Caribbean Gold",
    description: "Des saveurs exotiques intenses, gorgées de soleil.",
    logo: "https://picsum.photos/100/100?random=13",
    coverImage: "https://picsum.photos/800/400?random=13"
  },
  {
    id: 'b5',
    slug: 'alpine-frost',
    name: "Alpine Frost",
    description: "La pureté des herbes de montagne et des fruits rouges d'altitude.",
    logo: "https://picsum.photos/100/100?random=14",
    coverImage: "https://picsum.photos/800/400?random=14"
  }
];

export const PRODUCTS: Product[] = [
  {
    slug: 'sirop-cassis-noir',
    name: "Cassis Noir Intense",
    shortDescription: "La profondeur du cassis sauvage.",
    fullDescription: "Ce sirop capture l'essence pure du cassis noir de Bourgogne. Une texture onctueuse et une acidité parfaitement maîtrisée pour sublimer vos kirs royaux ou vos desserts chocolatés.",
    basePrice: 14.90,
    brandId: 'b1',
    category: 'fruite',
    type: 'sirop-complet',
    isNew: true,
    image: "https://picsum.photos/600/800?random=1"
  },
  {
    slug: 'sirop-vanille-madagascar',
    name: "Vanille Bourbon de Madagascar",
    shortDescription: "Douceur exotique et florale.",
    fullDescription: "Un classique intemporel. Fabriqué à partir d'extraits naturels de vanille de Madagascar, ce sirop offre des notes boisées et épicées qui réchaufferont vos lattes et capuccinos.",
    basePrice: 18.50,
    brandId: 'b1',
    category: 'gourmand',
    type: 'sirop-complet',
    isNew: false,
    image: "https://picsum.photos/600/800?random=2"
  },
  {
    slug: 'sirop-yuzu-imperial',
    name: "Yuzu Impérial",
    shortDescription: "L'agrume japonais par excellence.",
    fullDescription: "Vif, frais et complexe. Le Yuzu apporte une touche d'élégance rare. Idéal pour des mocktails sophistiqués ou pour twister une limonade classique.",
    basePrice: 22.00,
    brandId: 'b3',
    category: 'fruite',
    type: 'sirop-complet',
    isNew: true,
    image: "https://picsum.photos/600/800?random=3"
  },
  {
    slug: 'sirop-fleur-sureau-bio',
    name: "Fleur de Sureau Sauvage (Édition Artisan)",
    shortDescription: "Délicatesse florale avec bouteille réutilisable.",
    fullDescription: "Récoltées à la main, les fleurs de sureau sont infusées lentement. Cette édition spéciale vient avec notre bouteille artisanale à bouchon mécanique.",
    basePrice: 24.90,
    brandId: 'b2',
    category: 'floral',
    type: 'sirop-artisanal',
    isNew: false,
    image: "https://picsum.photos/600/800?random=4"
  },
  {
    slug: 'sirop-pain-epices',
    name: "Pain d'Épices Tradition",
    shortDescription: "Les saveurs de l'hiver.",
    fullDescription: "Cannelle, girofle, muscade et gingembre. Un sirop réconfortant qui transforme un simple thé noir en une boisson festive.",
    basePrice: 15.50,
    brandId: 'b1',
    category: 'epice',
    type: 'sirop-complet',
    isNew: false,
    image: "https://picsum.photos/600/800?random=5"
  },
  {
    slug: 'sirop-noisette-grillee',
    name: "Noisette Grillée",
    shortDescription: "Le goût du praliné authentique.",
    fullDescription: "Des noisettes torréfiées à coeur pour un goût puissant et gourmand. Parfait pour les baristas exigeants.",
    basePrice: 13.90,
    brandId: 'b1',
    category: 'gourmand',
    type: 'sirop-complet',
    isNew: false,
    image: "https://picsum.photos/600/800?random=6"
  },
  {
    slug: 'bouteille-diamant-vide',
    name: "Carafe Diamant (Vide)",
    shortDescription: "Bouteille de collection vide.",
    fullDescription: "Une carafe en verre ciselé d'une élégance rare. Idéale pour servir vos eaux, vos jus ou conserver vos propres créations de sirops.",
    basePrice: 35.00,
    brandId: 'b1',
    category: 'gourmand',
    type: 'bouteille',
    isNew: true,
    image: "https://picsum.photos/600/800?random=7"
  },
  {
    slug: 'bouteille-apothicaire-vide',
    name: "Fiole Apothicaire (Vide)",
    shortDescription: "Style vintage pour votre cuisine.",
    fullDescription: "Verre ambré épais protégeant de la lumière. Le design authentique des anciennes pharmacies pour une touche déco unique.",
    basePrice: 12.00,
    brandId: 'b2',
    category: 'floral',
    type: 'bouteille',
    isNew: false,
    image: "https://picsum.photos/600/800?random=8"
  },
  {
    slug: 'coffret-paques-gourmand',
    name: "Coffret Pâques Gourmand",
    shortDescription: "Assortiment Chocolat & Noisette.",
    fullDescription: "Le cadeau idéal pour les fêtes de Pâques. Contient un sirop Noisette Grillée, un sirop Chocolat Noir, et deux verres de dégustation.",
    basePrice: 45.00,
    brandId: 'b1',
    category: 'gourmand',
    type: 'paques',
    isNew: true,
    image: "https://picsum.photos/600/800?random=9"
  },
  {
    slug: 'coffret-printemps-mixology',
    name: "Coffret Printemps Mixology",
    shortDescription: "Le kit parfait pour les beaux jours.",
    fullDescription: "Un trio rafraîchissant : Concombre, Sureau et Basilic. Inclut un jigger doseur doré.",
    basePrice: 55.00,
    brandId: 'b3',
    category: 'floral',
    type: 'paques',
    isNew: true,
    image: "https://picsum.photos/600/800?random=15"
  }
];

export const RECIPES: Recipe[] = [
  {
    slug: 'royal-cassis-fizz',
    title: "Royal Cassis Fizz",
    category: 'cocktail',
    difficulty: 'Facile',
    image: "https://picsum.photos/400/300?random=20"
  },
  {
    slug: 'latte-noisette-viennois',
    title: "Latte Noisette Viennois",
    category: 'hot',
    difficulty: 'Moyen',
    image: "https://picsum.photos/400/300?random=21"
  },
  {
    slug: 'yuzu-garden-mocktail',
    title: "Yuzu Garden Mocktail",
    category: 'mocktail',
    difficulty: 'Expert',
    image: "https://picsum.photos/400/300?random=22"
  }
];