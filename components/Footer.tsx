import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-elixir-dark text-elixir-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-2xl text-elixir-gold mb-2">L'ÉLIXIRIER</h3>
              <p className="text-sm text-white/60">L'art du sirop à la française.</p>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Nous créons des élixirs d'exception pour sublimer vos moments de dégustation. Inspiration barista et mixologie.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-elixir-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/60 hover:text-elixir-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/60 hover:text-elixir-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Boutique</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/produits" className="hover:text-elixir-gold transition-colors">Tous les sirops</Link></li>
              <li><Link to="/produits?cat=coffrets" className="hover:text-elixir-gold transition-colors">Coffrets Cadeaux</Link></li>
              <li><Link to="/produits?cat=accessoires" className="hover:text-elixir-gold transition-colors">Accessoires</Link></li>
              <li><Link to="/marques" className="hover:text-elixir-gold transition-colors">Nos Marques Partenaires</Link></li>
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Aide & Info</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/faq" className="hover:text-elixir-gold transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-elixir-gold transition-colors">Contact</Link></li>
              <li><Link to="/legal/cgv" className="hover:text-elixir-gold transition-colors">CGV</Link></li>
              <li><Link to="/legal/mentions-legales" className="hover:text-elixir-gold transition-colors">Mentions Légales</Link></li>
              <li><Link to="/legal/confidentialite" className="hover:text-elixir-gold transition-colors">Confidentialité</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Newsletter</h4>
            <p className="text-sm text-white/70 mb-4">Recevez nos recettes exclusives et -10% sur votre première commande.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Votre email..." 
                className="bg-white/10 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-elixir-gold transition-colors placeholder-white/30"
              />
              <button className="bg-elixir-gold text-white uppercase tracking-widest text-xs font-bold py-3 px-6 hover:bg-white hover:text-elixir-gold transition-colors">
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
          <p>&copy; 2024 L'Élixirier. Tous droits réservés.</p>
          <p className="mt-2 md:mt-0">Pour votre santé, mangez au moins cinq fruits et légumes par jour.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;