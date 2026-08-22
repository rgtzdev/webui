/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import { useEffect, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { getLogoState, loadLogoOnce, subscribeToLogo } from '@/lib/logoCache';

export function DefaultLogo({ className = 'h-7' }: { className?: string }) {
  const { t } = useTranslation();
  // rgtz.dev wordmark, same as the terminal site: mustard, amber dot, MAIL subline.
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 72"
      aria-label={t('logo.stalwartAlt', 'rgtz.dev mail')}
      className={`${className} w-auto max-w-[320px]`}
    >
      <defs>
        <linearGradient id="rgtz-rule" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e3b505" />
          <stop offset=".55" stopColor="#cf8e3e" />
          <stop offset="1" stopColor="#cf8e3e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="40"
        fontFamily="ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas, 'DejaVu Sans Mono', monospace"
        fontSize="42"
        fontWeight="700"
        letterSpacing="-1"
        fill="#f7cf3a"
      >
        rgtz<tspan fill="#cf8e3e">.</tspan>dev
      </text>
      <rect x="0" y="48" width="200" height="2" rx="1" fill="url(#rgtz-rule)" />
      <text x="1" y="66" fontFamily="ui-monospace, Menlo, Consolas, monospace" fontSize="11" letterSpacing="5.5" fill="#8a7a45">
        MAIL
      </text>
    </svg>
  );
}

export default function Logo({ className = 'h-7' }: { className?: string }) {
  const { t } = useTranslation();
  const logo = useSyncExternalStore(subscribeToLogo, getLogoState, getLogoState);

  useEffect(() => {
    loadLogoOnce();
  }, []);

  if (logo.status === 'custom') {
    return <img src={logo.url} alt={t('logo.alt', 'Logo')} className={`${className} w-auto max-w-[220px] object-contain`} />;
  }

  if (logo.status === 'loading') {
    return <span className={`block ${className} w-[140px]`} aria-hidden="true" />;
  }

  return <DefaultLogo className={className} />;
}
