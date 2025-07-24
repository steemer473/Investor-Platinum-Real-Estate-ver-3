import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    // If we're not on the homepage, navigate there first
    if (window.location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handlePageNavigation = (href: string, event?: React.MouseEvent) => {
    // If we're already on this page, prevent navigation and scroll to top
    if (window.location.pathname === href || 
        (href === '/' && window.location.pathname === '/')) {
      event?.preventDefault();
      scrollToTop();
    }
    // Otherwise, let the Link component handle navigation normally
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-maroon-200/30 transition-all duration-300 ${
        isScrolled ? 'bg-white/60' : 'bg-white/95'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" onClick={(e) => handlePageNavigation('/', e)}>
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
              onClick={(e) => handlePageNavigation('/', e)}
            >
              Home
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium flex items-center">
                  Services
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuItem asChild>
                  <Link 
                    href="/#services"
                    className="block w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-sm"
                  >
                    All Services
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link 
                    href="/services/investor-focused-property-sales"
                    className="block w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-sm"
                    onClick={(e) => handlePageNavigation('/services/investor-focused-property-sales', e)}
                  >
                    Investor Property Sales
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link 
                    href="/services/1031-exchange-advisory"
                    className="block w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-sm"
                    onClick={(e) => handlePageNavigation('/services/1031-exchange-advisory', e)}
                  >
                    1031 Exchange Advisory
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link 
                    href="/services/buyer-services-for-investors"
                    className="block w-full text-left px-2 py-1.5 hover:bg-gray-100 rounded-sm"
                    onClick={(e) => handlePageNavigation('/services/buyer-services-for-investors', e)}
                  >
                    Buyer Services
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
              onClick={() => scrollToSection('contact')}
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
                onClick={(e) => {
                  handlePageNavigation('/', e);
                  setIsMenuOpen(false);
                }}
              >
                Home
              </Link>
              <div>
                <button 
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-maroon-500 transition-colors duration-200 font-medium border-l-2 border-transparent hover:border-maroon-500 pl-3 py-2"
                >
                  Services
                  <ChevronDown className={`ml-1 h-4 w-4 transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="ml-6 mt-2 space-y-2">
                    <Link 
                      href="/#services"
                      className="block w-full text-left text-gray-600 hover:text-maroon-500 transition-colors duration-200 py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      All Services
                    </Link>
                    <Link 
                      href="/services/investor-focused-property-sales"
                      className="block w-full text-left text-gray-600 hover:text-maroon-500 transition-colors duration-200 py-1"
                      onClick={(e) => {
                        handlePageNavigation('/services/investor-focused-property-sales', e);
                        setIsMenuOpen(false);
                      }}
                    >
                      Investor Property Sales
                    </Link>
                    <Link 
                      href="/services/1031-exchange-advisory"
                      className="block w-full text-left text-gray-600 hover:text-maroon-500 transition-colors duration-200 py-1"
                      onClick={(e) => {
                        handlePageNavigation('/services/1031-exchange-advisory', e);
                        setIsMenuOpen(false);
                      }}
                    >
                      1031 Exchange Advisory
                    </Link>
                    <Link 
                      href="/services/buyer-services-for-investors"
                      className="block w-full text-left text-gray-600 hover:text-maroon-500 transition-colors duration-200 py-1"
                      onClick={(e) => {
                        handlePageNavigation('/services/buyer-services-for-investors', e);
                        setIsMenuOpen(false);
                      }}
                    >
                      Buyer Services
                    </Link>
                  </div>
                )}
              </div>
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
                onClick={() => scrollToSection('contact')}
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
