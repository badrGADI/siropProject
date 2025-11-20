import React from 'react';
import { RECIPES } from '../lib/data';

const Recipes: React.FC = () => {
  return (
    <div className="bg-elixir-cream min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="font-serif text-5xl text-elixir-dark text-center mb-16">Inspirations & Recettes</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RECIPES.map((recipe) => (
            <div key={recipe.slug} className="bg-white rounded-lg overflow-hidden shadow-md group cursor-pointer hover:shadow-xl transition-all">
              <div className="h-64 overflow-hidden">
                <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-elixir-gold bg-elixir-cream px-2 py-1 rounded">
                    {recipe.category}
                  </span>
                  <span className="text-xs text-gray-400">{recipe.difficulty}</span>
                </div>
                <h3 className="font-serif text-2xl text-elixir-dark mb-4 group-hover:text-elixir-gold transition-colors">{recipe.title}</h3>
                <button className="text-xs font-bold uppercase tracking-widest text-elixir-dark underline decoration-elixir-gold underline-offset-4">
                  Voir la recette
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recipes;