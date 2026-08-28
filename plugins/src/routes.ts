import { Router, Request, Response } from 'express';
import { pluginManager } from './manager';
import { WeatherPlugin, CalendarPlugin, GitHubPlugin } from './builtin';

// Initialize builtin plugins
pluginManager.register(new WeatherPlugin());
pluginManager.register(new CalendarPlugin());
pluginManager.register(new GitHubPlugin());

export const pluginRoutes = Router();

// Get all plugins
pluginRoutes.get('/', async (req: Request, res: Response) => {
  try {
    const plugins = pluginManager.getPlugins();
    res.json({ success: true, data: plugins });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch plugins' });
  }
});

// Get plugin details
pluginRoutes.get('/:pluginId', async (req: Request, res: Response) => {
  try {
    const { pluginId } = req.params;
    const plugin = pluginManager.getPlugin(pluginId);
    if (!plugin) {
      return res.status(404).json({ error: 'Plugin not found' });
    }
    res.json({ success: true, data: plugin });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to fetch plugin' });
  }
});

// Execute plugin
pluginRoutes.post('/:pluginId/execute', async (req: Request, res: Response) => {
  try {
    const { pluginId } = req.params;
    const result = await pluginManager.execute(pluginId, req.body);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ error: error instanceof Error ? error.message : 'Plugin execution failed' });
  }
});
