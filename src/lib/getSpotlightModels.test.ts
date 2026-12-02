import { expect, test } from 'vitest';
import { heroSpotlight } from '../config';
import modelData from '../../data/models.json';
import type { ModelCollection } from '../types';
import { getSpotlightModels } from './getSpotlightModels';

const models: ModelCollection = {
  Theme: [
    { slug: 'first', file: 'Theme/1 First.ldr', hasPreview: true, dateAdded: '' },
    { slug: 'second', file: 'Theme/2 Second.ldr', hasPreview: true, dateAdded: '' },
    { slug: 'no-preview', file: 'Theme/3 Third.ldr', hasPreview: false, dateAdded: '' },
  ],
};

test('selects preview models in config order and ignores invalid entries', () => {
  expect(
    getSpotlightModels(models, ['second', 'missing', 'first', 'second', 'no-preview'])
      .map((model) => model.slug),
  ).toEqual(['second', 'first']);
});

test('supports loading, empty, and single-model configurations', () => {
  expect(getSpotlightModels(undefined, ['first'])).toEqual([]);
  expect(getSpotlightModels(models, [])).toEqual([]);
  expect(getSpotlightModels(models, ['first'])).toEqual([models.Theme[0]]);
});

test('the default spotlight contains three available preview models', () => {
  expect(getSpotlightModels(modelData, heroSpotlight.modelSlugs).map((model) => model.slug))
    .toEqual(heroSpotlight.modelSlugs);
  expect(heroSpotlight.modelSlugs).toHaveLength(3);
  expect(heroSpotlight.rotationIntervalMs).toBeGreaterThan(0);
});
