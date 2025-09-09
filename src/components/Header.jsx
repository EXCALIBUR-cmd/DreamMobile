import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-md border-b border-white/20 shadow-lg shadow-black/50' 
        : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="dark-content-container flex items-center justify-between h-20">
        {/* Animated Logo */}
        <div className="flex items-center">
          <div className="dream-logo group cursor-pointer transform transition-all duration-300 hover:scale-105">
            <span className="logo-text relative overflow-hidden">
              DreamMobile
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('home')}
            className="nav-link-animated relative overflow-hidden group"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-primary">Home</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></div>
          </button>
          <button 
            onClick={() => scrollToSection('services')}
            className="nav-link-animated relative overflow-hidden group"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-primary">Services</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></div>
          </button>
          <button 
            onClick={() => scrollToSection('gallery')}
            className="nav-link-animated relative overflow-hidden group"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-primary">Gallery</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></div>
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')}
            className="nav-link-animated relative overflow-hidden group"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-primary">Reviews</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></div>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="nav-link-animated relative overflow-hidden group"
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-primary">Contact</span>
            <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full"></div>
          </button>
        </nav>

        {/* Contact Info & CTA */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-4 text-white/70 animate-fade-in">
            <div className="flex items-center space-x-2 transform transition-all duration-300 hover:scale-105 hover:text-brand-primary">
              <Phone size={16} className="transition-transform duration-300 hover:rotate-12" />
              <span className="text-sm">(555) 123-DREAM</span>
            </div>
          </div>
          <Button 
            className="btn-primary transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-brand-primary/25 relative overflow-hidden group"
            onClick={() => scrollToSection('contact')}
          >
            <span className="relative z-10">Book Service</span>
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/0 via-brand-primary/20 to-brand-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </Button>
        </div>

        {/* Animated Mobile Menu Button */}
        <button
          className="md:hidden relative w-8 h-8 text-white hover:text-brand-primary transition-all duration-300 transform hover:scale-110"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Menu 
              className={`w-6 h-6 transition-all duration-300 ${
                isMenuOpen ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'
              }`} 
            />
            <X 
              className={`w-6 h-6 absolute transition-all duration-300 ${
                isMenuOpen ? 'rotate-0 opacity-100' : 'rotate-180 opacity-0'
              }`} 
            />
          </div>
        </button>
      </div>

      {/* Animated Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 ease-out overflow-hidden ${
        isMenuOpen 
          ? 'max-h-96 opacity-100 translate-y-0' 
          : 'max-h-0 opacity-0 -translate-y-4'
      }`}>
        <div className="bg-black/95 backdrop-blur-md border-t border-white/10">
          <nav className="flex flex-col space-y-2 p-6">
            {[
              { name: 'Home', id: 'home' },
              { name: 'Services', id: 'services' },
              { name: 'Gallery', id: 'gallery' },
              { name: 'Reviews', id: 'testimonials' },
              { name: 'Contact', id: 'contact' }
            ].map((item, index) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="mobile-nav-item text-left text-white/70 hover:text-brand-primary transition-all duration-300 py-2 transform hover:translate-x-2 relative group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="relative z-10">{item.name}</span>
                <div className="absolute left-0 top-0 w-1 h-full bg-brand-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>
              </button>
            ))}
            <div className="pt-4 border-t border-white/10 animate-slide-up">
              <Button 
                className="btn-primary w-full transform transition-all duration-300 hover:scale-105"
                onClick={() => scrollToSection('contact')}
              >
                Book Service
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;