import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Is your ghee completely preservative-free?",
      answer: "Yes, absolutely! Our ghee contains zero preservatives, artificial colors, or chemicals. It's made using traditional methods with just pure cow milk, following the same process our grandmothers used."
    },
    {
      question: "Can I give this ghee to babies and elderly people?",
      answer: "Our pure desi ghee is safe for all ages when used appropriately. For babies under 6 months, please consult your pediatrician. For elderly people, it's excellent for digestion and provides essential nutrients."
    },
    {
      question: "Is this ghee suitable for Keto and low-carb diets?",
      answer: "Perfect for keto! Our ghee is 100% fat with zero carbs, making it ideal for ketogenic, paleo, and low-carb diets. It's also rich in MCTs which support ketosis."
    },
    {
      question: "How long does delivery take?",
      answer: "Within Dhaka: 1-2 days | Outside Dhaka: 2-4 days. We provide tracking information and update you throughout the delivery process."
    },
    {
      question: "Do you deliver outside Dhaka?",
      answer: "Yes! We deliver all across Bangladesh. Shipping costs vary by location, and we offer free delivery for orders above ৳1000 nationwide."
    },
    {
      question: "What's your return policy?",
      answer: "We offer a 7-day return policy if the product is unopened and sealed. If you're not satisfied with the quality, we'll provide a full refund or replacement."
    },
    {
      question: "How should I store the ghee?",
      answer: "Store at room temperature in a cool, dry place away from direct sunlight. No refrigeration needed! Our ghee stays fresh for 6 months when stored properly."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept bKash, Nagad, Rocket, bank transfers, and Cash on Delivery (COD). Choose whatever is most convenient for you!"
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-ghee-dark mb-6">
            Frequently Asked <span className="text-ghee-golden">Questions</span>
          </h2>
          <p className="text-xl text-ghee-dark/70">
            Everything you need to know about our pure desi ghee
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-ghee-cream rounded-2xl overflow-hidden shadow-sm">
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-ghee-golden/10 transition-colors duration-200"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg font-semibold text-ghee-dark pr-4">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="text-ghee-golden flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-ghee-golden flex-shrink-0" size={24} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <p className="text-ghee-dark/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-ghee-dark/70 mb-6">Still have questions?</p>
          <button className="bg-ghee-amber hover:bg-ghee-honey text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105">
            Contact Us Directly
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;