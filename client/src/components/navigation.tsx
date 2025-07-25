import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    
    // If we're not on the homepage, navigate there first then scroll
    if (location !== '/') {
      // Navigate to homepage using Wouter
      setLocation('/');
      
      // Wait for navigation and page render, then scroll to section
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
      return;
    }
    
    // If already on homepage, scroll directly
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = (event: React.MouseEvent) => {
    // If we're on the homepage and hero is out of view, scroll to top instead of navigating
    if (location === '/') {
      const heroElement = document.getElementById('home');
      if (heroElement) {
        const heroRect = heroElement.getBoundingClientRect();
        // If hero section is not visible (scrolled past it), scroll to top
        if (heroRect.bottom < 0) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setIsMenuOpen(false);
          return;
        }
      }
    }
    // Otherwise, allow normal navigation
    setIsMenuOpen(false);
  };



  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-maroon-200/30 transition-all duration-300 ${
        isScrolled ? 'bg-white/60' : 'bg-white/95'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" onClick={handleHomeClick}>
              <img 
                src={new URL("@assets/main_1753239326900.png", import.meta.url).href}
                alt="Platinum Real Estate Logo" 
                className="h-12 lg:h-16 w-auto cursor-pointer"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/"
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
              onClick={handleHomeClick}
            >
              Home
            </Link>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('calculators')}
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
            >
              Calculators
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('insights')}
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
            >
              Market Insights
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
            >
              Contact
            </button>
          </div>

          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <Button 
              onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
              className="hidden sm:block bg-maroon-500 hover:bg-maroon-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Book Strategy Session
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-maroon-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-maroon-200/30 bg-white/95 backdrop-blur-md">
            <div className="px-4 py-4 space-y-4">
              <Link 
                href="/"
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium border-l-2 border-transparent hover:border-maroon-500 pl-3 py-2"
                onClick={handleHomeClick}
              >
                Home
              </Link>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium border-l-2 border-transparent hover:border-maroon-500 pl-3 py-2"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('calculators')}
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
              >
                Calculators
              </button>
              <button 
                onClick={() => scrollToSection('team')}
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection('insights')}
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
              >
                Market Insights
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium"
              >
                Contact
              </button>
              <Button 
                onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white"
              >
                Book Strategy Session
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
