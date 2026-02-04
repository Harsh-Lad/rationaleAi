'use client';

import React from 'react';
import Link from 'next/link';
import { useAnalysis } from '@/hooks/useAnalysis';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressIndicator } from '@/components/ui/ProgressIndicator';
import { InputMethodSelector } from '@/components/input/InputMethodSelector';
import { TextInput } from '@/components/input/TextInput';
import { YouTubeInput } from '@/components/input/YouTubeInput';
import { PDFUpload } from '@/components/input/PDFUpload';
import { ImageUpload } from '@/components/input/ImageUpload';
import { ThinkingAnimation } from '@/components/characters/ThinkingAnimation';
import { AnalysisResults } from '@/components/results/AnalysisResults';

export default function AnalyzePage() {
  const { state, setInputMethod, handleSubmit, reset } = useAnalysis();

  const renderInputComponent = () => {
    switch (state.inputMethod) {
      case 'text':
        return (
          <TextInput
            onSubmit={(text) => handleSubmit('text', text)}
            isLoading={state.isLoading}
          />
        );
      case 'youtube':
        return (
          <YouTubeInput
            onSubmit={(url) => handleSubmit('youtube', url)}
            isLoading={state.isLoading}
          />
        );
      case 'pdf':
        return (
          <PDFUpload
            onSubmit={(file) => handleSubmit('pdf', file)}
            isLoading={state.isLoading}
          />
        );
      case 'image':
        return (
          <ImageUpload
            onSubmit={(file) => handleSubmit('image', file)}
            isLoading={state.isLoading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-soft">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-display font-bold text-primary-600 cursor-pointer hover:text-primary-700">
              RationaleAI
            </h1>
          </Link>
          {state.step === 'results' && (
            <Button onClick={reset} variant="secondary">
              Analyze Another
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Progress Indicator */}
          {state.step !== 'input' && <ProgressIndicator currentStep={state.step} />}

          {/* Error Display */}
          {state.error && (
            <Card variant="highlighted" className="border-2 border-red-300 bg-red-50">
              <div className="flex items-center gap-3">
                <span className="text-3xl">⚠️</span>
                <div>
                  <h3 className="font-display font-semibold text-red-700">Something went wrong</h3>
                  <p className="text-red-600">{state.error}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Step: Input */}
          {state.step === 'input' && (
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-display font-bold text-gray-800">
                  What would you like to analyze?
                </h2>
                <p className="text-lg text-gray-600">
                  Choose a method below and upload or paste your content
                </p>
              </div>

              <InputMethodSelector
                selectedMethod={state.inputMethod}
                onSelect={setInputMethod}
              />

              {state.inputMethod && (
                <div className="mt-8">
                  {renderInputComponent()}
                </div>
              )}
            </div>
          )}

          {/* Step: Extracting or Analyzing */}
          {(state.step === 'extracting' || state.step === 'analyzing') && (
            <ThinkingAnimation
              character="owl"
              message={
                state.step === 'extracting'
                  ? "I'm reading your content..."
                  : "Now let me analyze it carefully..."
              }
            />
          )}

          {/* Step: Results */}
          {state.step === 'results' && state.analysisResult && (
            <div className="space-y-8">
              <AnalysisResults result={state.analysisResult} />

              <div className="text-center pt-8">
                <Button onClick={reset} variant="primary" className="px-8">
                  Analyze Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          <p>RationaleAI - Helping students understand bias and think critically</p>
        </div>
      </footer>
    </div>
  );
}
