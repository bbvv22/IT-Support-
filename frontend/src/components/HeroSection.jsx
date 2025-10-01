import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Shield, Users, Code } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="dark-container min-h-screen flex items-center pt-20">
      <div className="dark-full-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="display-huge text-white leading-tight">
                  Professional IT Job Support & Interview Excellence
                </h1>
                <p className="body-large text-gray-300 max-w-lg">
                  Empowering IT professionals with expert job support and interview preparation. 
                  Our experienced team from top MNCs ensures your success in the competitive tech landscape.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-[#00FFD1]" />
                  <span>Confidential Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-[#00FFD1]" />
                  <span>Expert Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code size={16} className="text-[#00FFD1]" />
                  <span>All IT Fields</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={scrollToContact}
                  className="btn-primary group"
                >
                  Start Your Journey
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                  className="btn-secondary"
                >
                  Explore Services
                </Button>
              </div>
            </div>
            
            {/* Right Content - 3D Animation */}
            <div className="relative hidden lg:block">
              <div className="w-full h-[700px] relative overflow-visible">
                <Spline 
                  scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;