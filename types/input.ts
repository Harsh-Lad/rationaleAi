// Input method types

export type InputMethod = 'text' | 'youtube' | 'pdf' | 'image';

export interface ExtractResponse {
  success: boolean;
  text: string;
  error?: string;
  metadata?: {
    video_title?: string;
    duration?: string;
    page_count?: number;
    confidence?: number;
  };
}

export interface YouTubeExtractRequest {
  url: string;
}

export interface TextInputData {
  text: string;
}
