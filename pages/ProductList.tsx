import React from 'react';
import { PRODUCTS } from '../lib/data';
import { ProductCategoryType } from '../types';
import ProductCard from '../components/ProductCard';

interface ProductListProps {
  filterType?: ProductCategoryType;
  title?: string;
  subtitle?: string;
}

const ProductList: React.FC<ProductListProps> = ({ 
  filterType, 
  title = "Notre Collection", 
  subtitle = "Découvrez l'ensemble de nos sirops d'exception." 
}) => {
  
  const filteredProducts = filterType 
    ? PRODUCTS.filter(product => product.type === filterType)
    : PRODUCTS;

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
       <div className="max-w-7xl mx-auto px-6">
         <div className="mb-16 text-center">
           <h1 className="font-serif text-5xl text-elixir-dark mb-4 capitalize">{title}</h1>
           <p className="text-gray-500">{subtitle}</p>
         </div>
         
         {filteredProducts.length > 0 ? (
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
             {filteredProducts.map(product => (
               <ProductCard key={product.slug} product={product} />
             ))}
           </div>
         ) : (
           <div className="text-center py-20">
             <p className="text-xl text-gray-400 font-serif italic">Aucun produit disponible dans cette collection pour le moment.</p>
           </div>
         )}
       </div>
    </div>
  );
};

export default ProductList;