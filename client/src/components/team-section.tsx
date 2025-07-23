import { Linkedin, Mail, Award, TrendingUp, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

export default function TeamSection() {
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

  const teamMember = {
    name: "Michael Thompson",
    role: "Senior Investment Advisor",
    description: "15+ years specializing in 1031 exchanges and multi-family investments across Georgia markets.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  };

  const achievements = [
    { icon: TrendingUp, label: "$2 Billion+", description: "In Assets Managed" },
    { icon: Users, label: "85,000+", description: "Professionals Trained" },
    { icon: BookOpen, label: "20+", description: "Bestselling Books" },
    { icon: Award, label: "Multi-Millionaire", description: "By Age 35" },
  ];

  const credentials = [
    "Multi-Million Dollar Producer",
    "CAM National Apartment Association",
    "ARM Institute Real Estate Management"
  ];

  return (
    <section id="team" className="py-20 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            We're Here to Help
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At Platinum Real Estate, we are more than just a real estate brokerage — we are your trusted investment advisory team, dedicated to guiding you through every step of your real estate journey.
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mt-4 leading-relaxed">
            With over 30 years of experience, our mission is to connect investors with high-value opportunities, offer expert strategies like 1031 exchanges, and provide full-service property management to maximize your returns.
          </p>
        </div>

        {/* Single Team Member */}
        <div className={`flex justify-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center group max-w-md">
            <img 
              src={teamMember.image}
              alt={`${teamMember.name} - ${teamMember.role}`}
              className="w-48 h-48 rounded-full mx-auto mb-6 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-2">{teamMember.name}</h3>
            <p className="text-maroon-500 font-medium mb-3">{teamMember.role}</p>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              {teamMember.description}
            </p>
            <div className="flex justify-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 bg-maroon-100 rounded-full flex items-center justify-center text-maroon-500 hover:bg-maroon-500 hover:text-white transition-colors duration-200"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 bg-maroon-100 rounded-full flex items-center justify-center text-maroon-500 hover:bg-maroon-500 hover:text-white transition-colors duration-200"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Luther Ragsdale Founder Section */}
        <div className={`transition-all duration-1200 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="bg-gradient-to-br from-maroon-50 to-white rounded-3xl p-12 border-2 border-maroon-100 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-maroon-700 mb-4">
                MEET THE FOUNDER & CEO
              </h2>
              <h3 className="font-playfair text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
                Hey, I'm Luther Ragsdale
              </h3>
              <h4 className="text-2xl font-semibold text-maroon-600 mb-4">
                Luther Ragsdale, II
              </h4>
              <p className="text-lg text-gray-700 font-medium">
                Broker | CEO | Investment Strategist | Trusted Real Estate Advisor
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left: Professional Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=600" 
                    alt="Luther Ragsdale - Founder & CEO"
                    className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-maroon-600 text-white p-4 rounded-xl shadow-lg">
                    <p className="font-bold text-sm">30+ Years</p>
                    <p className="text-xs">Experience</p>
                  </div>
                </div>
              </div>

              {/* Right: Biography */}
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  With over <strong className="text-maroon-600">30 years in real estate</strong>, Luther Ragsdale is recognized as a leading authority in investment strategy, property management, and portfolio growth. As Broker and CEO of Platinum Real Estate, he has guided thousands of buyers, sellers, and investors to build wealth and achieve long-term success.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  Luther has personally bought, sold, developed, and managed over <strong className="text-maroon-600">$2 billion in assets</strong>. His expertise spans residential acquisitions, large-scale portfolios, and complex transactions that deliver maximum returns. Known for integrity, strategy, and market insight, he is a trusted advisor to both individuals and institutions.
                </p>

                <p className="text-lg text-gray-700 leading-relaxed">
                  Through Platinum's Investment & Advisory Division, Luther offers turnkey property acquisition, portfolio strategy, professional management, 1031 exchange guidance, and investor partnerships via Sovereign III.
                </p>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <div 
                  key={index} 
                  className={`text-center p-6 bg-white rounded-xl shadow-lg border border-maroon-100 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <achievement.icon className="w-8 h-8 text-maroon-600 mx-auto mb-3" />
                  <p className="font-bold text-xl text-maroon-700">{achievement.label}</p>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              ))}
            </div>

            {/* Mission Statement */}
            <div className="mt-12 bg-maroon-gradient rounded-2xl p-8 text-white text-center">
              <p className="text-xl leading-relaxed mb-6">
                A self-made multi-millionaire by 35, Luther has trained 85,000 professionals, authored 20+ bestselling books, and produced the TV show <em>Wealth Building with Luther Ragsdale</em>.
              </p>
              <p className="text-2xl font-semibold mb-4">
                His mission is clear: help others create financial independence through smart real estate investing.
              </p>
              <p className="text-lg">
                When you work with Platinum Real Estate, you're partnering with a proven leader dedicated to turning real estate into real wealth.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8 text-center">
              <h4 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Professional Credentials</h4>
              <div className="flex flex-wrap justify-center gap-4">
                {credentials.map((credential, index) => (
                  <span 
                    key={index}
                    className="bg-maroon-100 text-maroon-800 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {credential}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Specializations */}
        <div className={`mt-16 bg-maroon-50 rounded-2xl p-8 border border-maroon-200 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6 text-center">Our Team Specializes In:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-gray-700 font-medium">• Residential and Investment Property Sales</p>
              <p className="text-gray-700 font-medium">• Property Management Solutions</p>
            </div>
            <div className="space-y-3">
              <p className="text-gray-700 font-medium">• Real Estate Coaching and Agent Development</p>
              <p className="text-gray-700 font-medium">• 1031 Exchange and Investment Advisory</p>
            </div>
          </div>
          <p className="text-gray-600 mt-6 text-center leading-relaxed">
            What truly sets us apart is our collaborative approach. We work as one unit—sharing insights, strategies, and resources—to ensure that every client, agent, and investor receives the highest level of service and support.
          </p>
        </div>
      </div>
    </section>
  );
}
