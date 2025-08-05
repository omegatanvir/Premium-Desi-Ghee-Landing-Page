import React from 'react';
import { Leaf, Heart, Users, Zap } from 'lucide-react';

const WhySpecial = () => {
  const features = [
    {
      icon: <Leaf className="text-ghee-golden" size={32} />,
      title: "Grass-Fed Cow Milk",
      description: "Sourced from healthy, grass-fed cows in rural Bangladesh for the purest taste"
    },
    {
      icon: <Heart className="text-ghee-golden" size={32} />,
      title: "No Additives",
      description: "Zero preservatives, chemicals, or artificial colors - just pure, natural ghee"
    },
    {
      icon: <Users className="text-ghee-golden" size={32} />,
      title: "Traditional Method",
      description: "Hand-churned using age-old techniques passed down through generations"
    },
    {
      icon: <Zap className="text-ghee-golden" size={32} />,
      title: "Rich Golden Texture",
      description: "Perfect consistency with an irresistible aroma that fills your kitchen"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
            Why Our Ghee is <span className="text-ghee-golden">Special</span>
          </h2>
          <p className="text-xl text-ghee-dark/70 max-w-3xl mx-auto">
            Every jar tells a story of purity, tradition, and uncompromising quality
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-ghee-cream p-8 rounded-2xl text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-semibold text-ghee-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-ghee-dark/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySpecial;