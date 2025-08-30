
import React from 'react';
import { WardrobeIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-center text-center">
        <WardrobeIcon />
        <div className="sm:ml-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            AI Virtual Try-On
          </h1>
          <p className="mt-1 text-gray-500">See yourself in any outfit instantly.</p>
        </div>
      </div>
    </header>
  );
};
