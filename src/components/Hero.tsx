import React from 'react';
import { Star, Award, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-ghee-cream to-amber-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex text-ghee-golden">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <span className="text-ghee-dark font-medium">4.9/5 from 500+ customers</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-serif font-bold text-ghee-dark leading-tight mb-6">
              100% Pure <span className="text-ghee-golden">Desi Ghee</span> – Straight from Local Farms
            </h1>
            
            <p className="text-xl text-ghee-dark/80 mb-8 leading-relaxed">
              Hand-churned, preservative-free, and rich in nutrients. Experience the authentic taste and aroma of traditional Bangladeshi ghee that your grandmother would approve of.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105">
                Taste the Purity - Order Now
              </button>
              <button className="border-2 border-ghee-golden text-ghee-golden hover:bg-ghee-golden hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300">
                See Health Benefits
              </button>
            </div>

            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <Award className="text-ghee-golden" size={24} />
                <span className="font-medium text-ghee-dark">FSSAI Approved</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="text-ghee-golden" size={24} />
                <span className="font-medium text-ghee-dark">100% Halal</span>
              </div>
            </div>
          </div>

          <div className="animate-slide-up lg:animate-float">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Pure Desi Ghee in glass jar"
                className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-ghee-mustard text-white px-4 py-2 rounded-full font-bold text-lg rotate-12">
                🔥 Limited Stock!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;