export enum ProductOptionType {
  COMPLETE = 'complete',
  ARTISAN = 'artisan',
  EMPTY = 'empty'
}

export type ProductCategoryType = 'sirop-complet' | 'sirop-artisanal' | 'bouteille' | 'paques';

export interface ProductOption {
  id: ProductOptionType;
  title: string;
  description: string;
  image: string;
  priceMultiplier: number;
}

export interface Product {
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  basePrice: number;
  brandId: string;
  category: 'fruite' | 'epice' | 'gourmand' | 'floral';
  type: ProductCategoryType; // New field for service category
  isNew: boolean;
  image: string;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo: string;
  coverImage: string;
}

export interface Recipe {
  slug: string;
  title: string;
  image: string;
  category: 'cocktail' | 'mocktail' | 'hot' | 'dessert';
  difficulty: 'Facile' | 'Moyen' | 'Expert';
}