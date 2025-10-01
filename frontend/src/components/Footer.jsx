import React from 'react';
import { 
  Mail, 
  Shield, 
  Users, 
  Code,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    "Backend Development",
    "Frontend Development", 
    "Cloud Technologies",
    "Data Science & AI",
    "DevOps & Infrastructure",
    "Mobile Development"
  ];

  const company = [
    "About Us",
    "Our Team", 
    "Success Stories",
    "FAQ",
    "Interview Prep",
    "Contact"
  ];

  return (
    <footer className="dark-container border-t border-white/10">
      <div className="dark-full-container py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="space-y-6">
              <h3 className="heading-2 text-white">ITSupport Pro</h3>
              <p className="body-small text-gray-400 leading-relaxed">
                Empowering IT professionals with expert job support and interview preparation. 
                Your success in the competitive tech landscape is our priority.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-[#00FFD1]" />
                  <span>Confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-[#00FFD1]" />
                  <span>Expert Team</span>
                </div>
              </div>
            </div>
            
            {/* Services */}
            <div className="space-y-6">
              <h4 className="heading-3 text-white">Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href="#services" 
                      className="body-small text-gray-400 hover:text-[#00FFD1] transition-colors"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Company */}
            <div className="space-y-6">
              <h4 className="heading-3 text-white">Company</h4>
              <ul className="space-y-3">
                {company.map((item, index) => (
                  <li key={index}>
                    <a 
                      href={
                        item === "Contact" ? "#contact" : 
                        item === "About Us" ? "#about" : 
                        item === "FAQ" ? "#faq" : 
                        "#"
                      } 
                      className="body-small text-gray-400 hover:text-[#00FFD1] transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact */}
            <div className="space-y-6">
              <h4 className="heading-3 text-white">Get In Touch</h4>
              <div className="space-y-4">
                <a 
                  href="mailto:bvk9863@gmail.com"
                  className="flex items-center gap-3 body-small text-gray-400 hover:text-[#00FFD1] transition-colors group"
                >
                  <Mail size={16} className="group-hover:scale-110 transition-transform" />
                  bvk9863@gmail.com
                </a>
                <div className="flex items-center gap-3 body-small text-gray-400">
                  <Code size={16} className="text-[#00FFD1]" />
                  All IT Fields Supported
                </div>
              </div>
              
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded hover:border-[#00FFD1]/30 transition-all duration-300 text-gray-300 hover:text-white group"
              >
                <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
                Back to Top
              </button>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="body-small text-gray-500">
                © 2025 ITSupport Pro. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span>Professional IT Support Services</span>
                <span>•</span>
                <span>Trusted by 500+ Professionals</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;