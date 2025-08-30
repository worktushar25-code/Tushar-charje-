import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Header } from './components/Header';
import { GeneratedImage } from './components/GeneratedImage';
import { Spinner } from './components/Spinner';
import { generateVirtualTryOnImage } from './services/geminiService';
import { ImageFile } from './types';
import { ArrowRightIcon, SparklesIcon, PencilIcon } from './components/Icons';

export default function App() {
  const [personImage, setPersonImage] = useState<ImageFile | null>(null);
  const [outfitImage, setOutfitImage] = useState<ImageFile | null>(null);
  const [additionalPrompt, setAdditionalPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (!personImage || !outfitImage) {
      setError('Please upload both an image of a person and an outfit.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateVirtualTryOnImage(personImage, outfitImage, additionalPrompt);
      if (result) {
        setGeneratedImage(`data:image/png;base64,${result}`);
      } else {
        setError('Could not generate an image. The model may not have returned an image.');
      }
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [personImage, outfitImage, additionalPrompt]);
  
  const isButtonDisabled = !personImage || !outfitImage || isLoading;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        
        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md shadow-sm" role="alert">
                <p className="font-bold">Error</p>
                <p>{error}</p>
            </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Input Section */}
          <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
             <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">Upload Your Images</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader 
                id="person-uploader"
                title="Your Photo"
                onImageUpload={setPersonImage} 
                isLoading={isLoading}
              />
              <ImageUploader 
                id="outfit-uploader"
                title="Outfit Photo"
                onImageUpload={setOutfitImage}
                isLoading={isLoading}
              />
            </div>

            <div className="mt-6">
              <label htmlFor="additional-prompt" className="flex items-center gap-2 text-lg font-semibold text-gray-600 mb-2">
                <PencilIcon />
                Additional Instructions (Optional)
              </label>
              <textarea
                id="additional-prompt"
                value={additionalPrompt}
                onChange={(e) => setAdditionalPrompt(e.target.value)}
                rows={3}
                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                placeholder="e.g., change the color to blue, add a hat..."
              />
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={handleGenerateClick}
                disabled={isButtonDisabled}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white rounded-full shadow-lg transition-all duration-300 ease-in-out
                  ${isButtonDisabled 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:scale-105'}`}
              >
                <SparklesIcon />
                {isLoading ? 'Generating...' : 'Virtual Try-On'}
                <ArrowRightIcon />
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="w-full bg-white p-6 rounded-2xl shadow-lg border border-gray-200 min-h-[400px] flex items-center justify-center">
            {isLoading ? (
              <Spinner />
            ) : (
              <GeneratedImage imageSrc={generatedImage} />
            )}
          </div>
        </div>
      </main>
       <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Gemini. Images are for illustrative purposes only.</p>
      </footer>
    </div>
  );
}