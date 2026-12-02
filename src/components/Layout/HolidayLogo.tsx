import type { ReactNode } from 'react';
import { withBasePath } from '../../config';
import { isChristmastime } from '../../lib/isChristmastime';
import { isHalloweentime } from '../../lib/isHalloweentime';

const holidayLogo = () => {
  if (isHalloweentime()) return withBasePath('images/pumpkin.png');
  if (isChristmastime()) return withBasePath('images/santa.png');
};

export const HolidayLogo = ({ fallback = null }: { fallback?: ReactNode }) => {
  const holidayLogoSrc = holidayLogo();
  if (!holidayLogoSrc) return fallback;

  return <img src={holidayLogoSrc} alt="" className="size-12 shrink-0" />;
};
