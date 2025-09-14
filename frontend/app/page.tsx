import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Zap, Cog, Car, Truck, Award, Calendar, MapPin, User } from 'lucide-react';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesPreview />
      <AboutPreview />
      <ContactSection />
      <Footer />
    </main>
  );
}

// Services Preview Component
function ServicesPreview() {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Electrical Engineering',
      description: 'System design, installation, maintenance and electrical consulting services.'
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: 'Component Manufacturing',
      description: 'Fabrication & assembly of quality electrical parts and components.'
    },
    {
      icon: <Car className="h-8 w-8" />,
      title: 'Automotive Components',
      description: 'Supply & custom parts for cars, motorcycles, and commercial vehicles.'
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Trading & Logistics',
      description: 'Procurement, import/export & commodity trading services.'
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Our <span className="text-primary-500">Services</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto mb-8">
            Comprehensive electrical engineering and manufacturing solutions 
            tailored to meet your business needs across Lagos and Nigeria.
          </p>
          <Link href="/services" className="inline-flex items-center space-x-2 text-primary-500 hover:text-primary-700 font-medium transition-colors duration-200">
            <span>View All Services</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card group hover:scale-105 transition-all duration-200">
              <div className="bg-primary-500 text-white p-4 rounded-lg w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-primary-700 transition-colors duration-200">
                {service.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-neutral-900">
                  {service.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// About Preview Component
function AboutPreview() {
  const stats = [
    {
      icon: <Award className="h-6 w-6" />,
      label: 'RC Number',
      value: '8586598'
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      label: 'Founded',
      value: '2025'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: 'Lagos Based',
      value: 'Nigeria'
    },
    {
      icon: <User className="h-6 w-6" />,
      label: 'Director',
      value: 'Mr. Adam Y. Abdullahi'
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-neutral-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900">
                About <span className="text-primary-500">ONE LINE ENGINEERING</span>
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                ONE LINE ENGINEERING LTD is a CAC-certified company founded in 2025, 
                specializing in electrical engineering, component fabrication, and trading. 
                We are committed to delivering quality solutions across Lagos and Nigeria.
              </p>
              <Link href="/about" className="inline-flex items-center space-x-2 text-primary-500 hover:text-primary-700 font-medium transition-colors duration-200">
                <span>Learn More About Us</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-primary-500 text-white p-2 rounded-lg">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm text-neutral-500">{stat.label}</p>
                    <p className="font-bold text-neutral-900">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="card">
              <div className="rounded-lg overflow-hidden">
                <Image 
                  src="/engr-group.png" 
                  alt="ONE LINE ENGINEERING team of engineers working at electrical substation" 
                  width={500} 
                  height={400} 
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}