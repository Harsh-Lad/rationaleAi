'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface YouTubeInputProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

export function YouTubeInput({ onSubmit, isLoading = false }: YouTubeInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateYouTubeUrl = (input: string): boolean => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    return youtubeRegex.test(input);
  };

  const handleSubmit = () => {
    if (!validateYouTubeUrl(url)) {
      setError('Please enter a valid YouTube URL');
      return;
    }
    setError('');
    onSubmit(url);
  };

  return (
    <Card>
      <div className="space-y-4">
        <div>
          <label htmlFor="youtube-url" className="block text-lg font-display font-medium text-gray-700 mb-2">
            YouTube Video URL
          </label>
          <input
            id="youtube-url"
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError('');
            }}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:outline-none font-body"
          />
          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
          <p className="text-sm text-gray-500 mt-2">
            We'll extract the video transcript and analyze it for bias.
          </p>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={url.trim().length === 0 || isLoading}
          isLoading={isLoading}
          className="w-full"
        >
          Extract & Analyze
        </Button>
      </div>
    </Card>
  );
}
