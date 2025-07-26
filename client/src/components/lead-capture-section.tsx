import { useEffect } from "react";

// Add CSS to hide scrollbars in the iframe
const hideScrollbarStyles = `
  #inline-g6wc4fsaPX0wbpXQ1DQz::-webkit-scrollbar {
    display: none;
  }
  #inline-g6wc4fsaPX0wbpXQ1DQz {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

export default function LeadCaptureSection() {
  useEffect(() => {
    // Load the Level Play Digital form embed script
    const script = document.createElement('script');
    script.src = 'https://api.levelplaydigital.com/js/form_embed.js';
    script.async = true;
    document.head.appendChild(script);

    // Add custom styles to hide scrollbars
    const style = document.createElement('style');
    style.textContent = hideScrollbarStyles;
    document.head.appendChild(style);

    return () => {
      // Cleanup script and styles when component unmounts
      const existingScript = document.querySelector('script[src="https://api.levelplaydigital.com/js/form_embed.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
      
      const existingStyle = document.querySelector('style');
      if (existingStyle && existingStyle.textContent === hideScrollbarStyles) {
        document.head.removeChild(existingStyle);
      }
    };
  }, []);

  return (
    <section className="py-20 bg-maroon-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Get Exclusive Access to Off-Market Properties & Insider Investment Deals
        </h2>
        <p className="text-xl text-maroon-100 mb-12">
          Join our property list today to receive regular updates on the best deals — from single-family rentals to cash-flowing multi-family investments.
        </p>

        {/* Embedded Lead Capture Form */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-4xl mx-auto border border-maroon-200">
          <iframe
            src="https://api.levelplaydigital.com/widget/form/g6wc4fsaPX0wbpXQ1DQz"
            className="w-full border-none rounded-[4px] h-80 sm:h-[350px] lg:h-[400px]"
            id="inline-g6wc4fsaPX0wbpXQ1DQz" 
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Real Estate Investor Mailing List"
            data-height="undefined"
            data-layout-iframe-id="inline-g6wc4fsaPX0wbpXQ1DQz"
            data-form-id="g6wc4fsaPX0wbpXQ1DQz"
            title="Real Estate Investor Mailing List"
            style={{
              overflow: 'hidden',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          />
          
          <p className="text-sm text-gray-600 mt-4">
            These deals move fast and rarely hit the open market. Register now to secure your priority access and never miss another high-profit opportunity!
          </p>
        </div>
      </div>
    </section>
  );
}
