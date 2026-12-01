import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BrickLogo } from '../../components/BrickLogo';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ModelCard } from '../../components/ModelCard';
import { withBasePath } from '../../config';
import { useModels } from '../../hooks/useModels';
import type { Model, SeasonalData, SeasonalSet } from '../../types';

function titleCase(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

const SEASON_COLORS: Record<string, string> = {
  christmas: 'var(--accent-red)',
  halloween: 'var(--accent-yellow)',
};

function stripModelPrefix(slug: string) {
  return slug.replace(/^\/models?\//, '');
}

export function Seasonal() {
  const { season } = useParams();
  const [description, setDescription] = useState<string>('');
  const [sets, setSets] = useState<SeasonalSet[]>([]);
  const [loading, setLoading] = useState(true);
  const { models, loading: modelsLoading } = useModels();

  useEffect(() => {
    fetch(withBasePath(`data/seasonal/${season}.json`))
      .then((res) => res.json())
      .then((data: SeasonalData) => {
        setDescription(data.description);
        setSets(data.sets);
        setLoading(false);
        document.title = `${season ? titleCase(season) : 'Seasonal'} Sets :: LDR Files`;
      })
      .catch(() => setLoading(false));
  }, [season]);

  const modelLookup = useMemo<Record<string, Model>>(() => {
    if (!models) return {};
    const map: Record<string, Model> = {};
    for (const categoryModels of Object.values(models)) {
      for (const model of categoryModels) {
        map[model.slug] = model;
      }
    }
    return map;
  }, [models]);

  const color =
    season && SEASON_COLORS[season.toLowerCase()]
      ? SEASON_COLORS[season.toLowerCase()]
      : 'var(--accent-red)';

  const title = season ? titleCase(season) : 'Seasonal';

  if (loading || modelsLoading) {
    return (
      <div className="flex items-center justify-center p-16">
        <LoadingSpinner />
      </div>
    );
  }

  if (!sets.length) {
    return (
      <div className="p-8" style={{ color: 'var(--text-dim)' }}>
        <h1 className="display mb-2 text-2xl" style={{ color: 'var(--text)' }}>
          Page Not Found
        </h1>
        <p>We couldn&apos;t find a seasonal collection called &ldquo;{season}&rdquo;.</p>
      </div>
    );
  }

  const resolvedSets = sets
    .map((set) => {
      const slug = stripModelPrefix(set.slug);
      const model = modelLookup[slug];
      return model ? { slug, file: model.file, hasPreview: model.hasPreview } : null;
    })
    .filter((s): s is { slug: string; file: string; hasPreview: boolean } => s !== null);

  return (
    <div
      className="min-h-full"
      style={{ background: 'var(--bg)', color: 'var(--text)' }}
    >
      <div
        className="flex items-center gap-4 border-b px-5 py-8 md:px-10"
        style={{ borderColor: 'var(--border)' }}
      >
        <BrickLogo color={color} size={56} className="rounded-2xl" />
        <div>
          <h1 className="display text-[28px]">{title} Sets</h1>
          <div className="code text-[12px]" style={{ color: 'var(--text-faint)' }}>
            {String(resolvedSets.length).padStart(3, '0')} sets
          </div>
        </div>
      </div>
      {description && (
        <p className="px-5 pt-6 pb-0 text-sm md:px-10" style={{ color: 'var(--text-dim)' }}>
          {description}
        </p>
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3.5 p-5 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] md:p-10">
        {resolvedSets.map((model) => (
          <ModelCard
            key={model.slug}
            slug={model.slug}
            file={model.file}
            color={color}
            hasPreview={model.hasPreview}
          />
        ))}
      </div>
    </div>
  );
}
