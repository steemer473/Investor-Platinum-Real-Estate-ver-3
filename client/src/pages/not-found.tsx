import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Search, ArrowLeft, MapPin } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
    
    // Set document title for SEO
    document.title = "404 - Page Not Found | Platinum Real Estate";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-maroon-50 to-white">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <span className="font-playfair text-2xl font-bold text-maroon-600 cursor-pointer">
                Platinum Real Estate
              </span>
            </Link>
            <Link href="/">
              <Button variant="outline" className="border-maroon-200 text-maroon-600 hover:bg-maroon-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* 404 Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-maroon-100 rounded-full flex items-center justify-center">
              <MapPin className="w-12 h-12 text-maroon-600" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="font-playfair text-6xl sm:text-7xl lg:text-8xl font-bold text-gray-900 mb-4">
            404
          </h1>
          
          <h2 className="font-playfair text-2xl sm:text-3xl font-semibold text-gray-700 mb-6">
            Page Not Found
          </h2>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            We couldn't find the page you're looking for. It may have been moved, deleted, or you entered the wrong URL.
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12 max-w-md mx-auto">
            <Link href="/">
              <Button 
                size="lg"
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-3 px-6 font-semibold"
              >
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </Link>
            
            <Link href="/#contact">
              <Button 
                size="lg"
                variant="outline" 
                className="w-full border-maroon-200 text-maroon-600 hover:bg-maroon-50 py-3 px-6 font-semibold"
              >
                <Search className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-6">
              Popular Pages
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-3">
                <Link href="/#services">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    Our Services
                  </span>
                </Link>
                <Link href="/services/1031-exchange-advisory">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    1031 Exchange Advisory
                  </span>
                </Link>
                <Link href="/services/investor-focused-property-sales">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    Property Sales
                  </span>
                </Link>
              </div>
              <div className="space-y-3">
                <Link href="/#team">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    Our Team
                  </span>
                </Link>
                <Link href="/#calculators">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    Investment Calculators
                  </span>
                </Link>
                <Link href="/#contact">
                  <span className="block text-maroon-600 hover:text-maroon-700 hover:underline cursor-pointer">
                    Contact & Booking
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm mb-4">
              Need immediate assistance?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
              <a href="tel:+14707409300" className="text-maroon-600 hover:underline font-medium">
                Call: +1 (470) 740-9300
              </a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <a href="mailto:admin@platinumrealestate.com" className="text-maroon-600 hover:underline font-medium">
                Email: admin@platinumrealestate.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
