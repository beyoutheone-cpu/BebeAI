import { Router, Request, Response } from 'express';
import multer from 'multer';
import { visionProcessor } from './processor';

const upload = multer({ dest: '/tmp/uploads' });
export const visionRoutes = Router();

// Analyze Image
visionRoutes.post('/analyze', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided' });
    }

    const result = await visionProcessor.analyzeImage(req.file.path);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Analysis failed' });
  }
});

// Extract Text (OCR)
visionRoutes.post('/ocr', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided' });
    }

    const result = await visionProcessor.extractText(req.file.path);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'OCR failed' });
  }
});
