import axios from 'axios';
import * as cheerio from 'cheerio';

export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  source: string;
}

export interface ResearchResult {
  query: string;
  results: SearchResult[];
  summary: string;
  sources: string[];
}

export class SearchEngine {
  private bingApiKey: string;
  private googleApiKey: string;

  constructor(bingApiKey?: string, googleApiKey?: string) {
    this.bingApiKey = bingApiKey || '';
    this.googleApiKey = googleApiKey || '';
  }

  async search(query: string, limit: number = 10): Promise<SearchResult[]> {
    try {
      const results: SearchResult[] = [];

      // Try Bing Search API
      if (this.bingApiKey) {
        const bingResults = await this.bingSearch(query, limit);
        results.push(...bingResults);
      }

      return results.slice(0, limit);
    } catch (error) {
      console.error('Search failed:', error);
      return [];
    }
  }

  private async bingSearch(query: string, limit: number): Promise<SearchResult[]> {
    const response = await axios.get('https://api.bing.microsoft.com/v7.0/search', {
      params: { q: query, count: limit },
      headers: { 'Ocp-Apim-Subscription-Key': this.bingApiKey },
    });

    return response.data.webPages.value.map((item: any) => ({
      title: item.name,
      url: item.url,
      snippet: item.snippet,
      source: 'Bing',
    }));
  }

  async fetchPageContent(url: string): Promise<string> {
    try {
      const response = await axios.get(url, {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });
      const $ = cheerio.load(response.data);
      const text = $('body').text();
      return text.replace(/\s+/g, ' ').trim();
    } catch (error) {
      console.error(`Failed to fetch ${url}:`, error);
      return '';
    }
  }

  async research(query: string, depth: number = 5): Promise<ResearchResult> {
    const searchResults = await this.search(query, depth);
    const sources: string[] = [];
    let combinedContent = '';

    for (const result of searchResults) {
      sources.push(result.url);
      const content = await this.fetchPageContent(result.url);
      combinedContent += `\n${result.title}:\n${content}\n`;
    }

    return {
      query,
      results: searchResults,
      summary: combinedContent.substring(0, 2000),
      sources,
    };
  }
}

export const searchEngine = new SearchEngine(
  process.env.BING_SEARCH_API_KEY,
  process.env.GOOGLE_API_KEY
);
