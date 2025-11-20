import React from 'react';
import { Link } from 'react-router-dom';
import { BRANDS } from '../lib/data';

const BrandList: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-elixir-gold font-bold text-sm uppercase tracking-widest">Nos Partenaires</span>
          <h1 className="font-serif text-5xl text-elixir-dark mt-4 mb-6">Les Maisons</h1>
          <p className="text-gray-500 text-lg">
            Nous collaborons avec les maisons de sirop les plus prestigieuses et les artisans les plus innovants pour vous offrir une palette aromatique sans égale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BRANDS.map((brand) => (
            <Link to={`/marques/${brand.slug}`} key={brand.id} className="group block relative overflow-hidden rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={brand.coverImage} 
                  alt={brand.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-elixir-dark/40 group-hover:bg-elixir-dark/20 transition-colors" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <img src={brand.logo} alt={`${brand.name} logo`} className="w-16 h-16 rounded-full bg-white p-1 object-contain mb-4" />
                <h2 className="font-serif text-3xl mb-2">{brand.name}</h2>
                <p className="text-white/80 line-clamp-2 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {brand.description}
                </p>
                <span className="text-xs font-bold uppercase tracking-widest border-b border-elixir-gold inline-block pb-1">
                  Voir la collection
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BrandList;