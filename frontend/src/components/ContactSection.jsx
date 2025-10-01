import React from 'react';
import { Card } from './ui/card';
import { 
  Mail, 
  MessageSquare, 
  Clock,
  ArrowRight,
  Smartphone
} from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      detail: "bvk9863@gmail.com",
      description: "Get in touch for any inquiries"
    },
    {
      icon: Smartphone,
      title: "WhatsApp Contact",
      detail: "+447767974073",
      description: "For WhatsApp inquiries"
    },
    {
      icon: MessageSquare,
      title: "Quick Response",
      detail: "Within 2 hours",
      description: "We respond to all queries promptly"
    },
    {
      icon: Clock,
      title: "Availability",
      detail: "24/7 Support",
      description: "Round-the-clock assistance"
    }
  ];

  return (
    <section id="contact" className="dark-container py-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="display-large text-white">
              Ready to Accelerate Your IT Career?
            </h2>
            <p className="body-large text-gray-300 max-w-3xl mx-auto">
              Get in touch with our expert team to discuss your specific needs. 
              We're here to support your professional growth every step of the way.
            </p>
          </div>
          
          <div className="flex justify-center">
            {/* Left - Contact Info */}
            <div className="space-y-8">
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Card 
                      key={index}
                      className="p-6 bg-black/40 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-4">
                        <IconComponent 
                          size={32} 
                          className="text-[#00FFD1] group-hover:scale-110 transition-transform duration-300" 
                        />
                        <div className="space-y-2">
                          <h3 className="heading-3 text-white">{info.title}</h3>
                          <div className="body-medium text-[#00FFD1] font-semibold">{info.detail}</div>
                          <p className="body-small text-gray-400">{info.description}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
              
              <Card className="p-6 bg-gradient-to-r from-[#00FFD1]/10 to-transparent border border-[#00FFD1]/20">
                <div className="space-y-4">
                  <h3 className="heading-3 text-white">Direct Email Contact</h3>
                  <p className="body-small text-gray-300">
                    For immediate assistance, email us directly at:
                  </p>
                  <a 
                    href="mailto:bvk9863@gmail.com"
                    className="inline-flex items-center gap-2 text-[#00FFD1] hover:text-white transition-colors body-medium font-semibold"
                  >
                    bvk9863@gmail.com
                    <ArrowRight size={16} />
                  </a>
                </div>
              </Card>
            </div>
            
            {/* Right - Contact Form Removed */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
