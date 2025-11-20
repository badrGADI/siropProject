import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link to={`/produits/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] bg-white overflow-hidden mb-4">
        <div className="absolute inset-0 bg-elixir-cream/20 group-hover:bg-elixir-cream/10 transition-colors" />
        
        {/* Badge */}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-elixir-gold text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest z-10">
            Nouveau
          </span>
        )}

        {/* Image */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
        />

        {/* Quick Add (Hover) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full bg-white text-elixir-dark font-bold text-xs uppercase py-3 hover:bg-elixir-gold hover:text-white transition-colors shadow-lg">
            Voir les options
          </button>
        </div>
      </div>

      <div className="text-center">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="font-serif text-lg text-elixir-dark group-hover:text-elixir-gold transition-colors">
          {product.name}
        </h3>
        <p className="text-elixir-gold font-medium mt-1">
          À partir de {product.basePrice.toFixed(2)} €
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;