'use client';

import Link from 'next/link';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl">ONE LINE ENGINEERING</span>
            </Link>
            <p className="text-neutral-400 leading-relaxed mb-4">
              Professional electrical engineering, manufacturing, and trading services 
              across Lagos and Nigeria. CAC-certified and committed to quality.
            </p>
            <div className="text-sm text-neutral-500">
              <p>RC: 8586598 • TIN: 33323328-0001</p>
              <p>Director: Mr. Adam Yusuf Abdullahi</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Home
                </button>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Services
                </Link>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-primary-500 mt-1 flex-shrink-0" />
                <div className="text-sm text-neutral-400 leading-relaxed">
                  NO.4, OBOKUN AVENUE,<br />
                  QUODU BERGER,<br />
                  LAGOS STATE, NIGERIA
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-500" />
                <a href="tel:+2348147193351" className="text-sm text-neutral-400 hover:text-white transition-colors duration-200">
                  +234 814 719 3351
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-500" />
                <a href="mailto:onelineengineering4@gmail.com" className="text-sm text-neutral-400 hover:text-white transition-colors duration-200">
                  onelineengineering4@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="text-center md:text-left">
            <p className="text-sm text-neutral-400">
              © {currentYear} ONE LINE ENGINEERING LTD — RC 8586598 • NO.4 Obokun Avenue, Quodu Berger, Lagos.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;