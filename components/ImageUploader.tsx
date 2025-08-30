import React, { useState, useCallback, useRef } from 'react';
import { ImageFile } from '../types';
import { UploadIcon, TrashIcon, PersonIcon, ShirtIcon } from './Icons';

interface ImageUploaderProps {
  id: string;
  title: string;
  onImageUpload: (file: ImageFile | null) => void;
  isLoading?: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ id, title, onImageUpload, isLoading = false }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        onImageUpload({ base64: base64String, mimeType: file.type });
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDragEvents = (e: React.DragEvent<HTMLLabelElement>, over: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(over);
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    handleDragEvents(e, false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  }, [handleFileChange]);

  const handleRemoveImage = useCallback(() => {
    setImagePreview(null);
    onImageUpload(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }, [onImageUpload]);

  const UploaderIcon = title === 'Your Photo' ? PersonIcon : ShirtIcon;

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold text-gray-600 mb-2">{title}</h3>
      <div className="w-full aspect-square">
        {!imagePreview ? (
          <label
            htmlFor={id}
            onDragEnter={(e) => handleDragEvents(e, true)}
            onDragLeave={(e) => handleDragEvents(e, false)}
            onDragOver={(e) => handleDragEvents(e, true)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200
              ${isDragOver ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-2">
              <UploadIcon />
              <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
            </div>
            <input 
              id={id} 
              type="file" 
              className="hidden" 
              accept="image/*"
              ref={fileInputRef}
              onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
            />
          </label>
        ) : (
          <div className="relative w-full h-full group">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-lg shadow-md" />
            {isLoading && (
              <div className="absolute inset-0 rounded-lg overflow-hidden">
                <div className="shimmer-effect"></div>
              </div>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center rounded-lg">
              {!isLoading && (
                <button
                  onClick={handleRemoveImage}
                  className="p-2 bg-white text-red-500 rounded-full opacity-0 group-hover:opacity-100 transform group-hover:scale-110 transition-all duration-300 shadow-lg hover:bg-red-50"
                  aria-label="Remove image"
                >
                  <TrashIcon />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};