import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, BRANDS } from '../lib/data';
import { ProductOptionType } from '../types';
import ProductOptionsSelector from '../components/ProductOptionsSelector';
import { ArrowLeft, Star, Truck, ShieldCheck } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find(p => p.slug === slug);
  const [selectedOption, setSelectedOption] = useState<ProductOptionType>(ProductOptionType.COMPLETE);
  const [qty, setQty] = useState(1);

  // Scroll top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return <div className="pt-32 text-center text-2xl">Produit introuvable</div>;
  }

  const brand = BRANDS.find(b => b.id === product.brandId);
  
  // Price Logic
  const getPrice = () => {
    let multiplier = 1;
    if (selectedOption === ProductOptionType.ARTISAN) multiplier = 1.5;
    if (selectedOption === ProductOptionType.EMPTY) multiplier = 0.5;
    return (product.basePrice * multiplier * qty).toFixed(2);
  };

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb */}
        <div className="flex items-center text-xs text-gray-500 uppercase tracking-widest mb-8">
          <Link to="/produits" className="hover:text-elixir-gold flex items-center">
            <ArrowLeft size={14} className="mr-2" /> Retour
          </Link>
          <span className="mx-2">/</span>
          <span>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-elixir-dark font-bold">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Gallery Column */}
          <div className="lg:col-span-7">
             <div className="bg-elixir-cream/30 h-[600px] w-full flex items-center justify-center rounded-lg overflow-hidden sticky top-28">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="h-full w-full object-cover object-center"
               />
             </div>
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Brand & Title */}
            <div>
              {brand && (
                <Link to={`/marques/${brand.slug}`} className="text-elixir-gold font-bold text-xs uppercase tracking-widest mb-2 block">
                  {brand.name}
                </Link>
              )}
              <h1 className="font-serif text-4xl md:text-5xl text-elixir-dark mb-4">{product.name}</h1>
              <div className="flex items-center space-x-2 text-sm mb-4">
                <div className="flex text-elixir-gold">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <span className="text-gray-400">(12 avis)</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            <hr className="border-gray-100" />

            {/* Options Selector (The Core Requirement) */}
            <ProductOptionsSelector 
              basePrice={product.basePrice}
              selectedOption={selectedOption}
              onSelect={setSelectedOption}
              productSlug={product.slug}
            />

            {/* Add to Cart Area */}
            <div className="bg-gray-50 p-6 rounded-lg space-y-6">
               <div className="flex justify-between items-center">
                 <div className="flex items-center border bg-white rounded">
                   <button onClick={() => setQty(Math.max(1, qty-1))} className="px-3 py-2 hover:bg-gray-100">-</button>
                   <span className="px-3 font-bold">{qty}</span>
                   <button onClick={() => setQty(qty+1)} className="px-3 py-2 hover:bg-gray-100">+</button>
                 </div>
                 <div className="text-right">
                   <span className="text-xs text-gray-500 block">Total</span>
                   <span className="font-serif text-2xl text-elixir-dark font-bold">{getPrice()} €</span>
                 </div>
               </div>
               
               <button className="w-full bg-elixir-gold text-white font-bold uppercase tracking-widest py-4 hover:bg-elixir-dark transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                 Ajouter au panier
               </button>
            </div>

            {/* Reassurance */}
            <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
               <div className="flex items-center space-x-2">
                 <Truck size={16} /> <span>Livraison offerte dès 50€</span>
               </div>
               <div className="flex items-center space-x-2">
                 <ShieldCheck size={16} /> <span>Paiement sécurisé</span>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;