import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Slider } from './ui/slider';
import { beforeAfterData } from '../data/mock';

gsap.registerPlugin(ScrollTrigger);

const BeforeAfter = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderValue, setSliderValue] = useState([50]);
  const sectionRef = useRef();
  const titleRef = useRef();
  const sliderRef = useRef();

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

      // Slider animation
      gsap.set(sliderRef.current, { opacity: 0, scale: 0.9 });
      gsap.to(sliderRef.current, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sliderRef.current,
          start: "top 85%",
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentData = beforeAfterData[currentSlide];

  return (
    <section id="gallery" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 24%, rgba(0, 255, 209, 0.1) 25%, rgba(0, 255, 209, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 255, 209, 0.1) 75%, rgba(0, 255, 209, 0.1) 76%, transparent 77%)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="dark-content-container relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="display-large text-white mb-6">
            Transformation Gallery
          </h2>
          <p className="body-large text-white/85 max-w-3xl mx-auto">
            See the incredible transformations we achieve. Drag the slider to reveal the dramatic before and after results of our professional detailing services.
          </p>
        </div>

        {/* Before/After Slider */}
        <div ref={sliderRef} className="max-w-4xl mx-auto">
          <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden">
            
            {/* Image Container */}
            <div className="relative aspect-video overflow-hidden">
              {/* Before Image */}
              <img 
                src={currentData.beforeImage}
                alt="Before detailing"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* After Image with Clip Path */}
              <div 
                className="absolute inset-0 transition-all duration-300 ease-out"
                style={{
                  clipPath: `inset(0 ${100 - sliderValue[0]}% 0 0)`
                }}
              >
                <img 
                  src={currentData.afterImage}
                  alt="After detailing"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Slider Line */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-brand-primary shadow-lg transition-all duration-300 ease-out z-10"
                style={{ left: `${sliderValue[0]}%` }}
              >
                {/* Slider Handle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-brand-primary rounded-full border-2 border-black shadow-lg flex items-center justify-center cursor-grab active:cursor-grabbing">
                  <div className="w-1 h-4 bg-black rounded-full"></div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded text-white text-sm font-medium">
                BEFORE
              </div>
              <div className="absolute top-4 right-4 bg-brand-primary/90 backdrop-blur-sm px-3 py-1 rounded text-black text-sm font-medium">
                AFTER
              </div>
            </div>

            {/* Slider Control */}
            <div className="p-6">
              <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                max={100}
                min={0}
                step={1}
                className="slider-custom"
              />
              
              <div className="mt-4 text-center">
                <h3 className="heading-3 text-white mb-2">{currentData.title}</h3>
                <p className="body-medium text-white/70">{currentData.description}</p>
              </div>
            </div>
          </div>

          {/* Slide Navigation */}
          <div className="flex justify-center mt-8 space-x-4">
            {beforeAfterData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-brand-primary scale-125' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Action Button */}
          <div className="text-center mt-12">
            <button 
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Experience This Transformation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;