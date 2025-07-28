import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function OffMarketInvestorSales() {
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

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-maroon-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-maroon-600 hover:text-maroon-700 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-playfair text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Off-Market Investor Sales
              </h1>
              <p className="text-xl text-maroon-600 font-semibold mb-4">
                Sell Quickly. Skip the Hassle.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Connect directly with cash-ready investors for fast, private transactions that eliminate showings, repairs, and lengthy negotiations.
              </p>
              <Button 
                onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
                className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-3 text-lg font-semibold"
              >
                Get Your Cash Offer
              </Button>
            </div>
            <div className="lg:order-first">
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Off-market property sales consultation"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Off-Market Sales?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Skip the traditional listing process and connect directly with serious, cash-ready investors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Immediate Buyer Network",
                description: "Access to pre-qualified investors ready to purchase",
                icon: "🎯"
              },
              {
                title: "Fast As-Is Offers",
                description: "No repairs, staging, or improvements required",
                icon: "⚡"
              },
              {
                title: "Privacy & Control",
                description: "Discreet transactions without public listings",
                icon: "🔒"
              },
              {
                title: "Quick Closings",
                description: "Close in as little as 7-14 days",
                icon: "📅"
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Streamlined Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Property Evaluation",
                description: "We analyze your property and market conditions to determine optimal pricing strategy."
              },
              {
                step: "02", 
                title: "Investor Matching",
                description: "Connect with qualified investors from our extensive network of cash buyers."
              },
              {
                step: "03",
                title: "Fast Closing",
                description: "Complete the transaction quickly with minimal paperwork and maximum efficiency."
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-xl shadow-lg">
                  <div className="text-maroon-500 font-bold text-xl mb-4">{step.step}</div>
                  <h3 className="font-semibold text-xl text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Sell Off-Market?
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Get a cash offer from our investor network within 24 hours.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-white text-maroon-500 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Request Cash Offer
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}