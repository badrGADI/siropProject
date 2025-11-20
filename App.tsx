import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import ProductList from './pages/ProductList';
import BrandList from './pages/BrandList';
import Recipes from './pages/Recipes';
import Legal from './pages/Legal';

// ScrollToTop Component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans text-elixir-dark">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Main Product List */}
            <Route path="/produits" element={<ProductList />} />
            
            {/* New Categorized Routes */}
            <Route 
              path="/sirop-complet" 
              element={
                <ProductList 
                  filterType="sirop-complet" 
                  title="Sirops Complets" 
                  subtitle="La bouteille complète et son sirop prêt à l'emploi."
                />
              } 
            />
            <Route 
              path="/sirop-artisanal" 
              element={
                <ProductList 
                  filterType="sirop-artisanal" 
                  title="Éditions Artisanales" 
                  subtitle="Sirops d'exception livrés en bouteille artisanale réutilisable."
                />
              } 
            />
            <Route 
              path="/bouteilles" 
              element={
                <ProductList 
                  filterType="bouteille" 
                  title="Bouteilles de Collection" 
                  subtitle="Nos flacons design vendus vides pour vos créations ou votre décoration."
                />
              } 
            />
            <Route 
              path="/paques" 
              element={
                <ProductList 
                  filterType="paques" 
                  title="Collection Pâques & Coffrets" 
                  subtitle="Des coffrets gourmands exclusifs pour célébrer les fêtes."
                />
              } 
            />

            <Route path="/produits/:slug" element={<ProductDetail />} />
            <Route path="/marques" element={<BrandList />} />
            <Route path="/marques/:slug" element={<ProductList />} /> {/* Mocking brand detail as list for now */}
            <Route path="/recettes" element={<Recipes />} />
            
            {/* Static Pages Mocks */}
            <Route path="/a-propos" element={<Legal title="À Propos de L'Élixirier" />} />
            <Route path="/faq" element={<Legal title="Foire Aux Questions" />} />
            <Route path="/contact" element={<Legal title="Contactez-nous" />} />
            
            {/* Legal */}
            <Route path="/legal/cgv" element={<Legal title="Conditions Générales de Vente" />} />
            <Route path="/legal/mentions-legales" element={<Legal title="Mentions Légales" />} />
            <Route path="/legal/confidentialite" element={<Legal title="Politique de Confidentialité" />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;