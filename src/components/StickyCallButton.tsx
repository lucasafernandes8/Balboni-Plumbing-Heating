import React from 'react';
import { Icons } from './Icons';
import { BUSINESS_INFO } from '../constants';

export const StickyCallButton: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full z-50 p-4 bg-white/80 backdrop-blur-md border-t border-gray-200">
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex items-center justify-center w-full bg-red-600 text-white py-4 rounded-xl font-bold text-lg shadow-2xl active:scale-95 transition-transform"
      >
        <Icons.Phone className="w-6 h-6 mr-3 animate-pulse" />
        CALL NOW: {BUSINESS_INFO.phone}
      </a>
    </div>
  );
};
