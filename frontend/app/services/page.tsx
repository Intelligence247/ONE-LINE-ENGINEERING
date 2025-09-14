import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Zap, Cog, Car, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Electrical Engineering',
      shortDescription: 'System design, installation, maintenance and electrical consulting services.',
      fullDescription: 'Comprehensive electrical engineering solutions including system design, installation, maintenance, and consulting. We handle everything from residential wiring to complex industrial electrical systems.',
      features: [
        'Electrical system design and planning',
        'Installation and commissioning',
        'Preventive maintenance programs',
        'Electrical safety audits',
        'Power distribution systems',
        'Control panel design and fabrication'
      ],
      image: 'service-electrical.webp',
      keywords: 'industrial electrical panel and wiring Lagos'
    },
    {
      icon: <Cog className="h-12 w-12" />,
      title: 'Component Manufacturing',
      shortDescription: 'Fabrication & assembly of quality electrical parts and components.',
      fullDescription: 'Custom fabrication and assembly of electrical components, parts, and systems. We use modern manufacturing techniques to deliver high-quality products that meet industry standards.',
      features: [
        'Custom component fabrication',
        'Metal working and machining',
        'Assembly and testing',
        'Quality control and inspection',
        'Prototype development',
        'Bulk manufacturing services'
      ],
      image: 'service-manufacturing.webp',
      keywords: 'metal fabrication parts assembly workshop Lagos'
    },
    {
      icon: <Car className="h-12 w-12" />,
      title: 'Automotive Components',
      shortDescription: 'Supply & custom parts for cars, motorcycles, and commercial vehicles.',
      fullDescription: 'Specialized in automotive parts supply and custom fabrication for cars, motorcycles, and commercial vehicles. We provide both OEM and aftermarket solutions.',
      features: [
        'OEM and aftermarket parts',
        'Custom automotive fabrication',
        'Engine components and accessories',
        'Electrical automotive systems',
        'Commercial vehicle parts',
        'Motorcycle components and accessories'
      ],
      image: 'service-automotive.webp',
      keywords: 'automotive spare parts closeup Lagos'
    },
    {
      icon: <Truck className="h-12 w-12" />,
      title: 'Trading & Logistics',
      shortDescription: 'Procurement, import/export & commodity trading services.',
      fullDescription: 'Comprehensive trading and logistics services including procurement, import/export operations, and commodity trading. We help businesses source quality materials and products efficiently.',
      features: [
        'Import and export services',
        'Commodity trading',
        'Procurement and sourcing',
        'Supply chain management',
        'Logistics coordination',
        'Quality assurance and inspection'
      ],
      image: 'service-trading.webp',
      keywords: 'logistics and trading services Lagos'
    },
  ];

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="bg-white shadow-smSoft sticky top-0 z-50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 text-primary-500 hover:text-primary-700 transition-colors duration-200">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <Link href="/" className="font-bold text-lg text-neutral-900">
              ONE LINE ENGINEERING
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 lg:py-24">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full mb-6">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Professional Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
              Our <span className="text-primary-500">Services</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed">
              Comprehensive electrical engineering, manufacturing, and trading solutions 
              designed to meet your business needs across Lagos and Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-500 text-white p-4 rounded-xl">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
                      {service.title}
                    </h2>
                  </div>
                  
                  <p className="text-lg text-neutral-600 leading-relaxed">
                    {service.fullDescription}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-neutral-900">Key Features:</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                          <span className="text-neutral-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link href="/#contact" className="inline-flex items-center space-x-2 bg-primary-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-all duration-200">
                    <span>Get Quote for {service.title}</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="bg-white rounded-xl shadow-card overflow-hidden">
                    <Image 
                      src={
                        index === 0 ? '/industrial-electrical.png' :
                        index === 1 ? '/metallic.png' :
                        index === 2 ? '/automotive.png' :
                        '/logistics.png'
                      }
                      alt={service.keywords}
                      width={500}
                      height={400}
                      className="w-full h-80 object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Why Choose <span className="text-primary-500">ONE LINE ENGINEERING</span>?
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              We combine technical expertise, quality materials, and professional service 
              to deliver exceptional results for every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary-500 text-white p-4 rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">CAC Certified</h3>
              <p className="text-neutral-600">Fully registered and compliant with Nigerian business regulations (RC: 8586598).</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-500 text-white p-4 rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Expert Team</h3>
              <p className="text-neutral-600">Experienced professionals led by Director Mr. Adam Yusuf Abdullahi.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary-500 text-white p-4 rounded-xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Cog className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Quality Focus</h3>
              <p className="text-neutral-600">Commitment to delivering high-quality solutions that meet industry standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-500">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your project requirements and get a customized quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="bg-white text-primary-500 px-8 py-4 rounded-lg font-medium hover:bg-neutral-50 transition-all duration-200">
              Request Quote
            </Link>
            <Link href="/about" className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-primary-500 transition-all duration-200">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}