import React from 'react';
import { ProductOptionType, ProductOption } from '../types';
import { Check } from 'lucide-react';

interface Props {
  basePrice: number;
  selectedOption: ProductOptionType;
  onSelect: (option: ProductOptionType) => void;
  productSlug: string; // used to generate mock images
}

const ProductOptionsSelector: React.FC<Props> = ({ basePrice, selectedOption, onSelect, productSlug }) => {
  
  const options: ProductOption[] = [
    {
      id: ProductOptionType.COMPLETE,
      title: "L'Original",
      description: "Bouteille complète remplie — sirop prêt à l'emploi.",
      image: "https://picsum.photos/150/200?random=100",
      priceMultiplier: 1
    },
    {
      id: ProductOptionType.ARTISAN,
      title: "Coffret Durable",
      description: "Bouteille artisanale premium + recharge écologique.",
      image: "https://picsum.photos/150/200?random=101",
      priceMultiplier: 1.5
    },
    {
      id: ProductOptionType.EMPTY,
      title: "Objet Design",
      description: "Bouteille design de collection (vide).",
      image: "https://picsum.photos/150/200?random=102",
      priceMultiplier: 0.5
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="font-serif text-lg text-elixir-dark mb-4">Choisissez votre expérience :</h3>
      <div className="grid grid-cols-1 gap-4">
        {options.map((option) => {
          const isSelected = selectedOption === option.id;
          const price = (basePrice * option.priceMultiplier).toFixed(2);

          return (
            <div
              key={option.id}
              onClick={() => onSelect(option.id)}
              className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 group hover:shadow-md ${
                isSelected 
                  ? 'border-elixir-gold bg-elixir-cream/30' 
                  : 'border-gray-200 hover:border-elixir-gold/50'
              }`}
            >
              {/* Image Thumbnail */}
              <div className="w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-gray-100 mr-4">
                <img src={option.image} alt={option.title} className="w-full h-full object-cover mix-blend-multiply" />
              </div>

              {/* Content */}
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <h4 className={`font-bold text-sm uppercase tracking-wide ${isSelected ? 'text-elixir-gold' : 'text-elixir-dark'}`}>
                    {option.title}
                  </h4>
                  <span className="font-serif font-bold text-lg text-elixir-dark">
                    {price} €
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 pr-8">{option.description}</p>
              </div>

              {/* Radio Indicator */}
              <div className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                isSelected ? 'bg-elixir-gold border-elixir-gold' : 'border-gray-300 group-hover:border-elixir-gold'
              }`}>
                {isSelected && <Check size={12} className="text-white" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductOptionsSelector;