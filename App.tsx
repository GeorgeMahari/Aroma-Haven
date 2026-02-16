
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
const [products, setProducts] = useState<Product[]>([]);
const [loading, setLoading] = useState(true);
import { Product, CartItem, SortOption } from './types';

const axios = require('axios');
axios.get('https://fakestoreapi.com/products')
  .then(response => console.log(response.data));

const App: React.FC = () => {
  // Products State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toate');
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.AlphaAZ);
  
  // Selection State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Cart State (Simulated)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'Toate') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortOption === SortOption.PriceAsc) return a.price - b.price;
      if (sortOption === SortOption.PriceDesc) return b.price - a.price;
      if (sortOption === SortOption.AlphaAZ) return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [searchQuery, selectedCategory, sortOption]);

  // Cart Functions
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    // Add a simple feedback
    alert(`"${product.name}" a fost adăugat în coș!`);
  };

  const cartTotalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen">
      <Header cartCount={cartTotalItems} />
      
      <main className="flex-grow">
        <HeroBanner />
        
        <section id="products" className="py-24 container mx-auto px-4 md:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">Colecția Noastră</h2>
            <div className="w-24 h-1 bg-amber-800 mx-auto rounded-full"></div>
          </div>

          <FilterBar 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />

          <ProductGrid 
            products={filteredProducts} 
            onViewDetails={setSelectedProduct} 
          />
        </section>

        {/* About Section (Brief) */}
        <section id="about" className="py-24 bg-stone-100">
          <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1447933630913-bb7991290e65?auto=format&fit=crop&q=80&w=1200" 
                alt="Despre noi" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-4xl font-serif font-bold text-stone-800">Pasiune în fiecare ceașcă</h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                Povestea noastră a început din dorința de a aduce pe piața locală cele mai fine sortimente de cafea și ceai, direct de la producători care respectă pământul și munca oamenilor.
              </p>
              <p className="text-lg text-stone-600 leading-relaxed">
                Fiecare boabă este prăjită cu precizie, iar fiecare frunză de ceai este selectată pentru profilul său aromatic unic. La Aroma Haven, nu vindem doar băuturi, ci momente de liniște și inspirație.
              </p>
              <button className="border-2 border-amber-800 text-amber-800 font-bold py-3 px-8 rounded-full hover:bg-amber-800 hover:text-white transition-all">
                Citește întreaga poveste
              </button>
            </div>
          </div>
        </section>
        
      </main>


      <Footer />

      {/* Modal */}
      <ProductModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default App;
