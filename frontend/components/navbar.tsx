'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Zap } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-smSoft sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary-500 p-2 rounded-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-lg text-neutral-900">
                ONE LINE ENGINEERING
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-neutral-700 hover:text-primary-500 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Home
              </button>
              <Link
                href="/about"
                className="text-neutral-700 hover:text-primary-500 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-neutral-700 hover:text-primary-500 px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Services
              </Link>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary text-sm"
              >
                Get Quote
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-700 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-neutral-200">
              <button
                onClick={() => scrollToSection('home')}
                className="text-neutral-700 hover:text-primary-500 block px-3 py-2 text-base font-medium w-full text-left"
              >
                Home
              </button>
              <Link
                href="/about"
                className="text-neutral-700 hover:text-primary-500 block px-3 py-2 text-base font-medium w-full text-left"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-neutral-700 hover:text-primary-500 block px-3 py-2 text-base font-medium w-full text-left"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary text-base w-full mt-4"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;