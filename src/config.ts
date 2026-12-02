export const basePath = '/ldr-files/';

export const heroSpotlight = {
  // Model slugs from data/models.json, displayed in this order.
  modelSlugs: [
    'minifigures-40649-up-scaled-lego-minifigure',
    'architecture-21005-fallingwater',
    'brickheadz-40674-stitch',
  ],
  rotationIntervalMs: 6000,
};

export const withBasePath = (path: string) =>
  `${basePath}${path.replace(/^\/+/, '')}`;
