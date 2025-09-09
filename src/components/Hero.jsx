import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/button';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';
import { heroData, companyStats } from '../data/mock';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef();
  const logoRef = useRef();
  const carRef = useRef();
  const contentRef = useRef();
  const statsRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo shine animation
      gsap.set(logoRef.current, { opacity: 0, y: -50 });
      gsap.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.3
      });

      // Logo shine effect
      gsap.to(logoRef.current.querySelector('.logo-shine'), {
        x: '200%',
        duration: 2,
        ease: "power2.inOut",
        repeat: -1,
        repeatDelay: 3
      });

      // Car reveal animation
      gsap.set(carRef.current, { opacity: 0, scale: 1.2, y: 100 });
      gsap.to(carRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 2,
        ease: "power3.out",
        delay: 0.8
      });

      // Content animation
      gsap.set(contentRef.current.children, { opacity: 0, y: 50 });
      gsap.to(contentRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 1.2
      });

      // Stats animation
      gsap.set(statsRef.current.children, { opacity: 0, y: 30 });
      gsap.to(statsRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 1.8
      });

      // Parallax effect for car
      gsap.to(carRef.current, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen bg-black overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0.1) 2px),
            repeating-linear-gradient(-90deg, transparent, transparent 1px, rgba(255, 255, 255, 0.1) 1px, rgba(255, 255, 255, 0.1) 2px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="dark-content-container grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Section */}
          <div ref={contentRef} className="space-y-8">
            {/* Animated Logo */}
            <div ref={logoRef} className="relative overflow-hidden">
              <h1 className="display-huge text-white mb-4 relative">
                {heroData.title}
                <div className="logo-shine absolute inset-0 bg-gradient-to-r from-transparent via-brand-primary/30 to-transparent -translate-x-full"></div>
              </h1>
              <h2 className="heading-1 text-brand-primary mb-6">{heroData.subtitle}</h2>
            </div>

            <p className="body-large text-white/85 leading-relaxed max-w-lg">
              {heroData.description}
            </p>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 text-white/70">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-brand-primary fill-current" />
                <span className="text-sm">5.0 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-brand-primary" />
                <span className="text-sm">Insured & Bonded</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-brand-primary" />
                <span className="text-sm">Same Day Service</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                className="btn-primary group"
                onClick={scrollToContact}
              >
                {heroData.ctaText}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                className="btn-secondary"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Services
              </Button>
            </div>
          </div>

          {/* Car Image Section */}
          <div className="relative">
            <div ref={carRef} className="relative">
              <img 
                src={heroData.heroImage}
                alt="Luxury car detailing"
                className="w-full h-auto rounded-lg shadow-2xl"
                style={{
                  filter: 'brightness(0.9) contrast(1.1) saturate(1.2)'
                }}
              />
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-brand-primary/20 via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm border-t border-white/10">
        <div className="dark-content-container py-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-brand-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;