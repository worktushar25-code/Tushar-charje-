
import React from 'react';
import { DownloadIcon, ImageIcon } from './Icons';

interface GeneratedImageProps {
  imageSrc: string | null;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageSrc }) => {
  if (!imageSrc) {
    return (
      <div className="flex flex-col items-center justify-center text-center text-gray-400 h-full p-8">
        <ImageIcon />
        <h3 className="mt-4 text-xl font-semibold text-gray-600">Your new look will appear here</h3>
        <p className="mt-1 text-sm">Upload your photos and click the generate button to start.</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="w-full max-w-lg aspect-square relative group">
        <img src={imageSrc} alt="Generated virtual try-on" className="w-full h-full object-contain rounded-lg shadow-xl" />
      </div>
      <a
        href={imageSrc}
        download="virtual-try-on.png"
        className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      >
        <DownloadIcon />
        Download Image
      </a>
    </div>
  );
};
