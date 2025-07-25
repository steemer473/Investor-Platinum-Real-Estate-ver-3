import { Award, TrendingUp, BookOpen, Users, Home, Settings, GraduationCap, ArrowRightLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import lutherHeadshot from "@assets/luther-ragsdale-headshot_1753407088101.jpeg";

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

  const specializations = [
    {
      icon: Home,
      title: "Residential and Investment Property Sales",
      description: "Expert guidance in buying and selling residential properties and investment opportunities across Georgia markets.",
      features: ["Market Analysis", "Negotiation Expertise", "Investment Evaluation"]
    },
    {
      icon: Settings,
      title: "Property Management Solutions",
      description: "Full-service property management to maximize ROI and eliminate landlord headaches.",
      features: ["Tenant Screening", "Maintenance Coordination", "Financial Reporting"]
    },
    {
      icon: GraduationCap,
      title: "Real Estate Coaching and Agent Development",
      description: "Professional training and development programs to elevate real estate careers.",
      features: ["Skills Training", "Market Education", "Professional Growth"]
    },
    {
      icon: ArrowRightLeft,
      title: "1031 Exchange and Investment Advisory",
      description: "Strategic tax-deferred exchanges and comprehensive investment planning services.",
      features: ["Tax Strategy", "Portfolio Planning", "Exchange Coordination"]
    }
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
                    src={lutherHeadshot} 
                    alt="Luther Ragsdale - Founder & CEO of Platinum Real Estate Investment Advisory"
                    className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
                    loading="lazy"
                    decoding="async"
                    style={{ 
                      aspectRatio: '5/6',
                      objectPosition: 'center top'
                    }}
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

        {/* Team Specializations - Enhanced */}
        <div className={`mt-16 transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center mb-12">
            <h3 className="font-playfair text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Team Specializes In</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive real estate services designed to maximize your investment success
            </p>
          </div>

          {/* Specializations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {specializations.map((specialization, index) => (
              <div 
                key={index}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-maroon-100 hover:border-maroon-300 transform hover:-translate-y-2 cursor-pointer ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${800 + index * 150}ms` }}
              >
                {/* Icon Header */}
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-maroon-100 group-hover:bg-maroon-500 rounded-xl flex items-center justify-center transition-all duration-300 mr-4">
                    <specialization.icon className="w-8 h-8 text-maroon-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="font-playfair text-xl font-semibold text-gray-900 group-hover:text-maroon-600 transition-colors duration-300">
                    {specialization.title}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
                  {specialization.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {specialization.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-500 group-hover:text-maroon-600 transition-colors duration-300"
                    >
                      <div className="w-1.5 h-1.5 bg-maroon-400 rounded-full mr-3 group-hover:bg-maroon-500 transition-colors duration-300"></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-maroon-500/5 to-maroon-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Collaborative Approach Section */}
          <div className={`bg-maroon-gradient rounded-2xl p-8 text-white text-center transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="max-w-4xl mx-auto">
              <h4 className="font-playfair text-2xl font-semibold mb-4">Our Collaborative Advantage</h4>
              <p className="text-xl leading-relaxed mb-6">
                What truly sets us apart is our collaborative approach. We work as one unit—sharing insights, strategies, and resources—to ensure that every client, agent, and investor receives the highest level of service and support.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-maroon-100">
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span className="font-medium">Unified Team</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  <span className="font-medium">Shared Insights</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  <span className="font-medium">Premium Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
