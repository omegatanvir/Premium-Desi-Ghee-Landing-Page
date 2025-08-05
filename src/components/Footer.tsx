import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, CreditCard } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ghee-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">
              Pure<span className="text-ghee-golden">Ghee</span>
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Bringing you the purest, most authentic desi ghee straight from Bangladeshi farms to your kitchen.
            </p>
            <div className="flex space-x-4">
              <div className="bg-ghee-golden text-ghee-dark p-2 rounded-full">
                <Phone size={20} />
              </div>
              <div className="bg-ghee-golden text-ghee-dark p-2 rounded-full">
                <Mail size={20} />
              </div>
              <div className="bg-ghee-golden text-ghee-dark p-2 rounded-full">
                <MessageCircle size={20} />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#benefits" className="hover:text-ghee-golden transition-colors">Health Benefits</a></li>
              <li><a href="#process" className="hover:text-ghee-golden transition-colors">How It's Made</a></li>
              <li><a href="#testimonials" className="hover:text-ghee-golden transition-colors">Customer Reviews</a></li>
              <li><a href="#faq" className="hover:text-ghee-golden transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="mt-1 text-ghee-golden" />
                <div>
                  <p>+880 1234-567890</p>
                  <p className="text-sm">9 AM - 9 PM, 7 days</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="mt-1 text-ghee-golden" />
                <p>order@pureghee.bd</p>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 text-ghee-golden" />
                <p>Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-6">Payment & Delivery</h4>
            <div className="space-y-4">
              <div>
                <p className="text-gray-300 mb-3">We Accept:</p>
                <div className="flex items-center space-x-3">
                  <div className="bg-white/10 px-3 py-2 rounded text-sm">bKash</div>
                  <div className="bg-white/10 px-3 py-2 rounded text-sm">Nagad</div>
                  <div className="bg-white/10 px-3 py-2 rounded text-sm">COD</div>
                </div>
              </div>
              <div>
                <p className="text-gray-300 mb-2">✓ Free delivery in Dhaka</p>
                <p className="text-gray-300 mb-2">✓ Nationwide shipping</p>
                <p className="text-gray-300">✓ 7-day return policy</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 PureGhee Bangladesh. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="text-sm text-gray-400">7-Day Return If Sealed</span>
              <div className="flex items-center space-x-2">
                <CreditCard size={16} className="text-ghee-golden" />
                <span className="text-sm text-gray-400">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-ghee-amber shadow-2xl z-50 md:hidden">
        <div className="px-4 py-3">
          <button className="w-full bg-white text-ghee-amber py-3 rounded-full font-bold text-lg hover:bg-ghee-cream transition-colors">
            🛒 Order Now - Limited Stock!
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;