import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function PropertyManagement() {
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
                Property Management
              </h1>
              <p className="text-xl text-maroon-600 font-semibold mb-4">
                Professional Management for Maximum ROI
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Full-service property management designed to protect investments, maximize cash flow, and eliminate day-to-day headaches of being a landlord.
              </p>
              <Button 
                onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
                className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-3 text-lg font-semibold"
              >
                Get Management Quote
              </Button>
            </div>
            <div className="lg:order-first">
              <img 
                src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional property management"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Management Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Management Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We handle every aspect of property management so you can focus on growing your portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Reliable Rent Collection",
                description: "Automated systems ensure consistent, on-time payments",
                icon: "💰"
              },
              {
                title: "Rigorous Tenant Screening",
                description: "Comprehensive background and credit checks for quality tenants",
                icon: "🔍"
              },
              {
                title: "24/7 Maintenance Coordination",
                description: "Emergency response and preventive maintenance programs",
                icon: "🔧"
              },
              {
                title: "Legal & Compliance Expertise",
                description: "Stay compliant with all local and federal regulations",
                icon: "⚖️"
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

      {/* Full Service List */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                What's Included
              </h2>
              <div className="space-y-3">
                {[
                  "Marketing and tenant placement",
                  "Comprehensive tenant screening",
                  "Lease preparation and execution",
                  "Monthly rent collection and accounting",
                  "Property inspections and maintenance",
                  "24/7 emergency response",
                  "Vendor management and repairs",
                  "Legal compliance and eviction services",
                  "Monthly financial reporting",
                  "Annual property performance analysis"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-maroon-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
                alt="Property maintenance"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300"
                alt="Tenant screening"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Property Owners Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Investor-Focused Approach",
                description: "We understand real estate investments and focus on maximizing your ROI, not just filling vacancies."
              },
              {
                title: "Technology-Driven Efficiency",
                description: "Modern systems for rent collection, maintenance requests, and transparent financial reporting."
              },
              {
                title: "Local Market Expertise",
                description: "Deep knowledge of Georgia markets ensures optimal rent pricing and tenant retention strategies."
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6">
                <h3 className="font-semibold text-xl text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Maximize Your Property's Potential?
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Let our professional management team handle the details while you enjoy the returns.
          </p>
          <Button 
            onClick={scrollToContact}
            className="bg-white text-maroon-500 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Get Management Proposal
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}