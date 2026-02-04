export interface PDFExtractResult {
  text: string;
  page_count: number;
}

export async function extractPDFText(buffer: Buffer): Promise<PDFExtractResult> {
  try {
    // Using dynamic import to avoid TypeScript issues with pdf-parse
    const pdfParse = require('pdf-parse');
    const data = await pdfParse(buffer);

    if (!data.text || data.text.trim().length === 0) {
      throw new Error('No text content found in PDF');
    }

    return {
      text: data.text,
      page_count: data.numpages,
    };
  } catch (error: any) {
    console.error('PDF extraction error:', error);
    throw new Error(error.message || 'Failed to extract text from PDF');
  }
}
