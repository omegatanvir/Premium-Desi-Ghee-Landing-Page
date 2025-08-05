import React from 'react';
import { Award, Shield, Clock } from 'lucide-react';

const Product = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-amber-50 to-ghee-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <img 
              src="https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Pure Desi Ghee Main Product"
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="grid grid-cols-3 gap-4">
              <img 
                src="https://images.pexels.com/photos/4198063/pexels-photo-4198063.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Ghee texture closeup"
                className="w-full rounded-xl shadow-lg"
              />
              <img 
                src="https://images.pexels.com/photos/4551901/pexels-photo-4551901.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Ghee spoon serving"
                className="w-full rounded-xl shadow-lg"
              />
              <img 
                src="https://images.pexels.com/photos/4198021/pexels-photo-4198021.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Ghee packaging"
                className="w-full rounded-xl shadow-lg"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
              Premium <span className="text-ghee-golden">Desi Ghee</span>
            </h2>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h3 className="text-2xl font-serif font-semibold text-ghee-dark mb-6">Product Details</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="font-medium text-ghee-dark">Net Weight:</span>
                  <span className="text-ghee-dark/70">250ml / 500ml available</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="font-medium text-ghee-dark">Shelf Life:</span>
                  <span className="text-ghee-dark/70">6 months from manufacture</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <span className="font-medium text-ghee-dark">Storage:</span>
                  <span className="text-ghee-dark/70">Room temperature, dry place</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-ghee-dark">Price:</span>
                  <span className="text-2xl font-bold text-ghee-golden">৳450 / 250ml</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <Award className="text-ghee-golden mx-auto mb-2" size={32} />
                <span className="text-sm font-medium text-ghee-dark">100% Halal</span>
              </div>
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <Shield className="text-ghee-golden mx-auto mb-2" size={32} />
                <span className="text-sm font-medium text-ghee-dark">FSSAI Approved</span>
              </div>
              <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                <Clock className="text-ghee-golden mx-auto mb-2" size={32} />
                <span className="text-sm font-medium text-ghee-dark">Fresh Daily</span>
              </div>
            </div>

            <button className="w-full bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-xl font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105 mb-4">
              From Farm to Spoon – Get Yours Today
            </button>

            <p className="text-center text-sm text-ghee-dark/60">
              ✓ Free delivery in Dhaka | ✓ Cash on Delivery available | ✓ 7-day return if sealed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;