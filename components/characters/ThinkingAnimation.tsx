'use client';

import React from 'react';
import { Character } from './Character';
import { CharacterName } from '@/types/character';

interface ThinkingAnimationProps {
  character?: CharacterName;
  message?: string;
}

export function ThinkingAnimation({
  character = 'owl',
  message = "Let me think about this...",
}: ThinkingAnimationProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6">
      <Character character={character} state="thinking" size={180} />

      <div className="text-center">
        <p className="text-2xl font-display font-medium text-primary-600 mb-2">
          {message}
        </p>
        <div className="flex items-center justify-center gap-2">
          <span className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
          <span className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
          <span className="w-3 h-3 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
        </div>
      </div>
    </div>
  );
}
