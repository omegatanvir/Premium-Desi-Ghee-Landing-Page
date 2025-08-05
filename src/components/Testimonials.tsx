import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Fatima Begum",
      location: "Dhaka",
      rating: 5,
      comment: "The aroma is absolutely divine! It reminds me of my grandmother's homemade ghee. My family's health has improved significantly since we started using this.",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Dr. Karim Ahmed",
      location: "Chittagong", 
      rating: 5,
      comment: "As a nutritionist, I recommend this ghee to all my patients. The purity and quality is unmatched. Perfect for the keto diet and Ayurvedic cooking.",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Rashida Khan",
      location: "Sylhet",
      rating: 5,
      comment: "I've tried many brands but nothing compares to this authentic taste. My children love it and I feel confident about giving them something so pure and natural.",
      image: "https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-ghee-cream to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
            What Our <span className="text-ghee-golden">Customers</span> Say
          </h2>
          <p className="text-xl text-ghee-dark/70 max-w-3xl mx-auto">
            Join thousands of satisfied families who trust our pure desi ghee
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <Quote className="absolute top-4 right-4 text-ghee-golden/20" size={32} />
              
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-ghee-dark text-lg">{testimonial.name}</h4>
                  <p className="text-ghee-dark/60">{testimonial.location}</p>
                  <div className="flex text-ghee-golden mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-ghee-dark/80 leading-relaxed italic">
                "{testimonial.comment}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105">
            Join Our Happy Customers
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;