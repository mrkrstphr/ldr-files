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

## LDR model headers

New model files should start with this header. Replace the placeholders with
the model's values:

```text
0 FILE <file name>
0 <set number> <model title>
0 SetNumber: <set number>
0 Name: <model title>
0 ReleaseYear: <year>
0 Theme: <theme>
0 NumOfBricks: <number>
0 Notes: <notes>
0 Labels: <label>[, <label>...]
0 _stepReady: <true|false>
0 _submodels: <model name>[, <model name>...]
0 _altModels: <model name>[, <model name>...]
0 _defaultModel: <model name>
```

Keep the header before the model's geometry. Omit optional fields when there is
no value; omit `_submodels`, `_altModels`, or `_defaultModel` when they do not
apply. The list fields use comma-separated names, not bracketed arrays.
`_defaultModel` is a single model name.

`Labels` is a comma-separated list of tags. The viewer currently uses the
`incomplete` label to show an “Incomplete” badge; other labels are not
interpreted by the viewer.
