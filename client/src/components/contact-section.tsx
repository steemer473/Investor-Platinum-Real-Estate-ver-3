import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitContact = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest('POST', '/api/contacts', data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your inquiry. Our team will contact you within 24 hours to schedule your strategy session.",
      });
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      queryClient.invalidateQueries({ queryKey: ['/api/contacts'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again or call us directly.",
        variant: "destructive",
      });
      console.error('Contact submission error:', error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      toast({
        title: "Required Fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    submitContact.mutate(formData);
  };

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
          {/* Contact Form */}
          <div className="bg-maroon-50 rounded-2xl p-8 border border-maroon-200">
            <h3 className="font-playfair text-2xl font-semibold text-gray-900 mb-6">Get in Touch</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <Label htmlFor="service">Service Interest</Label>
                <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                  <SelectTrigger className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent">
                    <SelectValue placeholder="Select Service Interest" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1031-exchange">1031 Exchange Advisory</SelectItem>
                    <SelectItem value="property-sales">Property Sales</SelectItem>
                    <SelectItem value="investment-buying">Investment Buying</SelectItem>
                    <SelectItem value="portfolio-strategy">Portfolio Strategy</SelectItem>
                    <SelectItem value="property-management">Property Management</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="message">Tell us about your investment goals</Label>
                <Textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-transparent"
                />
              </div>
              
              <Button
                type="submit"
                disabled={submitContact.isPending}
                className="w-full bg-maroon-500 hover:bg-maroon-600 text-white py-4 px-6 font-semibold transition-colors duration-200 border-2 border-maroon-500 hover:border-maroon-600 shadow-lg hover:shadow-xl"
              >
                {submitContact.isPending ? "Sending..." : "Schedule My Strategy Session"}
              </Button>
            </form>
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
