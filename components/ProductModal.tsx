
import React from 'react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 flex flex-col md:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 bg-white/20 hover:bg-white/40 text-stone-900 md:text-white md:bg-stone-900/20 md:hover:bg-stone-900/40 p-2 rounded-full transition-colors"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info Section */}
        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="mb-8">
            <span className="text-amber-800 font-bold uppercase tracking-widest text-xs mb-2 block">
              {product.category}
            </span>
            <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">{product.name}</h2>
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-serif font-bold text-amber-900">{product.price} lei</span>
              <span className="bg-stone-100 px-3 py-1 rounded-md text-sm text-stone-500 font-medium">
                Cantitate: {product.weight}
              </span>
            </div>
            <p className="text-stone-600 leading-relaxed mb-8">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10 border-t border-stone-100 pt-8">
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mb-1">Origine</p>
              <p className="font-semibold text-stone-800">{product.origin}</p>
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-widest font-bold mb-1">Intensitate</p>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div 
                    key={level} 
                    className={`h-2 w-6 rounded-full ${level <= product.intensity ? 'bg-amber-800' : 'bg-stone-200'}`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="w-full bg-stone-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-amber-900 transition-all shadow-lg hover:shadow-amber-900/20"
          >
            Adaugă în coș
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
