import { Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeamSection() {
  const teamMembers = [
    {
      name: "Michael Thompson",
      role: "Senior Investment Advisor",
      description: "15+ years specializing in 1031 exchanges and multi-family investments across Georgia markets.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    },
    {
      name: "Sarah Williams", 
      role: "Portfolio Strategy Director",
      description: "Market analysis expert with proven track record in identifying high-return investment opportunities.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    },
    {
      name: "David Chen",
      role: "Property Management Director", 
      description: "Full-service property management specialist ensuring maximum ROI for investor portfolios.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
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

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="text-center group">
              <img 
                src={member.image}
                alt={`${member.name} - ${member.role}`}
                className="w-48 h-48 rounded-full mx-auto mb-6 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-2">{member.name}</h3>
              <p className="text-maroon-500 font-medium mb-3">{member.role}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-sm mx-auto">
                {member.description}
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
          ))}
        </div>

        {/* Team Specializations */}
        <div className="mt-16 bg-maroon-50 rounded-2xl p-8 border border-maroon-200">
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
