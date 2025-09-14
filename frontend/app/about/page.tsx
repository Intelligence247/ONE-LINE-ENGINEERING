import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Award, Calendar, MapPin, User, CheckCircle2, Target, Eye, Users } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    {
      icon: <Award className="h-8 w-8" />,
      label: 'RC Number',
      value: '8586598',
      description: 'CAC Certified'
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      label: 'Founded',
      value: '2025',
      description: 'Newly Established'
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      label: 'Location',
      value: 'Lagos',
      description: 'Nigeria Based'
    },
    {
      icon: <User className="h-8 w-8" />,
      label: 'Leadership',
      value: 'Experienced',
      description: 'Professional Team'
    },
  ];

  const values = [
    {
      icon: <CheckCircle2 className="h-6 w-6" />,
      title: 'Quality Assurance',
      description: 'We maintain the highest standards in all our engineering and manufacturing processes.'
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: 'Customer Focus',
      description: 'Our clients\' success is our priority. We deliver solutions that exceed expectations.'
    },
    {
      icon: <Eye className="h-6 w-6" />,
      title: 'Innovation',
      description: 'We embrace modern technologies and innovative approaches to solve complex challenges.'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Collaboration',
      description: 'We work closely with our clients to understand their needs and deliver tailored solutions.'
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
              <span className="font-medium">CAC Certified Company</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
              About <span className="text-primary-500">ONE LINE ENGINEERING</span>
            </h1>
            <p className="text-xl text-neutral-600 leading-relaxed">
              A trusted partner in electrical engineering, manufacturing, and trading solutions 
              across Lagos and Nigeria, committed to excellence and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-500 text-white p-4 rounded-xl w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-1">{stat.value}</h3>
                <p className="text-lg font-medium text-neutral-700 mb-1">{stat.label}</p>
                <p className="text-sm text-neutral-500">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">
                  Our Story & Mission
                </h2>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  ONE LINE ENGINEERING LTD was founded in 2025 with a clear vision: to provide 
                  exceptional electrical engineering, manufacturing, and trading services that 
                  drive business success across Nigeria.
                </p>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  Under the experienced leadership of Director Mr. Adam Yusuf Abdullahi, we 
                  combine technical expertise with innovative solutions to meet the evolving 
                  needs of our clients in various industries.
                </p>
                <p className="text-lg text-neutral-600 leading-relaxed">
                  As a CAC-certified company (RC: 8586598), we maintain the highest standards 
                  of professionalism and compliance, ensuring our clients receive reliable, 
                  quality services they can trust.
                </p>
              </div>

              {/* Business Info Card */}
              <div className="bg-white p-6 rounded-xl shadow-card">
                <h3 className="font-bold text-neutral-900 mb-4">Company Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-neutral-500">Registration Number</p>
                    <p className="font-semibold text-neutral-900">RC 8586598</p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Tax Identification</p>
                    <p className="font-semibold text-neutral-900">TIN: 33323328-0001</p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Director</p>
                    <p className="font-semibold text-neutral-900">Mr. Adam Yusuf Abdullahi</p>
                  </div>
                  <div>
                    <p className="text-neutral-500">Founded</p>
                    <p className="font-semibold text-neutral-900">2025</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Image */}
            <div className="relative">
              <div className="bg-white rounded-xl shadow-card overflow-hidden">
                <Image 
                  src="/team.png" 
                  alt="Modern engineering office Lagos Nigeria professional team" 
                  width={500} 
                  height={400} 
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Core <span className="text-primary-500">Values</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape our commitment to excellence 
              in electrical engineering and manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-neutral-50 rounded-xl">
                <div className="bg-primary-500 text-white p-3 rounded-lg flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">{value.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-500">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help with your electrical engineering and manufacturing needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="bg-white text-primary-500 px-8 py-4 rounded-lg font-medium hover:bg-neutral-50 transition-all duration-200">
              Get a Quote
            </Link>
            <Link href="/services" className="border-2 border-white text-white px-8 py-4 rounded-lg font-medium hover:bg-white hover:text-primary-500 transition-all duration-200">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}