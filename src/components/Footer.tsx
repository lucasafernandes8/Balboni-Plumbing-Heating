import React from 'react';
import { Icons } from './Icons';
import { BUSINESS_INFO, SERVICES } from '../constants';

export const Footer: React.FC<{ setPage: (page: string) => void }> = ({ setPage }) => {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter leading-none">BALBONI</span>
              <span className="text-sm font-semibold tracking-widest text-red-400">PLUMBING & HEATING</span>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Family-owned and operated since 1972. We provide honest, reliable plumbing and heating services to Wellesley and the MetroWest area.
            </p>
            <div className="flex space-x-4 pt-2">
              <div className="bg-white/10 p-2 rounded-full hover:bg-red-600 transition-colors cursor-pointer">
                <Icons.ShieldCheck className="w-5 h-5" />
              </div>
              <div className="bg-white/10 p-2 rounded-full hover:bg-red-600 transition-colors cursor-pointer">
                <Icons.CheckCircle className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              <li><button onClick={() => setPage('home')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">Home</button></li>
              <li><button onClick={() => setPage('services')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">Our Services</button></li>
              <li><button onClick={() => setPage('about')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">About Us</button></li>
              <li><button onClick={() => setPage('service-area')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">Service Area</button></li>
              <li><button onClick={() => setPage('gallery')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">Gallery</button></li>
              <li><button onClick={() => setPage('contact')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">Contact Us</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Our Specialties</h3>
            <ul className="space-y-3">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <button onClick={() => setPage('services')} className="text-blue-100 hover:text-red-400 transition-colors text-sm">
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-2">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Icons.Phone className="w-5 h-5 mr-3 text-red-400 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-blue-100 hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-start">
                <Icons.MapPin className="w-5 h-5 mr-3 text-red-400 flex-shrink-0" />
                <span className="text-blue-100">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-start">
                <Icons.CheckCircle className="w-5 h-5 mr-3 text-red-400 flex-shrink-0" />
                <span className="text-blue-100">Licensed & Insured</span>
              </li>
              <li className="flex items-start">
                <Icons.ShieldCheck className="w-5 h-5 mr-3 text-red-400 flex-shrink-0" />
                <span className="text-blue-100">Family Owned & Operated</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-blue-300">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
