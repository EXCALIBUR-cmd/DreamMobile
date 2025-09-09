import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../data/mock';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef();
  const titleRef = useRef();
  const cardsRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.set(titleRef.current.children, { opacity: 0, y: 50 });
      gsap.to(titleRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 60%",
        }
      });

      // Cards animation with parallax
      gsap.set(cardsRef.current.children, { opacity: 0, y: 100 });
      gsap.to(cardsRef.current.children, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 85%",
          end: "bottom 60%",
        }
      });

      // Hover animations for cards
      if (cardsRef.current && cardsRef.current.children) {
        Array.from(cardsRef.current.children).forEach((card, index) => {
          const hoverTl = gsap.timeline({ paused: true });
          hoverTl.to(card, {
            y: -10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });

          card.addEventListener('mouseenter', () => hoverTl.play());
          card.addEventListener('mouseleave', () => hoverTl.reverse());
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(0, 255, 209, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(0, 255, 209, 0.1) 0%, transparent 50%)
          `
        }}></div>
      </div>

      <div className="dark-content-container relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="display-large text-white mb-6">
            Premium Services
          </h2>
          <p className="body-large text-white/85 max-w-3xl mx-auto">
            Professional detailing services for every type of vehicle. From luxury cars to heavy-duty trucks and marine vessels, we deliver exceptional results with premium products and expert techniques.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="bg-white/5 backdrop-blur-sm border border-white/10 hover:border-brand-primary/30 transition-all duration-500 overflow-hidden group">
              <div className="relative">
                <img 
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-brand-primary text-black px-3 py-1 rounded-none text-sm font-medium">
                    {service.category}
                  </span>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="heading-2 text-white mb-2">{service.title}</h3>
                  <p className="body-medium text-white/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-brand-primary flex-shrink-0" />
                      <span className="text-sm text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-brand-primary font-semibold">
                    {service.price}
                  </div>
                  <Button 
                    size="sm" 
                    className="btn-primary text-sm group"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="heading-1 text-white mb-4">
              Custom Packages Available
            </h3>
            <p className="body-medium text-white/80 mb-6">
              Need a custom detailing solution? We create tailored packages for fleet services, dealerships, and special events. Contact us for a personalized quote.
            </p>
            <Button 
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Custom Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;