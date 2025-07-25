import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-maroon-600 hover:text-maroon-700 transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </div>
          
          <h1 className="font-playfair text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
            Terms of Service
          </h1>
          
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-sm text-gray-500 mb-8">Last Updated: January 2025</p>
            
            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing and using Platinum Real Estate Investment Advisory services, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Services Description</h2>
              <p className="mb-4">
                Platinum Real Estate Investment Advisory provides real estate investment consultation, property sales assistance, 1031 exchange advisory, buyer representation, portfolio strategy, and property management services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Professional Relationship</h2>
              <p className="mb-4">
                Our services constitute professional real estate advisory. All advice provided is based on market analysis, experience, and professional judgment. Investment decisions remain solely your responsibility.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
              <p className="mb-4">
                Platinum Real Estate Investment Advisory shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services or any investment decisions made.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Confidentiality</h2>
              <p className="mb-4">
                We maintain strict confidentiality regarding all client information and investment activities. Client information will not be disclosed without explicit consent, except as required by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Investment Risks</h2>
              <p className="mb-4">
                All real estate investments carry inherent risks. Past performance does not guarantee future results. You should carefully consider your financial situation and consult with financial advisors before making investment decisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
              <p className="mb-4">
                These terms shall be governed by and construed in accordance with the laws of the State of Georgia, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-playfair text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
              <p className="mb-4">
                For questions regarding these Terms of Service, please contact us through our website or call our office directly.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}