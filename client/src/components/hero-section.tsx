import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden hero-video-container">
      {/* Georgia Landmark Background */}
      <div className="absolute inset-0 w-full h-full">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat hero-bg-animation"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        />
        <div className="absolute inset-0 hero-video-overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
        <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
          Your Real Estate Investment 
          <span className="text-maroon-300"> Advisory Team</span>
        </h1>
        <p className="text-xl sm:text-2xl lg:text-3xl mb-4 font-light">
          Backed by Buyers, Strategy & Experience
        </p>
        <p className="text-lg sm:text-xl mb-8 opacity-90 max-w-3xl mx-auto">
          List, Sell, Buy, Exchange, or Let Us Manage — We Guide You Every Step of the Way to Maximize Your Returns
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={() => {
              trackEvent('booking_click', 'engagement', 'hero_strategy_session');
              window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank');
            }}
            size="lg"
            className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-maroon-500 hover:border-maroon-600"
          >
            Book a Private Strategy Session
          </Button>
          <Button
            onClick={() => {
              trackEvent('navigation_click', 'engagement', 'hero_view_services');
              scrollToServices();
            }}
            variant="outline" 
            size="lg"
            className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 bg-transparent hover:border-maroon-500"
          >
            View Investment Services
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white opacity-70" />
      </div>
    </section>
  );
}
