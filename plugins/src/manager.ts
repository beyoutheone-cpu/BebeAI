export interface PluginConfig {
  id: string;
  name: string;
  version: string;
  description: string;
  author: string;
  icon?: string;
  enabled: boolean;
  permissions?: string[];
}

export interface PluginContext {
  api: {
    chat: (message: string) => Promise<string>;
    search: (query: string) => Promise<any>;
    execute: (command: string) => Promise<any>;
  };
  config: PluginConfig;
}

export abstract class BasePlugin {
  abstract config: PluginConfig;
  abstract initialize(context: PluginContext): Promise<void>;
  abstract execute(input: any): Promise<any>;
  abstract unload(): Promise<void>;
}

export class PluginManager {
  private plugins: Map<string, BasePlugin> = new Map();
  private configs: Map<string, PluginConfig> = new Map();

  register(plugin: BasePlugin): void {
    this.plugins.set(plugin.config.id, plugin);
    this.configs.set(plugin.config.id, plugin.config);
  }

  async load(pluginId: string, context: PluginContext): Promise<void> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) {
      throw new Error(`Plugin ${pluginId} not found`);
    }
    await plugin.initialize(context);
  }

  async unload(pluginId: string): Promise<void> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) {
      throw new Error(`Plugin ${pluginId} not found`);
    }
    await plugin.unload();
  }

  async execute(pluginId: string, input: any): Promise<any> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) {
      throw new Error(`Plugin ${pluginId} not found`);
    }
    return await plugin.execute(input);
  }

  getPlugins(): PluginConfig[] {
    return Array.from(this.configs.values());
  }

  getPlugin(id: string): PluginConfig | undefined {
    return this.configs.get(id);
  }
}

export const pluginManager = new PluginManager();
