import React from 'react';
import { clsx } from 'clsx';
import { AnalysisStep } from '@/types/analysis';

interface ProgressIndicatorProps {
  currentStep: AnalysisStep;
}

const steps = [
  { id: 'input', label: 'Upload', icon: '📤' },
  { id: 'analyzing', label: 'Thinking', icon: '🤔' },
  { id: 'results', label: 'Results', icon: '✨' },
] as const;

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const getStepStatus = (stepId: string) => {
    const stepOrder = ['input', 'extracting', 'analyzing', 'results'];
    const currentIndex = stepOrder.indexOf(currentStep);
    const stepIndex = stepOrder.indexOf(stepId);

    if (stepId === 'analyzing' && currentStep === 'extracting') {
      return 'current';
    }

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  };

  return (
    <div className="flex items-center justify-center gap-4 py-8">
      {steps.map((step, index) => {
        const status = getStepStatus(step.id);
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={clsx(
                  'w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all duration-300',
                  {
                    'bg-primary-500 text-white shadow-card scale-110': status === 'current',
                    'bg-green-500 text-white': status === 'completed',
                    'bg-gray-200 text-gray-400': status === 'pending',
                  }
                )}
              >
                {status === 'current' && (
                  <div className="absolute w-16 h-16 rounded-full bg-primary-400 animate-ping opacity-75"></div>
                )}
                {status === 'completed' ? '✓' : step.icon}
              </div>
              <span
                className={clsx('text-sm font-display font-medium', {
                  'text-primary-600': status === 'current',
                  'text-green-600': status === 'completed',
                  'text-gray-400': status === 'pending',
                })}
              >
                {step.label}
              </span>
            </div>

            {!isLast && (
              <div
                className={clsx('h-1 w-16 rounded-full transition-colors duration-300', {
                  'bg-green-500': status === 'completed',
                  'bg-gray-200': status !== 'completed',
                })}
              ></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
