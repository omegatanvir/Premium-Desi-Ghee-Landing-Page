import React from 'react';

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Fresh Cow Milk",
      description: "Sourced from healthy, grass-fed cows in rural farms across Bangladesh",
      image: "https://images.pexels.com/photos/422218/pexels-photo-422218.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      number: "02", 
      title: "Traditional Slow Boiling",
      description: "Milk is slowly boiled and cultured using traditional methods for hours",
      image: "https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      number: "03",
      title: "Hand-Churning",
      description: "Butter is hand-churned and clarified to remove all impurities naturally",
      image: "https://images.pexels.com/photos/4198021/pexels-photo-4198021.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      number: "04",
      title: "Hygienic Packaging",
      description: "Sealed in glass jars under strict hygiene standards for freshness",
      image: "https://images.pexels.com/photos/4198063/pexels-photo-4198063.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
            How It's <span className="text-ghee-golden">Made</span>
          </h2>
          <p className="text-xl text-ghee-dark/70 max-w-3xl mx-auto">
            From farm to jar - witness the traditional process that creates liquid gold
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="bg-ghee-cream rounded-2xl p-6 h-full hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <img 
                    src={step.image}
                    alt={step.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>
                <div className="absolute top-2 left-2 bg-ghee-golden text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-serif font-semibold text-ghee-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-ghee-dark/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-ghee-golden"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;