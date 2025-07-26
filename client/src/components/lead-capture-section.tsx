import { useEffect } from "react";

export default function LeadCaptureSection() {
  useEffect(() => {
    // Load the Level Play Digital form embed script
    const script = document.createElement('script');
    script.src = 'https://api.levelplaydigital.com/js/form_embed.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.querySelector('script[src="https://api.levelplaydigital.com/js/form_embed.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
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
        <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto border border-maroon-200">
          <iframe
            src="https://api.levelplaydigital.com/widget/form/g6wc4fsaPX0wbpXQ1DQz"
            className="w-full border-none rounded-[4px] h-96 sm:h-[420px] lg:h-[480px]"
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
          />
          
          <p className="text-sm text-gray-600 mt-4">
            These deals move fast and rarely hit the open market. Register now to secure your priority access and never miss another high-profit opportunity!
          </p>
        </div>
      </div>
    </section>
  );
}
