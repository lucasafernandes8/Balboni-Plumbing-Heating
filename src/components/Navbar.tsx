import React, { useState, useEffect } from 'react';
import { Icons } from './Icons';
import { BUSINESS_INFO } from '../constants';

interface NavbarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Service Area', id: 'service-area' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tighter leading-none ${isScrolled || currentPage !== 'home' ? 'text-blue-900' : 'text-white'}`}>
                BALBONI
              </span>
              <span className={`text-xs font-semibold tracking-widest ${isScrolled || currentPage !== 'home' ? 'text-red-600' : 'text-red-400'}`}>
                PLUMBING & HEATING
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setPage(link.id)}
                className={`text-sm font-medium transition-colors hover:text-red-500 ${
                  currentPage === link.id 
                    ? (isScrolled || currentPage !== 'home' ? 'text-red-600' : 'text-red-400') 
                    : (isScrolled || currentPage !== 'home' ? 'text-red-600' : 'text-white')
                }`}
              >
                {link.name}
              </button>
            ))}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-red-600 text-white px-5 py-2 rounded-md text-sm font-bold flex items-center hover:bg-red-700 transition-colors"
            >
              <Icons.Phone className="w-4 h-4 mr-2" />
              {BUSINESS_INFO.phone}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isScrolled || currentPage !== 'home' ? 'text-gray-700' : 'text-white'} p-2`}
            >
              {isOpen ? <Icons.X /> : <Icons.Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-gray-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setPage(link.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-4 text-base font-semibold border-b border-gray-50 ${
                  currentPage === link.id ? 'text-red-600' : 'text-gray-800'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center w-full bg-red-600 text-white px-4 py-4 rounded-md font-bold text-lg"
              >
                <Icons.Phone className="w-5 h-5 mr-3" />
                CALL NOW: {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
