import { Facebook, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-6">
              <img 
                src={new URL("@assets/main (3)_1753239802307.png", import.meta.url).href}
                alt="Platinum Real Estate Logo" 
                className="h-12 lg:h-16 w-auto"
              />
              <div className="ml-3">
                <h3 className="font-playfair font-semibold text-xl">Platinum Real Estate</h3>
                <p className="text-maroon-300">Investment Advisory Division</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              Your trusted investment advisory team with over 30 years of Georgia market expertise. We guide investors through every step of building wealth through strategic real estate investments.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-maroon-500 transition-colors duration-200 text-gray-300 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-maroon-500 transition-colors duration-200 text-gray-300 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-maroon-500 transition-colors duration-200 text-gray-300 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <Link 
                  href="/services/investor-focused-property-sales"
                  className="hover:text-maroon-300 transition-colors duration-200 text-left block"
                  onClick={() => {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Investor Property Sales
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/1031-exchange-advisory"
                  className="hover:text-maroon-300 transition-colors duration-200 text-left block"
                  onClick={() => {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  1031 Exchange Advisory
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/buyer-services-for-investors"
                  className="hover:text-maroon-300 transition-colors duration-200 text-left block"
                  onClick={() => {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Buyer Services
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/portfolio-advisory-strategy"
                  className="hover:text-maroon-300 transition-colors duration-200 text-left block"
                  onClick={() => {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Portfolio Strategy
                </Link>
              </li>
              <li>
                <Link 
                  href="/services/property-management"
                  className="hover:text-maroon-300 transition-colors duration-200 text-left block"
                  onClick={() => {
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 100);
                  }}
                >
                  Property Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <button 
                  onClick={() => {
                    if (window.location.pathname !== '/') {
                      window.location.href = '/#calculators';
                    } else {
                      scrollToSection('calculators');
                    }
                  }}
                  className="hover:text-maroon-300 transition-colors duration-200 text-left"
                >
                  Investment Calculators
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    if (window.location.pathname !== '/') {
                      window.location.href = '/#insights';
                    } else {
                      scrollToSection('insights');
                    }
                  }}
                  className="hover:text-maroon-300 transition-colors duration-200 text-left"
                >
                  Market Insights
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="hover:text-maroon-300 transition-colors duration-200 text-left"
                >
                  Property Alerts
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-maroon-300 transition-colors duration-200 text-left"
                >
                  Schedule Consultation
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    if (window.location.pathname !== '/') {
                      window.location.href = '/#contact';
                    } else {
                      scrollToSection('contact');
                    }
                  }}
                  className="hover:text-maroon-300 transition-colors duration-200 text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>


        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Platinum Real Estate Investment Advisory. All rights reserved. | 
            <Link 
              href="/privacy-policy" 
              className="hover:text-maroon-300 transition-colors duration-200 ml-1"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
            >
              Privacy Policy
            </Link> | 
            <Link 
              href="/terms-of-service" 
              className="hover:text-maroon-300 transition-colors duration-200 ml-1"
              onClick={() => {
                setTimeout(() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
              }}
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
