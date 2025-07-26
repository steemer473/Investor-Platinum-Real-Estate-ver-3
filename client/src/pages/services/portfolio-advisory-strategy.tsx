import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import portfolioAdvisoryImage from "@assets/istockphoto-1335050734-612x612_1753502169901.webp";

export default function PortfolioAdvisoryStrategy() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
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
                Portfolio Advisory & Strategy
              </h1>
              <p className="text-xl text-maroon-600 font-semibold mb-4">
                Expert Guidance to Grow and Protect Your Wealth
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Personalized portfolio consultations to help make smarter, more profitable decisions with insight-driven guidance on when to buy, sell, exchange, or hold.
              </p>
              <Button 
                onClick={scrollToContact}
                className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-3 text-lg font-semibold"
              >
                Schedule Consultation
              </Button>
            </div>
            <div className="lg:order-first">
              <img 
                src={portfolioAdvisoryImage}
                alt="Portfolio advisory consultation with real estate technology"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Strategic Portfolio Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive analysis and strategic guidance for your real estate investment portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Portfolio Analysis",
                description: "Comprehensive review of current holdings and performance metrics",
                icon: "📊"
              },
              {
                title: "Market Trend Insights",
                description: "Data-driven analysis of market conditions and opportunities",
                icon: "📈"
              },
              {
                title: "Risk Management Strategies",
                description: "Diversification and protection strategies for your investments",
                icon: "🛡️"
              },
              {
                title: "Customized Roadmaps",
                description: "Personalized action plans aligned with your financial goals",
                icon: "🗺️"
              }
            ].map((service, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Analyze */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                What We Analyze
              </h2>
              <div className="space-y-4">
                {[
                  "Current portfolio performance and cash flow",
                  "Property appreciation trends and forecasts",
                  "Tax optimization opportunities and strategies",
                  "Market timing for acquisitions and dispositions",
                  "Risk assessment and mitigation strategies",
                  "Financing and leverage optimization",
                  "Geographic and asset class diversification",
                  "Exit strategies and succession planning"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-maroon-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Portfolio analysis and strategy"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Optimize Your Portfolio?
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Schedule a strategic consultation to maximize your real estate investment returns.
          </p>
          <Button 
            className="bg-white text-maroon-500 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Book Strategy Session
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}