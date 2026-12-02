export const basePath = '/ldr-files/';

export const heroSpotlight = {
  // Model slugs from data/models.json, displayed in this order.
  modelSlugs: [
    'minifigures-40820-up-scaled-santa-minifigure',
    'brickheadz-40274-mr-mrs-claus',
    'brickheadz-40674-stitch',
  ],
  rotationIntervalMs: 6000,
};

export const withBasePath = (path: string) =>
  `${basePath}${path.replace(/^\/+/, '')}`;
