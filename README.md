# ldr-viewer

## Home page spotlight

Edit `heroSpotlight` in `src/config.ts` to choose the hero carousel models.
Set `modelSlugs` to model slugs from `data/models.json`, in the desired order.
Three models give three selection dots; any number is supported. Only models
with previews are shown. Unknown slugs, duplicates, and failed images are skipped.
An empty list disables the spotlight; a single model displays without controls.
The spotlight is hidden below the tablet breakpoint (768px).

`rotationIntervalMs` controls the time between slides (6 seconds by default).
Rotation pauses on hover or keyboard focus and can be paused with the playback
button. Reduced-motion preferences disable automatic rotation and transitions.
