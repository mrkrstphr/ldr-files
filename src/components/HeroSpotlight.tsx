import { useEffect, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { heroSpotlight, withBasePath } from '../config';
import { prettyModelName } from '../lib/prettyModelName';
import type { Model } from '../types';

export function HeroSpotlight({ models }: { models: Model[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [failedSlugs, setFailedSlugs] = useState<string[]>([]);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const slides = models.filter((model) => !failedSlugs.includes(model.slug));
  const activeIndex = slides.length ? index % slides.length : 0;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || paused || hovered || focused || reducedMotion) {
      return;
    }

    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, heroSpotlight.rotationIntervalMs);
    return () => window.clearTimeout(timer);
  }, [index, slides.length, paused, hovered, focused, reducedMotion]);

  if (!slides.length) return null;

  return (
    <section
      aria-label="Model spotlight"
      aria-roledescription="carousel"
      className="hero-spotlight mx-auto hidden w-full max-w-lg min-w-0 md:block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="relative grid">
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse, color-mix(in srgb, var(--accent-yellow) 12%, transparent), transparent 70%)',
          }}
        />
        {slides.map((model, slideIndex) => {
          const active = slideIndex === activeIndex;
          const name = prettyModelName(model.file);

          return (
            <div
              key={model.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={`hero-spotlight-slide relative [grid-area:1/1] ${
                active ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <Link
                to={`/model/${model.slug}`}
                tabIndex={active ? 0 : -1}
                className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4"
                aria-label={`View ${name}`}
                style={{ color: 'var(--text)' }}
              >
                <img
                  src={withBasePath(`previews/${model.file.replace(/\.ldr$/i, '.png')}`)}
                  alt=""
                  className="h-[260px] w-full object-contain drop-shadow-xl md:h-[340px]"
                  onError={() => setFailedSlugs((current) => [...current, model.slug])}
                />
                <div className="mt-3 text-center">
                  <span className="text-sm font-semibold">{name}</span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
      {slides.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1">
          <div role="group" aria-label="Choose a spotlight model" className="flex">
            {slides.map((model, slideIndex) => (
              <button
                key={model.slug}
                type="button"
                aria-label={`Show ${prettyModelName(model.file)}`}
                aria-pressed={slideIndex === activeIndex}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                onClick={() => setIndex(slideIndex)}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background:
                      slideIndex === activeIndex ? 'var(--accent-red)' : 'var(--border)',
                  }}
                />
              </button>
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              className="icon-btn"
              aria-label={paused ? 'Resume spotlight rotation' : 'Pause spotlight rotation'}
              onClick={() => setPaused((current) => !current)}
            >
              {paused ? <FiPlay /> : <FiPause />}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
