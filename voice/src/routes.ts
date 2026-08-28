import { Router, Request, Response } from 'express';
import multer from 'multer';
import { voiceProcessor } from './processor';

const upload = multer({ dest: '/tmp/uploads' });
export const voiceRoutes = Router();

// Speech to Text
voiceRoutes.post('/transcribe', upload.single('audio'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No audio file provided' });
    }

    const result = await voiceProcessor.transcribe(req.file.path);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Transcription failed' });
  }
});

// Text to Speech
voiceRoutes.post('/synthesize', async (req: Request, res: Response) => {
  try {
    const { text, voice, speed } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const outputPath = `/tmp/outputs/${Date.now()}.mp3`;
    await voiceProcessor.textToSpeech(text, outputPath, { voice, speed });

    res.download(outputPath);
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Synthesis failed' });
  }
});
