
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-2xl font-serif font-bold mb-6">Aroma Haven</h3>
            <p className="text-sm leading-relaxed mb-6">
              Suntem dedicați calității și experiențelor autentice. Fiecare produs este ales cu grijă pentru a-ți oferi momentul de relaxare pe care îl meriți.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="hover:text-white transition-colors text-xl"><i className="fa-brands fa-twitter"></i></a>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Link-uri Utile</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Acasă</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Catalog Produse</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Abonamente</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blogul Aroma</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Suport</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Politica de Confidențialitate</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termeni și Condiții</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Întrebări Frecvente</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <i className="fa-solid fa-location-dot mt-1"></i>
                <span>Strada Cafelei Nr. 42, București, România</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fa-solid fa-phone"></i>
                <span>+40 712 345 678</span>
              </li>
              <li className="flex items-center space-x-3">
                <i className="fa-solid fa-envelope"></i>
                <span>contact@aromahaven.ro</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 text-center text-xs">
          <p>© {new Date().getFullYear()} Aroma Haven. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
