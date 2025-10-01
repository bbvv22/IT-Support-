import React from 'react';
import { Card } from './ui/card';
import { 
  Database, 
  Monitor, 
  Cloud, 
  BarChart3, 
  GitBranch, 
  Smartphone,
  Shield,
  Brain,
  Code2,
  Users
} from 'lucide-react';

const services = [
  {
    icon: Users,
    title: "Job Performance Support",
    description: "On-the-job guidance for tasks and deliverables • Daily standup preparation and reporting • Code reviews and pair programming support • Production incident troubleshooting and runbook guidance • Architecture & system design coaching for your project • Communication and stakeholder management tips",
    technologies: ["Available Worldwide", "All Time Zones", "Real-time Support", "Confidential"]
  },
  {
    icon: Brain,
    title: "Interview Support Services",
    description: "Complete interview preparation and live support • Mock interview sessions with industry experts • Technical question practice and system design coaching • Behavioral interview training • Real-time interview assistance • Post-interview feedback and improvement strategies",
    technologies: ["Live Support", "Mock Sessions", "Technical Prep", "Behavioral Coaching"]
  },
  {
    icon: Code2,
    title: "Backend Development",
    description: "Java, Python, .NET, Node.js, PHP support with hands-on expertise from senior developers.",
    technologies: ["Java", "Python", ".NET", "Node.js", "PHP"]
  },
  {
    icon: Monitor,
    title: "Frontend Development", 
    description: "React, Angular, Vue.js, JavaScript frameworks with modern UI/UX practices.",
    technologies: ["React", "Angular", "Vue.js", "TypeScript"]
  },
  {
    icon: Cloud,
    title: "Cloud Technologies",
    description: "AWS, Azure, GCP deployment, DevOps, and cloud architecture guidance.",
    technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"]
  },
  {
    icon: BarChart3,
    title: "Data Science & Analytics",
    description: "Python data analysis, machine learning, AI implementations, and statistical modeling.",
    technologies: ["Python", "R", "SQL", "Machine Learning", "AI"]
  },
  {
    icon: GitBranch,
    title: "DevOps & Infrastructure",
    description: "CI/CD pipelines, automation, monitoring, and infrastructure as code.",
    technologies: ["Jenkins", "Docker", "Terraform", "Ansible"]
  },
  {
    icon: Database,
    title: "Database Management",
    description: "SQL, NoSQL, database optimization, and data architecture design.",
    technologies: ["MySQL", "MongoDB", "PostgreSQL", "Redis"]
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Security implementations, penetration testing, and compliance guidance.",
    technologies: ["Security Audit", "Penetration Testing", "Compliance"]
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="dark-container py-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="display-large text-white">
              Comprehensive IT Support Services
            </h2>
            <p className="body-large text-gray-300 max-w-3xl mx-auto">
              From job support to interview preparation, we cover all major IT domains 
              with experienced professionals from top-tier companies.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={index}
                  className="p-6 bg-black/40 border border-white/10 hover:border-[#00FFD1]/30 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <IconComponent 
                        size={32} 
                        className="text-[#00FFD1] group-hover:scale-110 transition-transform duration-300" 
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="heading-3 text-white group-hover:text-[#00FFD1] transition-colors">
                        {service.title}
                      </h3>
                      <p className="body-small text-gray-400">
                        {service.description}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;