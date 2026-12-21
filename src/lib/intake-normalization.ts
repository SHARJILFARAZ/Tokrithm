
/**
 * Safely normalizes common LLM JSON serialization variations.
 * Never invents missing workload values or substitutes unknown models.
 */
export interface IntakeCatalogEntry {
  id: string;
  provider: string;
  name?: string;
}

const providers = ['OpenAI', 'Anthropic', 'Google', 'Mistral', 'DeepSeek', 'Groq'] as const;

const numericFields = [
  'requests',
  'inputTokens',
  'outputTokens',
  'repeatedPrefix',
  'batchShare'
] as const;

const taskAliases: Record<string, string> = {
  chat: 'chat',
  conversation: 'chat',
  'customer support': 'chat',
  'classification': 'classification/extraction',
  extraction: 'classification/extraction',
  'classification and extraction': 'classification/extraction',
  summarization: 'summarisation',
  summarisation: 'summarisation',
  coding: 'code generation',
  programming: 'code generation',
  rag: 'RAG/Q&A',
  'question answering': 'RAG/Q&A',
  'rag and qa': 'RAG/Q&A',
  agentic: 'agentic/multi-step',
  'multi step': 'agentic/multi-step'
};

const compact = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, '');

export function normalizeIntakePayload(
  value: unknown,
  catalog: readonly IntakeCatalogEntry[]
): unknown {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return value;
  }

  const payload = value as Record<string, unknown>;

  if (!Array.isArray(payload.workloads)) {
    return value;
  }

  const inferredFields = Array.isArray(payload.inferredFields)
    ? [...payload.inferredFields]
    : [];

  const workloads = payload.workloads.map((entry, lineIndex) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      return entry;
    }

    const workload = { ...(entry as Record<string, unknown>) };

    const rawProvider =
      typeof workload.provider === 'string'
        ? workload.provider.trim()
        : '';

    const provider = providers.find(
      item => item.toLowerCase() === rawProvider.toLowerCase()
    );

    const modelId =
      typeof workload.modelId === 'string'
        ? workload.modelId.trim()
        : '';

    const modelMatches = catalog.filter(model =>
      compact(model.id) === compact(modelId) ||
      Boolean(model.name && compact(model.name) === compact(modelId))
    );

    if (provider) {
      workload.provider = provider;
    } else {
      const uniqueProviders = [
        ...new Set(modelMatches.map(model => model.provider))
      ];

      if (
        uniqueProviders.length === 1 &&
        providers.includes(uniqueProviders[0] as typeof providers[number])
      ) {
        workload.provider = uniqueProviders[0];

        inferredFields.push({
          lineIndex,
          field: 'provider',
          reason: 'Provider recovered from an exact verified catalog model match; review required.'
        });
      }
    }

    // Normalize model ID only when an exact catalog ID or display name matches.
    if (modelMatches.length === 1) {
      workload.modelId = modelMatches[0].id;
    }

    for (const field of numericFields) {
      const raw = workload[field];

      if (
        typeof raw === 'string' &&
        raw.trim() !== '' &&
        /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw.trim())
      ) {
        workload[field] = Number(raw);
      }
    }

    if (typeof workload.task === 'string') {
      const rawTask = workload.task.trim().toLowerCase();
      const normalizedTask = taskAliases[rawTask];

      if (normalizedTask) {
        workload.task = normalizedTask;
      }
    }

    return workload;
  });

  const uniqueWorkloads: unknown[] = [];
  const oldToNew = new Map<number, number>();
  const fingerprints = new Map<string, number>();

  workloads.forEach((entry, oldIndex) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      oldToNew.set(oldIndex, uniqueWorkloads.length);
      uniqueWorkloads.push(entry);
      return;
    }

    const workload = entry as Record<string, unknown>;

    const fingerprint = [
      workload.name,
      workload.provider,
      workload.modelId,
      workload.requests,
      workload.inputTokens,
      workload.outputTokens,
      workload.task,
      workload.quality,
      workload.repeatedPrefix,
      workload.batchShare
    ].map(item => String(item ?? '').trim().toLowerCase()).join('|');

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
    if (
      !field ||
      typeof field !== 'object' ||
      !Number.isInteger(field.lineIndex)
    ) {
      return [];
    }

    const lineIndex = oldToNew.get(field.lineIndex);

    return lineIndex === undefined
      ? []
      : [{ ...field, lineIndex }];
  });

  return {
    ...payload,
    workloads: uniqueWorkloads,
    inferredFields: dedupedInferred
  };
}
