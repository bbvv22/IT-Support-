import React, { useState } from 'react';
import { Card } from './ui/card';
import { 
  ChevronDown, 
  ChevronUp,
  HelpCircle,
  DollarSign,
  Clock,
  Users,
  Settings
} from 'lucide-react';

const faqs = [
  {
    icon: Settings,
    question: "What IT fields do you cover in your services?",
    answer: "We provide comprehensive support across all major IT domains including Backend Development (Java, Python, .NET, Node.js), Frontend Development (React, Angular, Vue.js), Cloud Technologies (AWS, Azure, GCP), Data Science & AI, DevOps & Infrastructure, Mobile Development, Database Management, and Cybersecurity. Our team has hands-on experience from top MNCs in both service-based and product-based companies."
  },
  {
    icon: Users,
    question: "How does Job Performance Support work?",
    answer: "Our Job Performance Support includes: • On-the-job guidance for tasks and deliverables • Daily standup preparation and reporting assistance • Code reviews and pair programming support • Production incident troubleshooting and runbook guidance • Architecture & system design coaching for your specific projects • Communication and stakeholder management tips. We're available worldwide across all time zones to provide real-time support when you need it most."
  },
  {
    icon: Clock,
    question: "How long does a typical engagement take?",
    answer: "Engagement duration varies based on your specific needs and project requirements. Job Support can range from a few weeks for specific project assistance to several months for comprehensive role support. Interview Support typically includes 1-2 weeks of intensive preparation with mock sessions, technical practice, and behavioral coaching. We customize the timeline to match your goals and deadlines."
  },
  {
    icon: HelpCircle,
    question: "Do you support both entry-level and senior professionals?",
    answer: "Absolutely! We support IT professionals at all career levels. For entry-level professionals, we provide foundational guidance, mentoring, and confidence building. For senior professionals, we offer advanced technical consultation, architecture reviews, leadership coaching, and complex problem-solving support. Our team includes experts from FAANG and top-tier companies who can match your experience level."
  },
  {
    icon: DollarSign,
    question: "What is the engagement model and pricing?",
    answer: "Our pricing depends on the specific role, project complexity, and individual requirements, making each engagement unique. However, we pride ourselves on offering the most affordable rates in the industry without compromising on quality. We provide flexible engagement models including hourly support, project-based assistance, and monthly retainers. Contact us for a personalized quote tailored to your specific needs and budget."
  }
];

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="dark-container py-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="display-large text-white">
              Frequently Asked Questions
            </h2>
            <p className="body-large text-gray-300 max-w-3xl mx-auto">
              Find answers about our Interview Support and Job Performance Support services.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => {
              const IconComponent = faq.icon;
              const isOpen = openFAQ === index;
              
              return (
                <Card 
                  key={index}
                  className="bg-black/40 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-6 text-left flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <IconComponent 
                        size={24} 
                        className="text-[#00FFD1] group-hover:scale-110 transition-transform duration-300" 
                      />
                      <h3 className="heading-3 text-white group-hover:text-[#00FFD1] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    
                    {isOpen ? (
                      <ChevronUp size={24} className="text-[#00FFD1] transition-transform duration-300" />
                    ) : (
                      <ChevronDown size={24} className="text-gray-400 group-hover:text-[#00FFD1] transition-colors duration-300" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6">
                      <div className="pl-10 border-l-2 border-[#00FFD1]/20">
                        <p className="body-medium text-gray-300 leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Card className="p-6 bg-gradient-to-r from-[#00FFD1]/10 to-transparent border border-[#00FFD1]/20 max-w-2xl mx-auto">
              <div className="space-y-4">
                <h3 className="heading-3 text-white">Still have questions?</h3>
                <p className="body-small text-gray-300">
                  Our team is here to help you succeed. Contact us for personalized guidance and support.
                </p>
                <a 
                  href="mailto:bvk9863@gmail.com"
                  className="inline-flex items-center gap-2 text-[#00FFD1] hover:text-white transition-colors body-medium font-semibold"
                >
                  bvk9863@gmail.com
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;