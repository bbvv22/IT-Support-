import React from 'react';
import { Button } from './ui/button';

const Header = () => {
  return (
    <header className="dark-header">
      <div className="dark-logo-container">
        <h1 className="text-2xl font-semibold text-white">ITSupport Pro</h1>
      </div>
      
      <nav className="dark-nav hidden md:flex">
        <a href="#services" className="dark-nav-link">Services</a>
        <a href="#about" className="dark-nav-link">About</a>
        <a href="#faq" className="dark-nav-link">FAQ</a>
        <a href="#contact" className="dark-nav-link">Contact</a>
      </nav>
      
      <div className="flex items-center gap-4">
        <Button 
          className="btn-secondary hidden sm:inline-flex"
          onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
        >
          Get Started
        </Button>
      </div>
    </header>
  );
};

export default Header;