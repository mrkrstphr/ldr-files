import type { Model, ModelCollection } from '../types';

export function getSpotlightModels(
  models: ModelCollection | undefined,
  slugs: readonly string[],
): Model[] {
  const bySlug = new Map(
    Object.values(models ?? {}).flat().map((model) => [model.slug, model]),
  );

  return [...new Set(slugs)].flatMap((slug) => {
    const model = bySlug.get(slug);
    return model?.hasPreview ? [model] : [];
  });
}
