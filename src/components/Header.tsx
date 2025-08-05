import React from 'react';
import { Phone, Mail, ShoppingCart } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-ghee-cream shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-serif font-bold text-ghee-dark">Pure<span className="text-ghee-golden">Ghee</span></h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-ghee-dark">
              <Phone size={16} />
              <span className="text-sm">+880 1234-567890</span>
            </div>
            <div className="flex items-center space-x-2 text-ghee-dark">
              <Mail size={16} />
              <span className="text-sm">order@pureghee.bd</span>
            </div>
          </div>

          <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:shadow-lg flex items-center space-x-2">
            <ShoppingCart size={18} />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;