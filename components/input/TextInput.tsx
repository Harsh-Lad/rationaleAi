'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

interface TextInputProps {
  onSubmit: (text: string) => void;
  isLoading?: boolean;
}

export function TextInput({ onSubmit, isLoading = false }: TextInputProps) {
  const [text, setText] = useState('');
  const maxLength = 5000;

  const handleSubmit = () => {
    if (text.trim().length > 0) {
      onSubmit(text.trim());
    }
  };

  return (
    <Card>
      <div className="space-y-4">
        <div>
          <label htmlFor="text-input" className="block text-lg font-display font-medium text-gray-700 mb-2">
            Paste or type your text
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste an article, essay, or any text you'd like to analyze..."
            className="w-full h-64 p-4 border-2 border-gray-200 rounded-2xl focus:border-primary-500 focus:outline-none resize-none font-body"
            maxLength={maxLength}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm text-gray-500">
              {text.length} / {maxLength} characters
            </span>
            {text.length > 0 && (
              <button
                onClick={() => setText('')}
                className="text-sm text-secondary-500 hover:text-secondary-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={text.trim().length === 0 || isLoading}
          isLoading={isLoading}
          className="w-full"
        >
          Analyze Text
        </Button>
      </div>
    </Card>
  );
}
