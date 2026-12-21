/**
 * Normalizes common JSON-mode LLM serialization mistakes without inventing
 * workload values. Unknown providers are only recovered from a unique exact
 * catalog model match; invalid/missing numeric values remain invalid so Zod
 * can reject them rather than silently substituting defaults.
 */
export interface IntakeCatalogEntry {
  id: string;
  provider: string;
  name?: string;
}

const providers = ['OpenAI', 'Anthropic', 'Google', 'Mistral', 'DeepSeek', 'Groq'] as const;
const numericFields = ['requests', 'inputTokens', 'outputTokens', 'repeatedPrefix', 'batchShare'] as const;

export function normalizeIntakePayload(value: unknown, catalog: readonly IntakeCatalogEntry[]): unknown {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const payload = value as Record<string, unknown>;
  if (!Array.isArray(payload.workloads)) return value;
  const inferredFields = Array.isArray(payload.inferredFields) ? [...payload.inferredFields] : [];

  const workloads = payload.workloads.map((entry, lineIndex) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return entry;
    const workload = { ...(entry as Record<string, unknown>) };
    const rawProvider = typeof workload.provider === 'string' ? workload.provider.trim() : '';
    const provider = providers.find(item => item.toLowerCase() === rawProvider.toLowerCase());
    if (provider) {
      workload.provider = provider;
    } else {
      const modelId = typeof workload.modelId === 'string' ? workload.modelId.trim() : '';
      const matches = catalog.filter(model => model.id.toLowerCase() === modelId.toLowerCase()
        || Boolean(model.name && model.name.toLowerCase() === modelId.toLowerCase()));
      const uniqueProviders = [...new Set(matches.map(model => model.provider))];
      if (uniqueProviders.length === 1 && providers.includes(uniqueProviders[0] as typeof providers[number])) {
        workload.provider = uniqueProviders[0];
        inferredFields.push({
          lineIndex,
          field: 'provider',
          reason: 'Provider was recovered from the exact matching model in the verified catalog; please review it.'
        });
      }
    }

    for (const field of numericFields) {
      const raw = workload[field];
      if (typeof raw === 'string' && raw.trim() !== '' && /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw.trim())) {
        workload[field] = Number(raw);
      }
    }
    return workload;
  });

  // LLMs sometimes repeat an identical workload row when asked to compare
  // alternatives. Collapse exact duplicates only; distinct workloads remain.
  const uniqueWorkloads: unknown[] = [];
  const oldToNew = new Map<number, number>();
  const fingerprints = new Map<string, number>();
  workloads.forEach((entry, oldIndex) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      oldToNew.set(oldIndex, uniqueWorkloads.length);
      uniqueWorkloads.push(entry);
      return;
    }
    const w = entry as Record<string, unknown>;
    const fingerprint = [w.name, w.provider, w.modelId, w.requests, w.inputTokens,
      w.outputTokens, w.task, w.quality, w.repeatedPrefix, w.batchShare]
      .map(value => String(value ?? '').trim().toLowerCase()).join('|');
    const existing = fingerprints.get(fingerprint);
    if (existing !== undefined) {
      oldToNew.set(oldIndex, existing);
      return;
    }
    const nextIndex = uniqueWorkloads.length;
    fingerprints.set(fingerprint, nextIndex);
    oldToNew.set(oldIndex, nextIndex);
    uniqueWorkloads.push(entry);
  });

  const dedupedInferred = inferredFields.flatMap((field: any) => {
    if (!field || typeof field !== 'object' || !Number.isInteger(field.lineIndex)) return [];
    const lineIndex = oldToNew.get(field.lineIndex);
    return lineIndex === undefined ? [] : [{ ...field, lineIndex }];
  });

  return { ...payload, workloads: uniqueWorkloads, inferredFields: dedupedInferred };
}
