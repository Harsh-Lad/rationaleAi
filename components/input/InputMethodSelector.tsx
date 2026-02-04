'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { InputMethod } from '@/types/input';
import { clsx } from 'clsx';

interface InputMethodSelectorProps {
  selectedMethod: InputMethod | null;
  onSelect: (method: InputMethod) => void;
}

const inputMethods = [
  { id: 'text' as const, label: 'Text', icon: '📝', description: 'Paste or type text' },
  { id: 'youtube' as const, label: 'YouTube', icon: '🎥', description: 'Video link' },
  { id: 'pdf' as const, label: 'PDF', icon: '📄', description: 'Upload document' },
  { id: 'image' as const, label: 'Image', icon: '🖼️', description: 'Upload image' },
];

export function InputMethodSelector({ selectedMethod, onSelect }: InputMethodSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {inputMethods.map((method) => (
        <button
          key={method.id}
          onClick={() => onSelect(method.id)}
          className={clsx(
            'p-6 rounded-2xl border-2 transition-all duration-200 hover:shadow-lg',
            selectedMethod === method.id
              ? 'border-primary-500 bg-primary-50 shadow-card'
              : 'border-gray-200 bg-white hover:border-primary-300'
          )}
        >
          <div className="text-4xl mb-2">{method.icon}</div>
          <h3 className="font-display font-semibold text-gray-800 mb-1">{method.label}</h3>
          <p className="text-sm text-gray-500">{method.description}</p>
        </button>
      ))}
    </div>
  );
}
