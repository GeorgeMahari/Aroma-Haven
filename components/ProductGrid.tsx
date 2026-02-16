
import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onViewDetails }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-stone-300 text-6xl mb-4">
          <i className="fa-solid fa-mug-hot"></i>
        </div>
        <h3 className="text-2xl font-serif text-stone-600">Nu am găsit produse care să corespundă căutării.</h3>
        <p className="text-stone-400 mt-2">Încearcă să schimbi filtrele sau să cauți altceva.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onViewDetails={onViewDetails} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;
