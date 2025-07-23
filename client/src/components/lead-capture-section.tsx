import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface LeadFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

export default function LeadCaptureSection() {
  const [formData, setFormData] = useState<LeadFormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: ''
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitLead = useMutation({
    mutationFn: async (data: LeadFormData) => {
      return await apiRequest('POST', '/api/leads', data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been added to our exclusive property list. Check your email for confirmation.",
      });
      setFormData({ firstName: '', lastName: '', phone: '', email: '' });
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "There was a problem submitting your information. Please try again.",
        variant: "destructive",
      });
      console.error('Lead submission error:', error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email) {
      toast({
        title: "Required Fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    submitLead.mutate(formData);
  };

  return (
    <section className="py-20 bg-maroon-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Get Exclusive Access to Off-Market Properties & Insider Investment Deals
        </h2>
        <p className="text-xl text-maroon-100 mb-12">
          Join our property list today to receive regular updates on the best deals — from single-family rentals to cash-flowing multi-family investments.
        </p>

        {/* Lead Capture Form */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto border border-maroon-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Input
                  type="text"
                  placeholder="First Name *"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              <div>
                <Input
                  type="text"
                  placeholder="Last Name *"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <Input
                type="tel"
                placeholder="Phone *"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Email *"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
              />
            </div>
            <Button
              type="submit"
              disabled={submitLead.isPending}
              className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-4 px-8 text-lg font-semibold transition-colors duration-200 border-2 border-maroon-500 hover:border-maroon-600 shadow-lg hover:shadow-xl"
            >
              {submitLead.isPending ? "Submitting..." : "I'm Ready to Build Wealth & Receive the Property List!"}
            </Button>
          </form>
          
          <p className="text-sm text-gray-600 mt-4">
            These deals move fast and rarely hit the open market. Register now to secure your priority access and never miss another high-profit opportunity!
          </p>
        </div>
      </div>
    </section>
  );
}
