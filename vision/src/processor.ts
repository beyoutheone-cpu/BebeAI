import { OpenAI } from 'openai';
import * as fs from 'fs';
import sharp from 'sharp';

export interface ImageAnalysisResult {
  description: string;
  objects: string[];
  text: string;
}

export interface OCRResult {
  text: string;
  confidence: number;
}

export class VisionProcessor {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async analyzeImage(imagePath: string): Promise<ImageAnalysisResult> {
    try {
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');
      const mediaType = 'image/jpeg';

      const response = await this.client.vision.create({
        model: 'gpt-4-vision-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mediaType};base64,${base64Image}`,
                },
              },
              {
                type: 'text',
                text: 'Analyze this image and provide: 1) A detailed description, 2) A list of objects detected, 3) Any visible text',
              },
            ],
          },
        ],
      });

      // Parse response (simplified)
      const content = response.choices[0].message.content as string;
      return {
        description: content,
        objects: [],
        text: '',
      };
    } catch (error) {
      throw new Error(`Image analysis failed: ${error}`);
    }
  }

  async extractText(imagePath: string): Promise<OCRResult> {
    try {
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');

      const response = await this.client.chat.completions.create({
        model: 'gpt-4-vision-preview',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`,
                },
              },
              {
                type: 'text',
                text: 'Extract all text from this image. Return only the text, nothing else.',
              },
            ],
          },
        ],
      });

      return {
        text: response.choices[0].message.content as string,
        confidence: 0.95,
      };
    } catch (error) {
      throw new Error(`OCR failed: ${error}`);
    }
  }

  async resizeImage(inputPath: string, outputPath: string, width: number, height: number): Promise<void> {
    try {
      await sharp(inputPath)
        .resize(width, height, { fit: 'cover' })
        .toFile(outputPath);
    } catch (error) {
      throw new Error(`Image resize failed: ${error}`);
    }
  }
}

export const visionProcessor = new VisionProcessor(
  process.env.OPENAI_API_KEY || ''
);
