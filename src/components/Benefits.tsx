import React from 'react';
import { Activity, Brain, Shield, Zap } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <Activity className="text-ghee-golden" size={24} />,
      text: "Improves digestion & boosts metabolism naturally"
    },
    {
      icon: <Zap className="text-ghee-golden" size={24} />,
      text: "Rich in Omega-3 & healthy saturated fats"
    },
    {
      icon: <Shield className="text-ghee-golden" size={24} />,
      text: "Strengthens immune system & fights inflammation"
    },
    {
      icon: <Brain className="text-ghee-golden" size={24} />,
      text: "Enhances brain function & memory power"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-r from-amber-50 to-ghee-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
              Boost Your <span className="text-ghee-golden">Health</span> with Every Spoon
            </h2>
            <p className="text-xl text-ghee-dark/70 mb-8 leading-relaxed">
              Ancient wisdom meets modern nutrition science. Our pure desi ghee is packed with essential nutrients your body craves.
            </p>
            
            <div className="space-y-6 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-white p-2 rounded-full shadow-sm">
                    {benefit.icon}
                  </div>
                  <p className="text-lg text-ghee-dark font-medium">
                    {benefit.text}
                  </p>
                </div>
              ))}
            </div>

            <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105">
              Your Body Deserves Real Ghee
            </button>
          </div>

          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/4551901/pexels-photo-4551901.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Healthy cooking with ghee"
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ghee-golden/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;