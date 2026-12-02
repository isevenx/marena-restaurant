'use client';

import { Text, useLabels } from 'fimo-next/client';
import { useEffect, useState } from 'react';

import * as SiteSettingsClient from '@/schemas/SiteSettings.client';
import type { SerializedSiteSettings, SiteSettings } from '@/schemas/SiteSettings.client';

type Props = { settings: SerializedSiteSettings<SiteSettings> };

export function SiteHeader({ settings: serialized }: Props) {
  const settings = SiteSettingsClient.hydrate<SiteSettings>(serialized);
  const { t } = useLabels();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#story', label: t('nav.room') },
    { href: '#evening', label: t('nav.evening') },
    { href: '#menu', label: t('nav.menu') },
    { href: '#kitchen', label: t('nav.kitchen') },
    { href: '#reserve', label: t('nav.reserve') },
  ];

  return (
    <>
      <header
        data-nav
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'border-b border-border/60 bg-background/85 text-foreground backdrop-blur-md'
            : 'text-[hsl(36_50%_96%)]'
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10"
          aria-label={String(t('nav.aria'))}
        >
          <a href="#top" className="display text-2xl font-medium tracking-[0.18em]">
            <Text value={settings.brandName} as="span" />
          </a>
          <ul className="m-0 hidden list-none items-center gap-8 p-0 md:flex">
            {links.slice(0, 4).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-u text-sm">
                  <Text value={link.label} as="span" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="#reserve"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.04] active:scale-95 md:inline-flex"
            >
              <Text value={t('nav.cta')} as="span" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="cursor-pointer border-0 bg-transparent p-2 text-current md:hidden"
              aria-label={String(t('nav.open'))}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {open ? (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label={String(t('nav.aria'))}
          className="fixed inset-0 z-[60] flex flex-col bg-secondary px-6 py-5 text-secondary-foreground md:hidden"
        >
          <div className="flex items-center justify-between">
            <Text value={settings.brandName} as="span" className="display text-2xl tracking-[0.18em]" />
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label={String(t('nav.close'))}
              className="cursor-pointer border-0 bg-transparent p-2 text-current"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="mt-14 list-none space-y-4 p-0">
            {links.map((link, i) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="display flex w-full items-baseline gap-4 text-5xl">
                  <span className="eyebrow text-accent">0{i + 1}</span>
                  <Text value={link.label} as="span" />
                </a>
              </li>
            ))}
          </ul>
          <Text value={settings.locationLine} as="p" className="eyebrow mt-auto opacity-60" />
        </div>
      ) : null}
    </>
  );
}
