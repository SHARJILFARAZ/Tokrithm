import type { Model } from '../types';

const compact = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const aliases: Record<string, string[]> = {
  'gpt-4o': ['gpt4o', 'openai gpt4o'],
  'gpt-6.3-astra': ['gpt63astra', 'gpt-6.3-astra'],
  'gpt-6.2-sol': ['gpt62sol', 'gpt-6-sol', 'gpt6sol'],
  'gpt-6.1-terra': ['gpt61terra'],
  'gpt-6-luna': ['gpt6luna'],
  'deepseek-flash': ['deepseekv41flash', 'deepseekflash'],
  'groq-gpt-oss-120b': ['gptoss120b', 'openai/gpt-oss-120b'],
  'groq-gpt-oss-20b': ['gptoss20b', 'openai/gpt-oss-20b'],
};

/** Resolve an LLM-provided ID or display name to a catalog entry. Never guesses across providers. */
export function resolveCatalogModel(provider: string, candidate: string, catalog: Model[]): Model | undefined {
  const wantedProvider = compact(provider);
  const wanted = compact(candidate);
  if (!wanted) return undefined;
  const providerModels = catalog.filter((model) => compact(model.provider) === wantedProvider);
  return providerModels.find((model) => compact(model.id) === wanted || compact(model.name) === wanted || (aliases[model.id] ?? []).some((alias) => compact(alias) === wanted));
}
