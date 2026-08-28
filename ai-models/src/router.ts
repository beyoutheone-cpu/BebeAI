import { OpenAIProvider } from './providers/openai';
import { OllamaProvider } from './providers/ollama';
import { AIProvider } from './types';

export class AIRouter {
  private providers: Map<string, AIProvider> = new Map();
  private defaultProvider: string = 'openai';

  registerProvider(name: string, provider: AIProvider): void {
    this.providers.set(name, provider);
  }

  setDefaultProvider(name: string): void {
    if (!this.providers.has(name)) {
      throw new Error(`Provider ${name} not found`);
    }
    this.defaultProvider = name;
  }

  getProvider(name?: string): AIProvider {
    const providerName = name || this.defaultProvider;
    const provider = this.providers.get(providerName);
    if (!provider) {
      throw new Error(`Provider ${providerName} not found`);
    }
    return provider;
  }

  listProviders(): string[] {
    return Array.from(this.providers.keys());
  }
}

// Initialize global router
export const aiRouter = new AIRouter();

// Register default providers
if (process.env.OPENAI_API_KEY) {
  aiRouter.registerProvider(
    'openai',
    new OpenAIProvider(process.env.OPENAI_API_KEY)
  );
}

if (process.env.OLLAMA_BASE_URL) {
  aiRouter.registerProvider(
    'ollama',
    new OllamaProvider(process.env.OLLAMA_BASE_URL)
  );
}

export { OpenAIProvider, OllamaProvider };
