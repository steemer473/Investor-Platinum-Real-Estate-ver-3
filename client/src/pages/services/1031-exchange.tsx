
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Shield, Clock, TrendingUp, Users } from "lucide-react";

export default function Exchange1031() {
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
      icon: Shield,
      title: "Expert Intermediary Coordination",
      description: "We manage all aspects of your 1031 exchange with qualified intermediaries"
    },
    {
      icon: TrendingUp,
      title: "Replacement Property Sourcing",
      description: "Access to exclusive properties that meet your exchange requirements"
    },
    {
      icon: Clock,
      title: "45-Day Timeline Management",
      description: "Ensure compliance with critical deadlines and identification periods"
    },
    {
      icon: Users,
      title: "Full-Service Advisory",
      description: "Complete guidance from sale to acquisition and beyond"
    }
  ];

  const steps = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "Evaluate your current property and exchange goals"
    },
    {
      step: "2",
      title: "Property Sale",
      description: "List and sell your relinquished property strategically"
    },
    {
      step: "3",
      title: "45-Day Identification",
      description: "Identify up to 3 replacement properties within the deadline"
    },
    {
      step: "4",
      title: "180-Day Completion",
      description: "Close on your replacement property and complete the exchange"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-maroon-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              1031 Exchange Advisory
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-maroon-100">
              Defer Taxes. Build Wealth. Invest Smarter.
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-maroon-50">
              A 1031 exchange allows you to defer capital gains taxes and reinvest your full equity into a new property, accelerating your wealth-building strategy with expert guidance.
            </p>
            <Button 
              onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
              size="lg"
              className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Schedule Your 1031 Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              The 1031 Exchange Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We guide you through every step to ensure compliance and maximize your investment potential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-maroon-200 transform translate-x-1/2"></div>
                )}
                <div className="relative z-10 w-24 h-24 bg-maroon-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="font-semibold text-xl text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our 1031 Exchange Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-xl shadow-lg">
                <div className="w-12 h-12 bg-maroon-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="h-6 w-6 text-maroon-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-maroon-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-6">
            Don't Risk Missing Your Deadlines
          </h2>
          <p className="text-xl text-maroon-100 mb-8">
            Schedule your 1-on-1 1031 Exchange consultation today and let our experts guide you through the process.
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-white text-maroon-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
          >
            Claim Your Expert Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
