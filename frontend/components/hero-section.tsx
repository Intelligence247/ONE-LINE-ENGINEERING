'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="bg-gradient-to-br from-primary-50 to-white py-16 lg:py-24">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Trust Badge */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-2 bg-success/10 text-success px-3 py-1 rounded-full">
                <CheckCircle2 className="h-4 w-4" />
                <span className="font-medium">CAC Certified</span>
              </div>
              <span className="text-neutral-500">RC 8586598</span>
              <span className="text-neutral-500">TIN: 33323328-0001</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
                Professional{' '}
                <span className="text-primary-500">Electrical Engineering</span>{' '}
                & Manufacturing
              </h1>
              <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
                Design, fabrication and supply of quality electrical components, 
                automotive parts, and procurement services across Lagos & Nigeria.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary flex items-center justify-center space-x-2 text-base"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-secondary flex items-center justify-center space-x-2 text-base"
              >
                <span>Contact Us</span>
              </button>
            </div>

            {/* Trust Line */}
            <div className="pt-8 border-t border-neutral-200">
              <p className="text-sm text-neutral-500 font-medium">
                Trusted by businesses across Lagos • Founded 2025 • Director: Mr. Adam Yusuf Abdullahi
              </p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative bg-white rounded-xl shadow-card overflow-hidden">
              <Image 
                src="/heroimg.avif" 
                alt="Professional electrical engineering and manufacturing services" 
                width={500} 
                height={400} 
                className="w-full h-80 object-cover"
              />
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-accent-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
              Lagos Based
            </div>
            <div className="absolute -bottom-4 -left-4 bg-success text-white px-4 py-2 rounded-lg text-sm font-medium">
              CAC Certified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;