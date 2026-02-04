import { getSubtitles } from 'youtube-caption-extractor';

export interface YouTubeExtractResult {
  text: string;
  video_title?: string;
  duration?: string;
}

export async function extractYouTubeTranscript(url: string): Promise<YouTubeExtractResult> {
  try {
    // Extract video ID from URL
    const videoId = extractVideoId(url);
    if (!videoId) {
      throw new Error('Invalid YouTube URL');
    }

    // Get captions (this returns an array of caption objects)
    const captions = await getSubtitles({ videoID: videoId, lang: 'en' });

    if (!captions || captions.length === 0) {
      throw new Error('No captions available for this video');
    }

    // Combine all caption text
    const text = captions.map((caption: any) => caption.text).join(' ');

    return {
      text,
      video_title: 'YouTube Video', // youtube-caption-extractor doesn't provide title
      duration: undefined,
    };
  } catch (error: any) {
    console.error('YouTube extraction error:', error);
    throw new Error(error.message || 'Failed to extract YouTube transcript');
  }
}

function extractVideoId(url: string): string | null {
  // Handle various YouTube URL formats
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
    /youtube\.com\/embed\/([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}
