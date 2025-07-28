
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Users, Target, Clock, DollarSign } from "lucide-react";

export default function InvestorPropertySales() {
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

  const benefits = [
    {
      icon: Users,
      title: "Network of Cash-Ready Investors",
      description: "Direct access to our vetted investor network actively seeking income-producing properties"
    },
    {
      icon: Target,
      title: "Tenant & Lease Coordination",
      description: "Navigate sales with tenants in place without disrupting your cash flow"
    },
    {
      icon: Clock,
      title: "As-Is Property Marketing",
      description: "Sell without costly repairs by marketing the value of the asset"
    },
    {
      icon: DollarSign,
      title: "Strategy-First Approach",
      description: "Get pricing, tax, and exit strategy insights in a 1-on-1 consultation"
    }
  ];

  const features = [
    "Network of cash-ready investors",
    "Tenant & lease coordination",
    "As-is property marketing",
    "Strategy-first approach",
    "Fast closings when needed",
    "Maximum investor appeal positioning"
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-maroon-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Investor-Focused Property Sales
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-maroon-100">
              List & Sell with a Strategic Edge
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-maroon-50">
              Selling an investment property requires more than just putting it on the Multiple Listing Service. We specialize in helping investors sell smarter, positioning properties for maximum investor appeal.
            </p>
            <Button 
              onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
              size="lg"
              className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Book Your Strategy Session
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why List with Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges of selling investment properties and provide specialized solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group hover:bg-gray-50 p-6 rounded-xl transition-all duration-300">
                <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-maroon-500 transition-colors duration-300">
                  <benefit.icon className="h-8 w-8 text-maroon-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Comprehensive Sales Support
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our investor-focused approach ensures you get maximum value from your property sale while minimizing stress and complications.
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
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Investment property consultation"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Sell Your Investment Property?
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Let us show you how to maximize your return and minimize your stress with our proven investor-focused approach.
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
          >
            Schedule Your Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
