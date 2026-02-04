import { NextRequest, NextResponse } from 'next/server';
import { extractYouTubeTranscript } from '@/lib/extractors/youtube-extractor';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { success: false, error: 'URL is required' },
        { status: 400 }
      );
    }

    const result = await extractYouTubeTranscript(url);

    return NextResponse.json({
      success: true,
      text: result.text,
      video_title: result.video_title,
      duration: result.duration,
    });
  } catch (error: any) {
    console.error('YouTube extraction API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to extract YouTube transcript',
      },
      { status: 500 }
    );
  }
}
