import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhySpecial from './components/WhySpecial';
import Benefits from './components/Benefits';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Comparison from './components/Comparison';
import Product from './components/Product';
import Urgency from './components/Urgency';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ghee-cream">
      <Header />
      <Hero />
      <WhySpecial />
      <Benefits />
      <Process />
      <Testimonials />
      <Comparison />
      <Product />
      <Urgency />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;