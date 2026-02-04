// Analysis result types

export interface CharacterDialogue {
  character: 'owl' | 'fox';
  dialogue: string;
  type: 'observation' | 'concern' | 'correction' | 'insight' | 'encouragement';
}

export interface DetectedBias {
  type: 'gender' | 'racial' | 'cultural' | 'political' | 'emotional' | 'confirmation' | 'stereotypical' | 'generalization';
  description: string;
  example_text: string;
  why_problematic: string;
}

export interface AnalysisResult {
  detected_bias_summary: string;
  explanation_in_simple_language: string;
  ethical_perspective: string;
  suggested_balanced_view: string;
  tone_level: 1 | 2 | 3 | 4 | 5;
  // New story-based fields
  story_narrative?: string;
  character_dialogues?: CharacterDialogue[];
  detected_biases?: DetectedBias[];
  educational_note?: string;
}

export interface AnalysisRequest {
  text: string;
  source_type: 'text' | 'youtube' | 'pdf' | 'image';
}

export interface AnalysisResponse {
  success: boolean;
  data?: AnalysisResult;
  error?: string;
}

// Analysis state types
export type AnalysisStep = 'input' | 'extracting' | 'analyzing' | 'results';

export interface AnalysisState {
  step: AnalysisStep;
  inputMethod: 'text' | 'youtube' | 'pdf' | 'image' | null;
  extractedText: string | null;
  analysisResult: AnalysisResult | null;
  error: string | null;
  isLoading: boolean;
}
