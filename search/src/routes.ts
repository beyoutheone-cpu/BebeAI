import { Router, Request, Response } from 'express';
import { searchEngine } from './engine';

export const searchRoutes = Router();

// Search
searchRoutes.get('/search', async (req: Request, res: Response) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter required' });
    }

    const results = await searchEngine.search(q as string, parseInt(limit as string));
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Search failed' });
  }
});

// Research
searchRoutes.get('/research', async (req: Request, res: Response) => {
  try {
    const { q, depth = 5 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter required' });
    }

    const result = await searchEngine.research(q as string, parseInt(depth as string));
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Research failed' });
  }
});
