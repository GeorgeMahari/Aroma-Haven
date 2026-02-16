
import React from 'react';

interface HeaderProps {
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-stone-100">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-serif font-bold text-stone-800 tracking-tight">Aroma Haven</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-stone-600">
          <a href="#home" className="hover:text-amber-800 transition-colors">Acasă</a>
          <a href="#products" className="hover:text-amber-800 transition-colors">Produse</a>
          <a href="#about" className="hover:text-amber-800 transition-colors">Despre Noi</a>
          <a href="#contact" className="hover:text-amber-800 transition-colors">Contact</a>
        </nav>

        {/* Cart Icon */}
        <div className="relative cursor-pointer p-2 hover:bg-stone-100 rounded-full transition-colors">
          <i className="fa-solid fa-cart-shopping text-xl text-stone-700"></i>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
