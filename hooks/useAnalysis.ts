'use client';

import { useState } from 'react';
import { AnalysisState, AnalysisResult } from '@/types/analysis';
import { InputMethod } from '@/types/input';

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    step: 'input',
    inputMethod: null,
    extractedText: null,
    analysisResult: null,
    error: null,
    isLoading: false,
  });

  const setInputMethod = (method: InputMethod) => {
    setState((prev) => ({ ...prev, inputMethod: method, error: null }));
  };

  const extractText = async (method: InputMethod, data: any): Promise<string> => {
    setState((prev) => ({ ...prev, step: 'extracting', isLoading: true, error: null }));

    try {
      let extractedText = '';

      switch (method) {
        case 'text':
          extractedText = data; // Text is already extracted
          break;

        case 'youtube':
          const youtubeResponse = await fetch('/api/extract-youtube', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: data }),
          });
          const youtubeResult = await youtubeResponse.json();
          if (!youtubeResult.success) {
            throw new Error(youtubeResult.error);
          }
          extractedText = youtubeResult.text;
          break;

        case 'pdf':
          const pdfFormData = new FormData();
          pdfFormData.append('file', data);
          const pdfResponse = await fetch('/api/extract-pdf', {
            method: 'POST',
            body: pdfFormData,
          });
          const pdfResult = await pdfResponse.json();
          if (!pdfResult.success) {
            throw new Error(pdfResult.error);
          }
          extractedText = pdfResult.text;
          break;

        case 'image':
          const imageFormData = new FormData();
          imageFormData.append('file', data);
          const imageResponse = await fetch('/api/extract-image', {
            method: 'POST',
            body: imageFormData,
          });
          const imageResult = await imageResponse.json();
          if (!imageResult.success) {
            throw new Error(imageResult.error);
          }
          extractedText = imageResult.text;
          break;
      }

      setState((prev) => ({ ...prev, extractedText, isLoading: false }));
      return extractedText;
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.message || 'Failed to extract text',
        isLoading: false,
        step: 'input',
      }));
      throw error;
    }
  };

  const analyzeContent = async (textToAnalyze?: string) => {
    const text = textToAnalyze || state.extractedText;

    if (!text) {
      throw new Error('No text to analyze');
    }

    setState((prev) => ({ ...prev, step: 'analyzing', isLoading: true, error: null }));

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: text,
          source_type: state.inputMethod,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error);
      }

      setState((prev) => ({
        ...prev,
        analysisResult: result.data,
        step: 'results',
        isLoading: false,
      }));

      return result.data;
    } catch (error: any) {
      setState((prev) => ({
        ...prev,
        error: error.message || 'Failed to analyze content',
        isLoading: false,
        step: 'input',
      }));
      throw error;
    }
  };

  const handleSubmit = async (method: InputMethod, data: any) => {
    try {
      // Extract text first
      const extractedText = await extractText(method, data);

      // Then analyze it with the extracted text
      await analyzeContent(extractedText);
    } catch (error: any) {
      console.error('Analysis flow error:', error);
      // Error already handled in extractText or analyzeContent
    }
  };

  const reset = () => {
    setState({
      step: 'input',
      inputMethod: null,
      extractedText: null,
      analysisResult: null,
      error: null,
      isLoading: false,
    });
  };

  return {
    state,
    setInputMethod,
    handleSubmit,
    reset,
  };
}
