'use client';

import React, { useState, useEffect } from 'react';

interface DialogueBubbleProps {
  text: string;
  isTyping?: boolean;
  typingSpeed?: number;
  onTypingComplete?: () => void;
}

export function DialogueBubble({
  text,
  isTyping = false,
  typingSpeed = 30,
  onTypingComplete,
}: DialogueBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isTyping) {
      setDisplayedText(text);
      return;
    }

    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, typingSpeed);

      return () => clearTimeout(timeout);
    } else if (currentIndex === text.length && onTypingComplete) {
      onTypingComplete();
    }
  }, [currentIndex, text, isTyping, typingSpeed, onTypingComplete]);

  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  return (
    <div className="relative bg-white rounded-3xl shadow-card p-6 max-w-2xl">
      {/* Speech bubble tail */}
      <div className="absolute -left-4 top-8 w-0 h-0 border-t-[16px] border-t-transparent border-r-[20px] border-r-white border-b-[16px] border-b-transparent"></div>

      <p className="text-explanation text-gray-700">
        {displayedText}
        {isTyping && currentIndex < text.length && (
          <span className="inline-block w-2 h-5 bg-primary-500 animate-pulse ml-1"></span>
        )}
      </p>
    </div>
  );
}
