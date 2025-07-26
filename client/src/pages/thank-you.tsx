import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Calendar, Phone } from "lucide-react";

export default function ThankYou() {
  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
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
                Return Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Thank You!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your message has been successfully submitted. Our expert team will review your information and contact you within 24 hours to discuss your real estate investment goals.
          </p>

          {/* What Happens Next */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 mb-12">
            <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">
              What Happens Next?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-maroon-600 font-semibold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Review & Analysis</h3>
                  <p className="text-gray-600 text-sm">Our team reviews your investment goals and current portfolio to prepare personalized recommendations.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-maroon-600 font-semibold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Personal Contact</h3>
                  <p className="text-gray-600 text-sm">We'll reach out within 24 hours to schedule your complimentary strategy session.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-maroon-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-maroon-600 font-semibold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Strategy Session</h3>
                  <p className="text-gray-600 text-sm">Meet with our experts to discuss tailored investment strategies for your portfolio growth.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="bg-maroon-50 rounded-xl p-6 border border-maroon-200">
              <Calendar className="w-8 h-8 text-maroon-600 mb-4 mx-auto" />
              <h3 className="font-semibold text-gray-900 mb-2">Book Directly</h3>
              <p className="text-gray-600 text-sm mb-4">
                Prefer to schedule immediately? Book your strategy session now.
              </p>
              <Button 
                onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white"
              >
                Schedule Now
              </Button>
            </div>
            
            <div className="bg-maroon-50 rounded-xl p-6 border border-maroon-200">
              <Phone className="w-8 h-8 text-maroon-600 mb-4 mx-auto" />
              <h3 className="font-semibold text-gray-900 mb-2">Call Us Directly</h3>
              <p className="text-gray-600 text-sm mb-4">
                Have urgent questions? Speak with our team right away.
              </p>
              <Button 
                onClick={() => window.open('tel:+14707409300')}
                variant="outline" 
                className="w-full border-maroon-200 text-maroon-600 hover:bg-maroon-50"
              >
                +1 (470) 740-9300
              </Button>
            </div>
          </div>

          {/* Return to Website */}
          <div className="text-center">
            <Link href="/">
              <Button 
                size="lg"
                className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-3 font-semibold"
              >
                Return to Home
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Additional Information */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-500 text-sm">
              Questions about your submission? Contact us at{" "}
              <a href="mailto:admin@platinumrealestate.com" className="text-maroon-600 hover:underline">
                admin@platinumrealestate.com
              </a>{" "}
              or call{" "}
              <a href="tel:+14707409300" className="text-maroon-600 hover:underline">
                +1 (470) 740-9300
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}