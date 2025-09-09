import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="dark-content-container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="dream-logo">
              <span className="logo-text text-2xl">DreamMobile</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Premium mobile car detailing services bringing luxury automotive care directly to your location. Professional, reliable, and passionate about perfection.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-brand-primary/20 border border-white/20 hover:border-brand-primary/30 rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <Instagram className="w-4 h-4 text-white group-hover:text-brand-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-brand-primary/20 border border-white/20 hover:border-brand-primary/30 rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <Facebook className="w-4 h-4 text-white group-hover:text-brand-primary" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 hover:bg-brand-primary/20 border border-white/20 hover:border-brand-primary/30 rounded-full flex items-center justify-center transition-all duration-300 group"
              >
                <Twitter className="w-4 h-4 text-white group-hover:text-brand-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-3 text-white mb-6">Quick Links</h4>
            <div className="space-y-3">
              <button 
                onClick={() => scrollToSection('home')}
                className="block text-white/70 hover:text-brand-primary transition-colors duration-300"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-white/70 hover:text-brand-primary transition-colors duration-300"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="block text-white/70 hover:text-brand-primary transition-colors duration-300"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block text-white/70 hover:text-brand-primary transition-colors duration-300"
              >
                Reviews
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-white/70 hover:text-brand-primary transition-colors duration-300"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="heading-3 text-white mb-6">Services</h4>
            <div className="space-y-3 text-white/70">
              <div>Premium Car Detailing</div>
              <div>Ceramic Coating</div>
              <div>Paint Correction</div>
              <div>Interior Deep Clean</div>
              <div>Truck & SUV Care</div>
              <div>Marine Detailing</div>
              <div>Fleet Services</div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="heading-3 text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span className="text-white/70">{contactInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span className="text-white/70">{contactInfo.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                <span className="text-white/70">{contactInfo.address}</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded">
              <div className="text-sm text-white/80 mb-2">Business Hours</div>
              <div className="text-sm text-white/70">{contactInfo.hours}</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-white/70 text-sm">
            © 2024 DreamMobile Car Detailing. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-white/70 hover:text-brand-primary transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-brand-primary transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="text-white/70 hover:text-brand-primary transition-colors duration-300">
              Warranty
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;