import React from 'react';
import { Card } from './ui/card';
import { 
  Building, 
  Award, 
  Users, 
  Clock,
  CheckCircle,
  Star
} from 'lucide-react';

const stats = [
  {
    icon: Users,
    number: "500+",
    label: "Professionals Supported"
  },
  {
    icon: Award,
    number: "95%",
    label: "Success Rate"
  },
  {
    icon: Building,
    number: "50+",
    label: "Top Companies"
  },
  {
    icon: Clock,
    number: "24/7",
    label: "Support Available"
  }
];

const highlights = [
  "Team members from FAANG and top-tier companies",
  "Hands-on experience across all major IT domains",
  "Proven track record with 500+ successful placements",
  "Confidential and professional support approach",
  "Real-world project assistance and mentoring",
  "Interview coaching with actual industry scenarios"
];

const AboutSection = () => {
  return (
    <section id="about" className="dark-container py-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="display-large text-white">
                  Trusted by IT Professionals Worldwide
                </h2>
                <p className="body-large text-gray-300">
                  Our team consists of seasoned professionals who have worked at industry giants 
                  including Google, Microsoft, Amazon, and other leading service-based and 
                  product-based companies.
                </p>
                <p className="body-medium text-gray-400">
                  We understand the challenges of modern IT roles and provide comprehensive 
                  support that goes beyond basic assistance - we're your partners in professional growth.
                </p>
              </div>
              
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-[#00FFD1] mt-1 flex-shrink-0" />
                    <span className="body-medium text-gray-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Content - Stats Grid */}
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <Card 
                      key={index}
                      className="p-6 bg-black/40 border border-white/10 text-center group hover:border-[#00FFD1]/30 transition-all duration-300"
                    >
                      <div className="space-y-4">
                        <IconComponent 
                          size={40} 
                          className="text-[#00FFD1] mx-auto group-hover:scale-110 transition-transform duration-300" 
                        />
                        <div className="space-y-2">
                          <div className="display-medium text-white">{stat.number}</div>
                          <div className="body-small text-gray-400">{stat.label}</div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
              
              <Card className="p-6 bg-gradient-to-r from-[#00FFD1]/10 to-transparent border border-[#00FFD1]/20">
                <div className="flex items-start gap-4">
                  <Star size={32} className="text-[#00FFD1] flex-shrink-0" />
                  <div className="space-y-2">
                    <h3 className="heading-3 text-white">Why Choose Us?</h3>
                    <p className="body-small text-gray-300">
                      We don't just provide support - we build long-term partnerships. 
                      Our expertise spans the entire software development lifecycle, 
                      from coding to deployment, ensuring comprehensive assistance.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;