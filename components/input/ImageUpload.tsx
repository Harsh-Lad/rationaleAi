'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';

interface ImageUploadProps {
  onSubmit: (file: File) => void;
  isLoading?: boolean;
}

export function ImageUpload({ onSubmit, isLoading = false }: ImageUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    if (rejectedFiles.length > 0) {
      setError('Please upload a valid image file (JPG, PNG, max 5MB)');
      return;
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setSelectedFile(file);
      setError('');

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
  });

  const handleSubmit = () => {
    if (selectedFile) {
      onSubmit(selectedFile);
    }
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setPreview(null);
  };

  return (
    <Card>
      <div className="space-y-4">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
            isDragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-primary-400'
          }`}
        >
          <input {...getInputProps()} />
          {preview ? (
            <div>
              <div className="relative w-full max-w-md mx-auto mb-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="rounded-lg max-h-64 mx-auto"
                />
              </div>
              <p className="text-lg font-display font-medium text-gray-800">
                {selectedFile?.name}
              </p>
              <button
                onClick={clearFile}
                className="text-sm text-secondary-500 hover:text-secondary-600 mt-2"
              >
                Remove image
              </button>
            </div>
          ) : (
            <div>
              <div className="text-6xl mb-4">🖼️</div>
              <p className="text-lg font-display font-medium text-gray-700">
                {isDragActive ? 'Drop your image here' : 'Drag & drop an image'}
              </p>
              <p className="text-sm text-gray-500 mt-2">or click to browse</p>
              <p className="text-xs text-gray-400 mt-1">JPG or PNG, max 5MB</p>
            </div>
          )}
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <p className="text-sm text-gray-500">
          We'll extract any visible text from the image using OCR technology.
        </p>

        <Button
          onClick={handleSubmit}
          disabled={!selectedFile || isLoading}
          isLoading={isLoading}
          className="w-full"
        >
          Extract & Analyze
        </Button>
      </div>
    </Card>
  );
}
