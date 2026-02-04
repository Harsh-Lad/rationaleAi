import { NextRequest, NextResponse } from 'next/server';
import { analyzeContent } from '@/lib/ai/ai-service';
import { AnalysisRequest } from '@/types/analysis';

export async function POST(request: NextRequest) {
  try {
    const body: AnalysisRequest = await request.json();
    const { text, source_type } = body;

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Text is required' },
        { status: 400 }
      );
    }

    if (text.length < 50) {
      return NextResponse.json(
        { success: false, error: 'Text must be at least 50 characters for meaningful analysis' },
        { status: 400 }
      );
    }

    const result = await analyzeContent(text, source_type);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error('Analysis API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to analyze content',
      },
      { status: 500 }
    );
  }
}
