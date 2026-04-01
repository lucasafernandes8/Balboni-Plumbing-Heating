import React from 'react';
import { Icons } from './Icons';
import { BUSINESS_INFO } from '../constants';

export const ContactForm: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="text-2xl font-bold text-blue-950 mb-2">Request Service</h3>
      <p className="text-gray-600 mb-6">Fill out the form below and we'll get back to you fast.</p>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
            <input 
              type="tel" 
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
              placeholder="Your Phone Number"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Service Needed</label>
          <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all appearance-none bg-white">
            <option>Plumbing Repair</option>
            <option>Boiler / Heating Service</option>
            <option>Water Heater</option>
            <option>Leak Detection</option>
            <option>Other / Emergency</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Message</label>
          <textarea 
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
            placeholder="Tell us about your plumbing or heating issue..."
          ></textarea>
        </div>
        
        <button 
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center"
        >
          Send Request
          <Icons.ChevronRight className="w-5 h-5 ml-2" />
        </button>
        
        <p className="text-center text-xs text-gray-500 mt-4">
          By submitting, you agree to be contacted by {BUSINESS_INFO.name}.
        </p>
      </form>
    </div>
  );
};
