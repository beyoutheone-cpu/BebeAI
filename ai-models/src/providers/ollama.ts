import { AIProvider, Message, CompletionOptions, CompletionResponse } from './types';
import axios from 'axios';

export class OllamaProvider implements AIProvider {
  name = 'Ollama';
  private baseUrl: string;
  private model: string;

  constructor(baseUrl: string = 'http://localhost:11434', model: string = 'llama2') {
    this.baseUrl = baseUrl;
    this.model = model;
  }

  async initialize(): Promise<void> {
    try {
      const response = await axios.get(`${this.baseUrl}/api/tags`);
      const models = response.data.models || [];
      console.log(`Ollama initialized with models: ${models.map((m: any) => m.name).join(', ')}`);
    } catch (error) {
      throw new Error('Failed to connect to Ollama');
    }
  }

  async complete(
    messages: Message[],
    options?: CompletionOptions
  ): Promise<CompletionResponse> {
    const prompt = messages.map((m) => `${m.role}: ${m.content}`).join('\n');

    const response = await axios.post(`${this.baseUrl}/api/generate`, {
      model: this.model,
      prompt,
      temperature: options?.temperature,
      top_p: options?.topP,
      stream: false,
    });

    return {
      content: response.data.response,
      model: this.model,
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    };
  }

  async *stream(
    messages: Message[],
    options?: CompletionOptions
  ): AsyncGenerator<string> {
    const prompt = messages.map((m) => `${m.role}: ${m.content}`).join('\n');

    const response = await axios.post(
      `${this.baseUrl}/api/generate`,
      {
        model: this.model,
        prompt,
        temperature: options?.temperature,
        top_p: options?.topP,
        stream: true,
      },
      {
        responseType: 'stream',
      }
    );

    for await (const chunk of response.data) {
      const lines = chunk.toString().split('\n');
      for (const line of lines) {
        if (line) {
          const data = JSON.parse(line);
          yield data.response;
        }
      }
    }
  }
}
