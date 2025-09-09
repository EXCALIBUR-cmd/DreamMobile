import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Calendar, ArrowRight } from 'lucide-react';

const StickyBookButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past hero section
      const heroHeight = window.innerHeight;
      setIsVisible(window.scrollY > heroHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={scrollToContact}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`
          btn-primary shadow-2xl transition-all duration-500 ease-out transform
          ${isHovered ? 'scale-110 shadow-brand-primary/25' : 'scale-100'}
          hover:shadow-xl group
        `}
        size="lg"
      >
        <Calendar className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
        Book Service
        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
      </Button>

      {/* Pulse animation */}
      <div className="absolute inset-0 rounded-none bg-brand-primary opacity-75 animate-ping"></div>
    </div>
  );
};

export default StickyBookButton;