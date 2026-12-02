import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, test, vi } from 'vitest';
import { HolidayLogo } from './HolidayLogo';
import { Sidebar } from './Sidebar';

afterEach(() => {
  vi.useRealTimers();
});

test.each([
  [9, 'pumpkin.png'],
  [11, 'santa.png'],
])('sidebar displays the holiday logo in month %i', (month, image) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, month, 15));

  const markup = renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Sidebar)),
  );

  expect(markup).toContain(`/ldr-files/images/${image}`);
  expect(markup).not.toContain('linear-gradient');
});

test('sidebar retains the brick logo outside the holidays', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 6, 15));

  const markup = renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Sidebar)),
  );

  expect(markup).toContain('linear-gradient');
  expect(markup).not.toContain('/images/');
});

test('mobile holiday logo stays empty outside the holidays', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 6, 15));

  expect(renderToStaticMarkup(createElement(HolidayLogo))).toBe('');
});
