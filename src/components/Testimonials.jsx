import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card, CardContent } from './ui/card';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef();
  const titleRef = useRef();
  const carouselRef = useRef();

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
        }
      });

      // Carousel animation
      gsap.set(carouselRef.current, { opacity: 0, y: 100 });
      gsap.to(carouselRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: carouselRef.current,
          start: "top 85%",
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(0, 255, 209, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 255, 209, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(0, 255, 209, 0.05) 0%, transparent 30%)
          `
        }}></div>
      </div>

      <div className="dark-content-container relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="display-large text-white mb-6">
            Client Reviews
          </h2>
          <p className="body-large text-white/85 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their DreamMobile experience.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div ref={carouselRef} className="max-w-4xl mx-auto">
          <Card className="bg-white/5 backdrop-blur-sm border border-white/10 relative overflow-hidden">
            <CardContent className="p-8 md:p-12">
              {/* Quote Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 bg-brand-primary/20 rounded-full flex items-center justify-center">
                  <Quote className="w-8 h-8 text-brand-primary" />
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="text-center space-y-6">
                {/* Stars */}
                <div className="flex justify-center space-x-1">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-primary fill-current" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="body-large text-white leading-relaxed italic">
                  "{currentTestimonial.content}"
                </blockquote>

                {/* Author Info */}
                <div className="space-y-2">
                  <div className="heading-3 text-white">{currentTestimonial.name}</div>
                  <div className="body-medium text-white/70">{currentTestimonial.role}</div>
                  <div className="text-sm text-brand-primary font-medium">
                    {currentTestimonial.vehicle}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-12">
                <button
                  onClick={goToPrevious}
                  className="w-12 h-12 bg-white/10 hover:bg-brand-primary/20 border border-white/20 hover:border-brand-primary/30 rounded-full flex items-center justify-center transition-all duration-300 group"
                >
                  <ChevronLeft className="w-5 h-5 text-white group-hover:text-brand-primary transition-colors duration-300" />
                </button>

                {/* Dots */}
                <div className="flex space-x-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentIndex 
                          ? 'bg-brand-primary scale-125' 
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={goToNext}
                  className="w-12 h-12 bg-white/10 hover:bg-brand-primary/20 border border-white/20 hover:border-brand-primary/30 rounded-full flex items-center justify-center transition-all duration-300 group"
                >
                  <ChevronRight className="w-5 h-5 text-white group-hover:text-brand-primary transition-colors duration-300" />
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <p className="body-medium text-white/70 mb-6">
              Ready to join our satisfied customers?
            </p>
            <button 
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Your Service Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;