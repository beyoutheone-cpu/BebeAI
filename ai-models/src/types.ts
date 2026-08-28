export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface CompletionOptions {
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  frequencyPenalty?: number;
  presencePenalty?: number;
}

export interface CompletionResponse {
  content: string;
  model: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export abstract class AIProvider {
  abstract name: string;
  abstract initialize(): Promise<void>;
  abstract complete(messages: Message[], options?: CompletionOptions): Promise<CompletionResponse>;
  abstract stream(messages: Message[], options?: CompletionOptions): AsyncGenerator<string>;
}
