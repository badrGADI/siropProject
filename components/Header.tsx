import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Nos Sirops', path: '/produits' },
    { name: 'Marques', path: '/marques' },
    { name: 'Recettes', path: '/recettes' },
    { name: 'À Propos', path: '/a-propos' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-elixir-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex flex-col items-center group">
          <span className={`font-serif text-2xl font-bold tracking-wider text-elixir-gold transition-all duration-300 ${isScrolled ? 'scale-90' : 'scale-100'}`}>
            L'ÉLIXIRIER
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-elixir-dark opacity-60 hidden sm:block">
            Sirops d'Exception
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-elixir-dark/80 hover:text-elixir-gold uppercase tracking-widest transition-colors relative after:content-[''] after:absolute after:w-0 after:h-0.5 after:bg-elixir-gold after:left-0 after:-bottom-1 after:transition-all hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button className="text-elixir-dark hover:text-elixir-gold transition-colors hidden sm:block">
            <Search size={20} />
          </button>
          <div className="relative">
            <ShoppingBag size={20} className="text-elixir-dark hover:text-elixir-gold cursor-pointer transition-colors" />
            <span className="absolute -top-2 -right-2 bg-elixir-pink text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              0
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-elixir-cream border-b border-elixir-gold/20 shadow-lg p-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-lg font-serif text-elixir-dark hover:text-elixir-gold"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;