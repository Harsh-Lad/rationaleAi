import { NextRequest, NextResponse } from 'next/server';
import { extractPDFText } from '@/lib/extractors/pdf-extractor';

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

    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { success: false, error: 'File must be a PDF' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await extractPDFText(buffer);

    return NextResponse.json({
      success: true,
      text: result.text,
      page_count: result.page_count,
    });
  } catch (error: any) {
    console.error('PDF extraction API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to extract text from PDF',
      },
      { status: 500 }
    );
  }
}
