import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Wine, Droplet, Package } from 'lucide-react';
import { PRODUCTS } from '../lib/data';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const newProducts = PRODUCTS.filter(p => p.isNew).slice(0, 3);

  const categories = [
    {
      title: "Sirop Complet",
      desc: "Prêt à l'emploi",
      link: "/sirop-complet",
      img: "https://picsum.photos/600/800?random=80",
      icon: <Droplet size={24} />
    },
    {
      title: "Sirop Artisanal",
      desc: "Bouteille Réutilisable",
      link: "/sirop-artisanal",
      img: "https://picsum.photos/600/800?random=81",
      icon: <Wine size={24} />
    },
    {
      title: "Bouteilles Vides",
      desc: "Design Premium",
      link: "/bouteilles",
      img: "https://picsum.photos/600/800?random=82",
      icon: <Package size={24} />
    },
    {
      title: "Pâques & Coffrets",
      desc: "Idées Cadeaux",
      link: "/paques",
      img: "https://picsum.photos/600/800?random=83",
      icon: <Gift size={24} />
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Hero Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto animate-fade-in-up">
          <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-6 opacity-90">L'art de la mixologie</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight">
            Le goût devient <br/><span className="italic text-elixir-gold">une expérience.</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Link 
              to="/produits" 
              className="bg-elixir-gold text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-elixir-gold transition-all duration-300 min-w-[200px]"
            >
              Découvrir nos sirops
            </Link>
            <Link 
              to="/recettes" 
              className="bg-transparent border border-white text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-elixir-dark transition-all duration-300 min-w-[200px]"
            >
              Nos Inspirations
            </Link>
          </div>
          <p className="mt-12 text-[10px] opacity-60 uppercase tracking-wider">
            L'abus d'alcool est dangereux pour la santé. Sachez consommer avec modération.
          </p>
        </div>
      </section>

      {/* NEW SECTION: Service Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-elixir-gold font-bold text-sm uppercase tracking-widest">Nos Offres</span>
            <h2 className="font-serif text-4xl text-elixir-dark mt-2">Choisissez votre format</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Link 
                key={idx} 
                to={cat.link}
                className="group relative h-[400px] overflow-hidden rounded-sm block shadow-lg"
              >
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-elixir-dark/90 via-elixir-dark/20 to-transparent group-hover:from-elixir-gold/90 group-hover:to-elixir-gold/30 transition-colors duration-500" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center text-center text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <div className="mb-3 opacity-80 group-hover:scale-110 transition-transform duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="font-serif text-2xl mb-1">{cat.title}</h3>
                  <p className="text-xs uppercase tracking-widest opacity-80 mb-4">{cat.desc}</p>
                  <span className="text-[10px] font-bold border border-white px-4 py-2 uppercase tracking-widest hover:bg-white hover:text-elixir-dark transition-colors">
                    Découvrir
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-elixir-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: 'Mocktails', img: 'https://picsum.photos/600/800?random=50' },
               { title: 'Boissons Chaudes', img: 'https://picsum.photos/600/800?random=51' },
               { title: 'Cocktails Création', img: 'https://picsum.photos/600/800?random=52' }
             ].map((cat, idx) => (
               <div key={idx} className="relative h-[500px] group overflow-hidden cursor-pointer">
                 <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                 <div className="absolute inset-0 flex items-center justify-center">
                   <h3 className="text-white font-serif text-3xl md:text-4xl border-b-2 border-transparent group-hover:border-elixir-gold pb-2 transition-all">
                     {cat.title}
                   </h3>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-serif text-4xl text-elixir-dark mb-2">Nouveautés</h2>
              <p className="text-gray-500 italic">Les dernières créations de nos maîtres siropiers.</p>
            </div>
            <Link to="/produits" className="hidden md:flex items-center text-sm font-bold uppercase tracking-widest text-elixir-gold hover:text-elixir-dark transition-colors">
              Tout voir <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {newProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link to="/produits" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-elixir-gold">
              Tout voir <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Highlight / Story */}
      <section className="py-24 bg-elixir-dark text-elixir-cream relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="text-elixir-gold text-sm font-bold uppercase tracking-widest mb-4 block">Savoir-faire</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight text-white">
              De la nature <br/> à votre verre.
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              Nous sélectionnons les fruits à parfaite maturité et les épices les plus rares. 
              Nos procédés d'extraction douce préservent l'intégrité des arômes pour une restitution fidèle et puissante.
            </p>
            <Link to="/a-propos" className="inline-block border-b border-elixir-gold text-white pb-1 hover:text-elixir-gold transition-colors">
              Découvrir notre engagement
            </Link>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/800/600?random=60" 
              alt="Artisanat" 
              className="w-full rounded shadow-2xl"
            />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-elixir-gold rounded-full flex items-center justify-center text-center p-4 shadow-xl hidden md:flex">
              <span className="font-serif italic text-white text-lg">100% <br/> Naturel</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;