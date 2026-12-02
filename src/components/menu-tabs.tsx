'use client';

import { Image, Text, useLabels } from 'fimo-next/client';
import gsap from 'gsap';
import { useRef, useState, type KeyboardEvent } from 'react';

import * as MenuSectionClient from '@/schemas/MenuSection.client';
import type { MenuSection, SerializedMenuSection } from '@/schemas/MenuSection.client';

type Props = { sections: SerializedMenuSection<MenuSection[]> };

export function MenuTabs({ sections: serialized }: Props) {
  const sections = MenuSectionClient.hydrate<MenuSection[]>(serialized);
  const { t } = useLabels();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  if (sections.length === 0) return null;
  const current = sections[Math.min(active, sections.length - 1)];

  const select = (index: number) => {
    setActive(index);
    const el = list.current;
    if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => {
        gsap.fromTo(
          el.querySelectorAll('[data-dish]'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.06, duration: 0.7, ease: 'power3.out', overwrite: true },
        );
      });
    }
  };

  const onKey = (event: KeyboardEvent) => {
    const last = sections.length - 1;
    let next = active;
    if (event.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (event.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={String(t('menu.tabsAria'))}
        className="mt-14 flex gap-2 overflow-x-auto border-b border-border pb-px"
        onKeyDown={onKey}
      >
        {sections.map((section, i) => {
          const selected = i === active;
          const slug = String(section.slug);
          return (
            <button
              key={section.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${slug}`}
              aria-selected={selected}
              aria-controls={`panel-${slug}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`relative shrink-0 cursor-pointer border-0 bg-transparent px-4 py-3 text-sm transition-colors ${
                selected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Text value={section.label} as="span" />
              <span
                className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-primary transition-transform duration-500 ${
                  selected ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div
          ref={list}
          role="tabpanel"
          id={`panel-${String(current.slug)}`}
          aria-labelledby={`tab-${String(current.slug)}`}
          className="md:col-span-7"
        >
          {current.blurb ? (
            <Text value={current.blurb} as="p" className="display text-xl italic text-muted-foreground" />
          ) : null}
          <ul className="mt-8 list-none p-0">
            {current.dishes.map((dish) => (
              <li key={dish._key} data-dish className="group flex items-baseline gap-4 border-b border-border py-6">
                <div className="flex-1">
                  <Text
                    value={dish.name}
                    as="p"
                    className="display m-0 text-2xl transition-transform duration-500 group-hover:translate-x-2 md:text-3xl"
                  />
                  {dish.note ? <Text value={dish.note} as="p" className="mb-0 mt-1 text-sm text-muted-foreground" /> : null}
                </div>
                {dish.price ? <Text value={dish.price} as="span" className="font-mono text-sm text-primary" /> : null}
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative m-0 hidden aspect-[4/5] overflow-hidden md:col-span-5 md:block">
          {sections.map((section, i) =>
            section.image ? (
              <div
                key={section.id}
                aria-hidden={i !== active}
                className={`absolute inset-0 transition-all duration-[1200ms] ease-out ${
                  i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                }`}
              >
                <Image
                  value={section.image}
                  width={900}
                  height={1125}
                  sizes="(min-width: 768px) 42vw, 100vw"
                  fit="cover"
                  className="fill-img"
                />
              </div>
            ) : null,
          )}
          <figcaption className="eyebrow absolute bottom-4 left-4 rounded-full bg-background/85 px-3 py-1.5 backdrop-blur">
            <Text value={current.label} as="span" />
          </figcaption>
        </figure>
      </div>
    </>
  );
}
