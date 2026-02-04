import { NextRequest, NextResponse } from 'next/server';
import { extractImageText } from '@/lib/extractors/image-extractor';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'File is required' },
        { status: 400 }
      );
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { success: false, error: 'File must be an image' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await extractImageText(buffer);

    return NextResponse.json({
      success: true,
      text: result.text,
      confidence: result.confidence,
    });
  } catch (error: any) {
    console.error('Image extraction API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to extract text from image',
      },
      { status: 500 }
    );
  }
}
