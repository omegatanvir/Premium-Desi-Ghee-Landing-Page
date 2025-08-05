import React from 'react';
import { X, Check } from 'lucide-react';

const Comparison = () => {
  const comparisons = [
    {
      feature: "Color & Texture",
      store: "Pale yellow, watery consistency",
      our: "Rich golden color, perfect viscosity"
    },
    {
      feature: "Aroma",
      store: "Weak or artificial smell",
      our: "Authentic, rich, traditional aroma"
    },
    {
      feature: "Ingredients",
      store: "Preservatives, artificial colors",
      our: "100% pure cow ghee, nothing else"
    },
    {
      feature: "Source",
      store: "Unknown milk sources",
      our: "Local grass-fed cow milk"
    },
    {
      feature: "Process",
      store: "Machine processed, shortcuts",
      our: "Hand-churned, traditional method"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
            Store-Bought vs <span className="text-ghee-golden">Our Ghee</span>
          </h2>
          <p className="text-xl text-ghee-dark/70 max-w-3xl mx-auto">
            See the difference that quality and tradition makes
          </p>
        </div>

        <div className="bg-ghee-cream rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="text-center">
              <img 
                src="https://images.pexels.com/photos/4198021/pexels-photo-4198021.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Store bought ghee"
                className="w-full max-w-xs mx-auto rounded-xl shadow-lg mb-4 opacity-75"
              />
              <h3 className="text-2xl font-serif font-semibold text-gray-600 mb-2">Store-Bought Ghee</h3>
            </div>

            <div className="space-y-4">
              {comparisons.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-semibold text-ghee-dark mb-3 text-center">{item.feature}</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start space-x-2">
                      <X className="text-red-500 mt-1 flex-shrink-0" size={16} />
                      <span className="text-sm text-gray-600">{item.store}</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Check className="text-green-500 mt-1 flex-shrink-0" size={16} />
                      <span className="text-sm text-ghee-dark font-medium">{item.our}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <img 
                src="https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Our pure ghee"
                className="w-full max-w-xs mx-auto rounded-xl shadow-lg mb-4"
              />
              <h3 className="text-2xl font-serif font-semibold text-ghee-golden mb-2">Our Pure Ghee</h3>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105">
            Choose Quality - Order Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Comparison;