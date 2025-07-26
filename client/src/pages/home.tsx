import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import CalculatorsSection from "@/components/calculators-section";
import LeadCaptureSection from "@/components/lead-capture-section";
import TeamSection from "@/components/team-section";
import MarketInsightsSection from "@/components/market-insights-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import AnimatedCounter from "@/components/animated-counter";
import { useEffect } from "react";

export default function Home() {
  // Handle URL parameter scrolling
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const scrollTo = urlParams.get('scrollTo');
    
    if (scrollTo === 'contact') {
      // Clear the URL parameter
      window.history.replaceState({}, '', '/');
      
      // Scroll to contact section after a brief delay to ensure page is loaded
      setTimeout(() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      {/* Value Proposition Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Unlock Profits with Smart Property Investments
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              At Platinum Real Estate's Investment Advisory Division, we help investors discover exclusive off-market properties and high-return opportunities ranging from single-family homes to small multi-family properties.
            </p>
          </div>

          {/* Process Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            {/* Analyze */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-maroon-100 hover:border-maroon-300">
                <div className="w-20 h-20 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-maroon-500 transition-colors duration-300">
                  <svg className="h-10 w-10 text-maroon-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Analyze</h3>
                <p className="text-gray-600 leading-relaxed">Expert analysis and property evaluations to maximize returns</p>
              </div>
            </div>

            {/* Advise */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-maroon-100 hover:border-maroon-300">
                <div className="w-20 h-20 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-maroon-500 transition-colors duration-300">
                  <svg className="h-10 w-10 text-maroon-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Advise</h3>
                <p className="text-gray-600 leading-relaxed">Strategic guidance from 30+ years of Georgia market expertise</p>
              </div>
            </div>

            {/* Invest */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-maroon-100 hover:border-maroon-300">
                <div className="w-20 h-20 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-maroon-500 transition-colors duration-300">
                  <svg className="h-10 w-10 text-maroon-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Invest</h3>
                <p className="text-gray-600 leading-relaxed">Access exclusive off-market deals and investment opportunities</p>
              </div>
            </div>

            {/* Prosper */}
            <div className="text-center group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-maroon-100 hover:border-maroon-300">
                <div className="w-20 h-20 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-maroon-500 transition-colors duration-300">
                  <svg className="h-10 w-10 text-maroon-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Prosper</h3>
                <p className="text-gray-600 leading-relaxed">Build lasting wealth through strategic real estate investments</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Statistics Section */}
      <section className="py-16 bg-maroon-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <AnimatedCounter
                targetNumber={30}
                suffix="+"
                duration={2000}
                className="text-4xl lg:text-5xl font-bold mb-2"
              />
              <div className="text-maroon-100 text-lg">Years Experience</div>
            </div>
            <div className="text-white">
              <AnimatedCounter
                targetNumber={500}
                prefix="$"
                suffix="M+"
                duration={2500}
                className="text-4xl lg:text-5xl font-bold mb-2"
              />
              <div className="text-maroon-100 text-lg">Properties Sold</div>
            </div>
            <div className="text-white">
              <AnimatedCounter
                targetNumber={1200}
                suffix="+"
                duration={2200}
                className="text-4xl lg:text-5xl font-bold mb-2"
              />
              <div className="text-maroon-100 text-lg">Investors Served</div>
            </div>
            <div className="text-white">
              <AnimatedCounter
                targetNumber={95}
                suffix="%"
                duration={1800}
                className="text-4xl lg:text-5xl font-bold mb-2"
              />
              <div className="text-maroon-100 text-lg">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
      <ServicesSection />
      <CalculatorsSection />
      <LeadCaptureSection />
      <TeamSection />
      <MarketInsightsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
