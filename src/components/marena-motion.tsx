'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useLayoutEffect } from 'react';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Page-wide scroll choreography from the original prototype. Renders nothing:
 * it finds the data-* hooks in the server-rendered page and animates them.
 * Everything is skipped when the visitor prefers reduced motion.
 */
export function MarenaMotion() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero entrance: the photo opens from a pill, the wordmark rises letter by letter.
        const heroTitle = document.querySelector<HTMLElement>('[data-hero-letters]');
        const letters = heroTitle ? SplitText.create(heroTitle, { type: 'chars' }).chars : [];
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('[data-hero-img]', { clipPath: 'inset(18% 22% 18% 22% round 999px)', scale: 1.25, duration: 2.2 })
          .from(letters, { yPercent: 110, rotate: 6, stagger: 0.06, duration: 1.4 }, '-=1.6')
          .from('[data-hero-fade]', { y: 24, opacity: 0, stagger: 0.1, duration: 1.1 }, '-=1')
          .from('[data-nav]', { y: -30, opacity: 0, duration: 1 }, '-=1');

        gsap.to('[data-hero-img] img', {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-hero-title]', {
          yPercent: -40,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true },
        });

        // Headings rise line by line out of their masks.
        gsap.utils.toArray<HTMLElement>('[data-reveal-lines]').forEach((el) => {
          gsap.from(el.querySelectorAll('[data-line]'), {
            yPercent: 115,
            duration: 1.3,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          });
        });

        // The manifesto lights up word by word as it scrolls past.
        const manifesto = document.querySelector<HTMLElement>('[data-manifesto]');
        if (manifesto) {
          const words = SplitText.create(manifesto, { type: 'words' }).words;
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: 'none',
              scrollTrigger: { trigger: manifesto, start: 'top 75%', end: 'bottom 45%', scrub: true },
            },
          );
        }

        // Images wipe up into view, then drift inside their frames.
        gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
          gsap.from(el, {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1.6,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          });
          const inner = el.querySelector('img');
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -10, scale: 1.18 },
              {
                yPercent: 10,
                scale: 1.18,
                ease: 'none',
                scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          }
        });

        // The evening scrolls sideways on desktop while the sun sets.
        mm.add('(min-width: 900px)', () => {
          const track = document.querySelector<HTMLElement>('[data-track]');
          const wrap = document.querySelector<HTMLElement>('[data-evening]');
          if (!track || !wrap) return;
          const distance = () => track.scrollWidth - window.innerWidth;
          const horizontal = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          gsap.to('[data-sun]', {
            backgroundColor: 'hsl(14 72% 52%)',
            scale: 0.55,
            yPercent: 180,
            ease: 'none',
            scrollTrigger: { trigger: wrap, start: 'top top', end: () => `+=${distance()}`, scrub: true },
          });
          gsap.utils.toArray<HTMLElement>('[data-panel] img').forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.3 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: img,
                  containerAnimation: horizontal,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            );
          });
        });

        // Press quotes drift by.
        gsap.to('[data-marquee]', { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
      });
    });

    // Images load after first paint; re-measure once they have.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
