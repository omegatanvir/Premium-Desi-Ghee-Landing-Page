import React, { useState, useEffect } from 'react';
import { Timer, TrendingUp } from 'lucide-react';

const Urgency = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-ghee-golden to-ghee-amber">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp size={32} />
            <h2 className="text-3xl lg:text-5xl font-serif font-bold">
              🔥 Limited Stock Alert!
            </h2>
          </div>
          
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            Only <span className="font-bold text-3xl">27 jars</span> left in stock today!
          </p>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Timer size={24} />
              <h3 className="text-2xl font-semibold">Special Offer Ends In:</h3>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white/30 rounded-xl p-4">
                <div className="text-4xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
                <div className="text-sm opacity-80">Hours</div>
              </div>
              <div className="bg-white/30 rounded-xl p-4">
                <div className="text-4xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                <div className="text-sm opacity-80">Minutes</div>
              </div>
              <div className="bg-white/30 rounded-xl p-4">
                <div className="text-4xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                <div className="text-sm opacity-80">Seconds</div>
              </div>
            </div>

            <div className="bg-ghee-mustard rounded-xl p-6 mb-6">
              <h4 className="text-2xl font-bold mb-2">🎉 First Order Special!</h4>
              <p className="text-lg">Get <span className="font-bold text-2xl">15% OFF</span> + Free Delivery anywhere in Bangladesh</p>
              <p className="text-sm opacity-80 mt-2">Use code: <span className="font-bold">PURE15</span></p>
            </div>

            <button className="bg-white text-ghee-golden px-12 py-4 rounded-full text-xl font-bold hover:bg-ghee-cream transition-all duration-300 hover:shadow-xl hover:scale-105">
              🛒 Secure My Jar Now - 15% OFF
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-lg">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span>83 people viewing this page</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
              <span>15 orders in the last hour</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Urgency;