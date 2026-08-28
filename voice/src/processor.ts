import { OpenAI } from 'openai';
import * as fs from 'fs';

export interface TranscriptionResult {
  text: string;
  language?: string;
  duration?: number;
}

export interface TextToSpeechOptions {
  voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  speed?: number;
}

export class VoiceProcessor {
  private client: OpenAI;

  constructor(apiKey: string) {
    this.client = new OpenAI({ apiKey });
  }

  async transcribe(audioPath: string): Promise<TranscriptionResult> {
    try {
      const audioBuffer = fs.readFileSync(audioPath);
      const audioFile = new File([audioBuffer], 'audio.wav', { type: 'audio/wav' });

      const response = await this.client.audio.transcriptions.create({
        file: audioFile,
        model: 'whisper-1',
        language: 'en',
      });

      return {
        text: response.text,
        language: 'en',
      };
    } catch (error) {
      throw new Error(`Transcription failed: ${error}`);
    }
  }

  async textToSpeech(
    text: string,
    outputPath: string,
    options?: TextToSpeechOptions
  ): Promise<void> {
    try {
      const response = await this.client.audio.speech.create({
        model: 'tts-1',
        voice: options?.voice || 'alloy',
        input: text,
        speed: options?.speed || 1,
      });

      const buffer = Buffer.from(await response.arrayBuffer());
      fs.writeFileSync(outputPath, buffer);
    } catch (error) {
      throw new Error(`Text-to-speech failed: ${error}`);
    }
  }
}

export const voiceProcessor = new VoiceProcessor(
  process.env.OPENAI_API_KEY || ''
);
