import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import realEstateStrategyImage from "@assets/istockphoto-1335050734-612x612_1753500807121.webp";

export default function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const services = [
    {
      title: "Investor-Focused Property Sales",
      subtitle: "List & Sell with a Strategic Edge",
      description: "Selling an investment property requires more than just putting it on the Multiple Listing Service. We specialize in helping investors sell smarter, positioning properties for maximum investor appeal.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: [
        "Network of cash-ready investors",
        "Tenant & lease coordination",
        "As-is property marketing",
        "Strategy-first approach"
      ]
    },
    {
      title: "1031 Exchange Advisory", 
      subtitle: "Defer Taxes. Build Wealth. Invest Smarter.",
      description: "A 1031 exchange allows you to defer capital gains taxes and reinvest your full equity into a new property, accelerating your wealth-building strategy with expert guidance.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: [
        "Expert intermediary coordination",
        "Replacement property sourcing", 
        "45-day identification timeline management",
        "Full-service advisory"
      ]
    },
    {
      title: "Buyer Services for Investors",
      subtitle: "Find the Right Properties. Build the Right Portfolio.",
      description: "We help investors find, analyze, and acquire income-producing properties that match long-term goals with insider access and comprehensive analysis.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: [
        "Off-market property access",
        "ROI and cash flow analysis",
        "Negotiation expertise",
        "Financing guidance"
      ]
    },
    {
      title: "Off-Market Investor Sales",
      subtitle: "Sell Quickly. Skip the Hassle.",
      description: "Connect directly with cash-ready investors for fast, private transactions that eliminate showings, repairs, and lengthy negotiations.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: [
        "Immediate buyer network",
        "Fast as-is offers", 
        "Privacy & control",
        "Quick closings"
      ]
    },
    {
      title: "Portfolio Advisory & Strategy",
      subtitle: "Expert Guidance to Grow and Protect Your Wealth",
      description: "Personalized portfolio consultations to help make smarter, more profitable decisions with insight-driven guidance on when to buy, sell, exchange, or hold.",
      image: realEstateStrategyImage,
      features: [
        "Portfolio analysis",
        "Market trend insights",
        "Risk management strategies",
        "Customized roadmaps"
      ]
    },
    {
      title: "Property Management",
      subtitle: "Professional Management for Maximum ROI",
      description: "Full-service property management designed to protect investments, maximize cash flow, and eliminate day-to-day headaches of being a landlord.",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: [
        "Reliable rent collection",
        "Rigorous tenant screening",
        "24/7 maintenance coordination",
        "Legal & compliance expertise"
      ]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Investment Advisory Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive real estate investment solutions tailored to maximize your returns and build long-term wealth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-maroon-100 hover:border-maroon-300">
              <img 
                src={service.image}
                alt={`${service.title} consultation`}
                className={`w-full h-48 object-cover rounded-xl mb-6 transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              />
              <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <h4 className="text-maroon-500 font-semibold mb-4">{service.subtitle}</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="h-4 w-4 text-maroon-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button 
                onClick={() => {
                  const serviceSlug = service.title.toLowerCase()
                    .replace(/&/g, '')
                    .replace(/,/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/-+/g, '-');
                  window.location.href = `/services/${serviceSlug}`;
                }}
                variant="ghost"
                className="text-maroon-500 font-semibold hover:text-maroon-600 transition-colors duration-200 group-hover:translate-x-1 transform p-0 border-b-2 border-transparent hover:border-maroon-500"
              >
                Learn More →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
