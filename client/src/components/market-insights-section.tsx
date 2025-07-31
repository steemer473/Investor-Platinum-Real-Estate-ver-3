import AnimatedCounter from "./animated-counter";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

export default function MarketInsightsSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const marketData = [
    {
      title: "Atlanta Metro",
      value: 385,
      prefix: "$",
      suffix: "K",
      label: "Median Investment Property",
      trendValue: 12.3,
      trendPrefix: "+",
      trendSuffix: "%",
      trendColor: "text-green-500"
    },
    {
      title: "Rental Yield",
      value: 6.2,
      prefix: "",
      suffix: "%",
      label: "Average Annual Return",
      trendValue: 0.8,
      trendPrefix: "+",
      trendSuffix: "%",
      trendColor: "text-green-500"
    },
    {
      title: "Days on Market",
      value: 28,
      prefix: "",
      suffix: "",
      label: "Investment Properties",
      trendValue: 15,
      trendPrefix: "-",
      trendSuffix: " days",
      trendColor: "text-red-500"
    }
  ];

  return (
    <section id="insights" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Georgia Market Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay ahead of the market with real-time data and expert analysis of Georgia's investment opportunities.
          </p>
        </div>

        {/* Market Data Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {marketData.map((data, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-maroon-100 hover:border-maroon-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{data.title}</h3>
                <span className={`text-sm font-medium ${data.trendColor}`}>
                  {data.title === "Days on Market" ? "↘" : "↗"} {data.trendPrefix}
                  <AnimatedCounter
                    targetNumber={data.trendValue}
                    duration={2000}
                    suffix={data.trendSuffix}
                  />
                </span>
              </div>
              <div className="text-3xl font-bold text-maroon-500 mb-2">
                <AnimatedCounter
                  targetNumber={data.value}
                  duration={2500}
                  prefix={data.prefix}
                  suffix={data.suffix}
                />
              </div>
              <div className="text-sm text-gray-600">{data.label}</div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-maroon-100">
          <div className="relative rounded-xl overflow-hidden mb-6">
            <img 
              src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400"
              alt="Investment performance charts and analytics showing Georgia market trends"
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 hero-video-overlay"></div>
          </div>
          <div className="text-center mt-6">
            <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">
              Georgia Real Estate Investment Trends
            </h3>
            <p className="text-gray-600 mb-6">
              Interactive market analysis showing price trends, rental yields, and demand indicators across Georgia markets. 
              Our expert team analyzes these trends to identify the best investment opportunities for our clients.
            </p>
            <div className="flex justify-center">
              <Button 
                size="lg"
                onClick={() => {
                  trackEvent('booking_click', 'engagement', 'market_insights_strategy_session');
                  window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank');
                }}
                className="bg-maroon-500 hover:bg-maroon-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl border-2 border-maroon-500 hover:border-maroon-600"
              >
                Book Your Strategy Session
              </Button>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-maroon-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Rising Values</h4>
            <p className="text-gray-600 text-sm">Georgia property values continue to appreciate, creating strong equity opportunities for investors.</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-maroon-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Strong Yields</h4>
            <p className="text-gray-600 text-sm">Rental yields remain robust across metro Atlanta and key Georgia markets, supporting cash flow positive investments.</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-maroon-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-maroon-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Fast Markets</h4>
            <p className="text-gray-600 text-sm">Quick turnover times mean investors need expert guidance to identify and secure quality properties.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
