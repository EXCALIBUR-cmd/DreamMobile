import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Phone, Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
import { contactInfo } from '../data/mock';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    vehicleType: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const sectionRef = useRef();
  const titleRef = useRef();
  const formRef = useRef();
  const infoRef = useRef();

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

      // Form and info animation
      gsap.set([formRef.current, infoRef.current], { opacity: 0, y: 100 });
      gsap.to([formRef.current, infoRef.current], {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleInputChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        vehicleType: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, transparent 79px, rgba(0, 255, 209, 0.1) 81px, rgba(0, 255, 209, 0.1) 82px, transparent 84px),
            linear-gradient(0deg, transparent 79px, rgba(0, 255, 209, 0.1) 81px, rgba(0, 255, 209, 0.1) 82px, transparent 84px)
          `,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      <div className="dark-content-container relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="display-large text-white mb-6">
            Book Your Service
          </h2>
          <p className="body-large text-white/85 max-w-3xl mx-auto">
            Ready to transform your vehicle? Get in touch with us today for a personalized quote and schedule your premium detailing service.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card ref={formRef} className="bg-white/5 backdrop-blur-sm border border-white/10">
            <CardContent className="p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-brand-primary"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-brand-primary"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-brand-primary"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Vehicle Type *
                      </label>
                      <Select onValueChange={(value) => handleInputChange('vehicleType', value)}>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="Select vehicle type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="car">Car/Sedan</SelectItem>
                          <SelectItem value="suv">SUV</SelectItem>
                          <SelectItem value="truck">Truck</SelectItem>
                          <SelectItem value="motorcycle">Motorcycle</SelectItem>
                          <SelectItem value="boat">Boat/Yacht</SelectItem>
                          <SelectItem value="rv">RV</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Service Required *
                    </label>
                    <Select onValueChange={(value) => handleInputChange('service', value)}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic Wash & Wax</SelectItem>
                        <SelectItem value="premium">Premium Detailing</SelectItem>
                        <SelectItem value="ceramic">Ceramic Coating</SelectItem>
                        <SelectItem value="paint-correction">Paint Correction</SelectItem>
                        <SelectItem value="interior">Interior Deep Clean</SelectItem>
                        <SelectItem value="custom">Custom Package</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Additional Details
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-brand-primary resize-none"
                      placeholder="Tell us about your vehicle's condition, specific needs, or preferred appointment time..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="btn-primary w-full">
                    Request Quote & Schedule Service
                  </Button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-brand-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="heading-2 text-white mb-4">Thank You!</h3>
                  <p className="body-medium text-white/80">
                    Your request has been submitted successfully. We'll contact you within 24 hours to confirm your appointment and provide a detailed quote.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div ref={infoRef} className="space-y-8">
            <Card className="bg-white/5 backdrop-blur-sm border border-white/10">
              <CardContent className="p-8">
                <h3 className="heading-2 text-white mb-6">Get In Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Phone</div>
                      <div className="text-white/70">{contactInfo.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Email</div>
                      <div className="text-white/70">{contactInfo.email}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Service Area</div>
                      <div className="text-white/70">{contactInfo.address}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-brand-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-brand-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-white mb-1">Hours</div>
                      <div className="text-white/70">{contactInfo.hours}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-brand-primary/10 backdrop-blur-sm border border-brand-primary/20">
              <CardContent className="p-6">
                <h4 className="heading-3 text-white mb-3">Emergency Services</h4>
                <p className="text-white/80 text-sm mb-4">
                  Need urgent detailing for an important event? We offer same-day emergency services for special occasions.
                </p>
                <Button variant="outline" className="btn-secondary text-sm">
                  Call for Emergency Service
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;