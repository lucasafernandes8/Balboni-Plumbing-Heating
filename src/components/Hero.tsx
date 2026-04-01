import React from 'react';
import { motion } from 'motion/react';
import { Icons } from './Icons';
import { BUSINESS_INFO } from '../constants';

export const Hero: React.FC<{ setPage: (page: string) => void }> = ({ setPage }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-blue-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" 
          alt="Plumbing background" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Icons.ShieldCheck className="w-3 h-3 mr-2" />
              Serving Wellesley Since 1970
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Trusted Wellesley Plumber – <span className="text-red-500">Fast, Reliable</span> Service You Can Count On
            </h1>
            
            <p className="text-xl text-blue-50 mb-10 leading-relaxed font-medium">
              Family-owned, Veteran-operated, and 100% local. We specialize in residential plumbing and expert boiler heating systems for Wellesley and MetroWest Boston.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                <Icons.Phone className="w-5 h-5 mr-3" />
                Call (781) 239-1170
              </a>
              <button
                onClick={() => setPage('contact')}
                className="flex items-center justify-center bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Request Service
                <Icons.ChevronRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="flex items-center text-white/90">
                <Icons.CheckCircle className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-sm font-semibold">Licensed & Insured</span>
              </div>
              <div className="flex items-center text-white/90">
                <Icons.CheckCircle className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-sm font-semibold">Veteran Owned</span>
              </div>
              <div className="flex items-center text-white/90">
                <Icons.CheckCircle className="w-5 h-5 text-red-500 mr-2" />
                <span className="text-sm font-semibold">50+ Years Legacy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
