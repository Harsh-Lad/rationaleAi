import { createWorker } from 'tesseract.js';

export interface ImageExtractResult {
  text: string;
  confidence: number;
}

export async function extractImageText(imageBuffer: Buffer): Promise<ImageExtractResult> {
  let worker;

  try {
    worker = await createWorker('eng');

    const { data } = await worker.recognize(imageBuffer);

    if (!data.text || data.text.trim().length === 0) {
      throw new Error('No text found in image');
    }

    return {
      text: data.text.trim(),
      confidence: data.confidence || 0,
    };
  } catch (error: any) {
    console.error('Image OCR error:', error);
    throw new Error(error.message || 'Failed to extract text from image');
  } finally {
    if (worker) {
      await worker.terminate();
    }
  }
}
