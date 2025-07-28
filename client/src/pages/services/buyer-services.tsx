
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Search, BarChart3, Handshake, CreditCard } from "lucide-react";

export default function BuyerServices() {
  const scrollToContact = () => {
    // Use the same navigation function as the footer
    if (window.location.pathname === '/') {
      // Already on homepage, just scroll
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to homepage and scroll to contact
      window.location.href = '/?scrollTo=contact';
    }
  };

  const services = [
    {
      icon: Search,
      title: "Off-Market Property Access",
      description: "Exclusive access to properties not available on public listings"
    },
    {
      icon: BarChart3,
      title: "ROI & Cash Flow Analysis",
      description: "Comprehensive financial analysis for every potential investment"
    },
    {
      icon: Handshake,
      title: "Negotiation Expertise",
      description: "Leverage our market knowledge to secure the best deals"
    },
    {
      icon: CreditCard,
      title: "Financing Guidance",
      description: "Access to trusted lenders and financing solutions"
    }
  ];

  const features = [
    "Off-market property access",
    "ROI and cash flow analysis",
    "Negotiation expertise",
    "Financing guidance",
    "Market trend insights",
    "Due diligence support"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-maroon-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Buyer Services for Investors
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-maroon-100">
              Find the Right Properties. Build the Right Portfolio.
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-maroon-50">
              We help investors find, analyze, and acquire income-producing properties that match long-term goals with insider access and comprehensive analysis.
            </p>
            <Button 
              onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
              size="lg"
              className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Start Your Property Search
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Comprehensive Buyer Support
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From property identification to closing, we provide end-to-end support for your investment journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 bg-maroon-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <service.icon className="h-6 w-6 text-maroon-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Property investment analysis"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Why Work With Our Buyer Services
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Finding the right investment property takes more than browsing online listings—it requires insider access, deal analysis, and market expertise.
              </p>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-maroon-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Find Your Next Investment?
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Whether you're buying your first duplex or expanding a multi-family portfolio, we provide the expertise you need.
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
          >
            Schedule Your Buyer Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
