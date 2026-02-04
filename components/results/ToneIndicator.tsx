import React from 'react';
import { clsx } from 'clsx';

interface ToneIndicatorProps {
  level: 1 | 2 | 3 | 4 | 5;
}

const toneLabels = {
  1: { label: 'Very Balanced', color: 'tone-1', emoji: '✨' },
  2: { label: 'Mostly Balanced', color: 'tone-2', emoji: '👍' },
  3: { label: 'Some Bias', color: 'tone-3', emoji: '⚖️' },
  4: { label: 'Noticeable Bias', color: 'tone-4', emoji: '⚠️' },
  5: { label: 'Strong Bias', color: 'tone-5', emoji: '🔴' },
};

export function ToneIndicator({ level }: ToneIndicatorProps) {
  const toneInfo = toneLabels[level];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-lg font-display font-medium text-gray-700">Bias Level</span>
        <span className="text-2xl">{toneInfo.emoji}</span>
      </div>

      {/* Visual meter */}
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((step) => (
          <div
            key={step}
            className={clsx(
              'flex-1 h-3 rounded-full transition-all duration-300',
              step <= level ? `bg-tone-${level}` : 'bg-gray-200'
            )}
            style={{
              backgroundColor: step <= level ? `var(--tw-tone-${level})` : undefined,
            }}
          ></div>
        ))}
      </div>

      <p className="text-center font-display font-semibold text-lg" style={{ color: `var(--tw-tone-${level})` }}>
        {toneInfo.label}
      </p>
    </div>
  );
}
