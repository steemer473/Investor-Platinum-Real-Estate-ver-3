import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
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
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Schedule Your Strategy Session
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to grow your real estate investment portfolio? Book a consultation with our expert team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Embedded Form */}
          <div className="bg-maroon-50 rounded-2xl p-8 border border-maroon-200 flex flex-col">
            <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <div className="flex-1 flex items-center justify-center" style={{ minHeight: '600px' }}>
              <iframe
                src="https://api.levelplaydigital.com/widget/form/QEyezGBEs2GQ617GFKX4"
                style={{ width: '100%', height: '600px', border: 'none', borderRadius: '4px' }}
                id="inline-QEyezGBEs2GQ617GFKX4" 
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Real Estate Investor Form "
                data-height="undefined"
                data-layout-iframe-id="inline-QEyezGBEs2GQ617GFKX4"
                data-form-id="QEyezGBEs2GQ617GFKX4"
                title="Real Estate Investor Form "
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center border-2 border-maroon-200">
                    <Phone className="h-6 w-6 text-maroon-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Phone</div>
                    <div className="text-gray-600">(678) 855-8203</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center border-2 border-maroon-200">
                    <Mail className="h-6 w-6 text-maroon-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <div className="text-gray-600">admin@platinumrealestate.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-maroon-100 rounded-full flex items-center justify-center border-2 border-maroon-200">
                    <MapPin className="h-6 w-6 text-maroon-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Office</div>
                    <div className="text-gray-600">3330 Cumberland Boulevard SE, Suite 500, Atlanta, GA 30339</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-maroon-50 rounded-xl p-6 border border-maroon-200">
              <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">Office Hours</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Saturday</span>
                  <span>9:00am - 8:00pm EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>CLOSED</span>
                </div>
              </div>
            </div>

            {/* Quick Calendar Booking */}
            <div className="bg-maroon-50 rounded-xl p-6 border border-maroon-200">
              <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">Quick Calendar Booking</h3>
              <p className="text-gray-600 mb-6">Skip the form and book directly on our calendar</p>
              <Button 
                onClick={() => window.open('https://api.levelplaydigital.com/widget/booking/vxe0N1NPwa6Fnc4fbDpO', '_blank')}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-3 px-6 font-semibold transition-colors duration-200"
              >
                View Available Times
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
