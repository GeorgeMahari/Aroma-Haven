
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-700 shadow-sm">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-stone-800 mb-2 truncate">{product.name}</h3>
        <p className="text-stone-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-2xl font-serif font-bold text-amber-900">{product.price} lei</span>
          <button
            onClick={() => onViewDetails(product)}
            className="bg-stone-900 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-stone-800 transition-colors"
          >
            Vezi detalii
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
