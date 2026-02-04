import { AnalysisResult } from '@/types/analysis';
import { analyzeContent as geminiAnalyze } from './gemini-service';
import { analyzeText as mockAnalyze } from './mock-ai-service';

// Use Gemini AI for production, fallback to mock if no API key
export async function analyzeContent(
  text: string,
  sourceType: 'text' | 'youtube' | 'pdf' | 'image' = 'text'
): Promise<AnalysisResult> {
  // Check if Gemini API key is available
  if (process.env.GEMINI_API_KEY) {
    try {
      return await geminiAnalyze(text, sourceType);
    } catch (error) {
      console.error('Gemini API error, falling back to mock:', error);
      // Fallback to mock if Gemini fails
      return mockAnalyze(text);
    }
  }

  // Use mock service if no API key
  console.log('No GEMINI_API_KEY found, using mock service');
  return mockAnalyze(text);
}
