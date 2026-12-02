import { createFimo, getLabels, Image, Text } from 'fimo-next';
import { toNextMetadata, toNextViewport } from 'fimo-next/seo';
import { getFimoSeo } from 'fimo/seo/server';

import { MaskLine } from '@/components/heading-lines';
import { MarenaMotion } from '@/components/marena-motion';
import { MenuTabs } from '@/components/menu-tabs';
import { Reservation } from '@/components/reservation';
import { SiteHeader } from '@/components/site-header';
import { defaultLocale } from '@/locales';
import { content } from '@/schemas';
import * as HomePage from '@/schemas/HomePage';
import * as MenuSection from '@/schemas/MenuSection';
import * as SiteSettings from '@/schemas/SiteSettings';

export const generateMetadata = () => toNextMetadata(getFimoSeo({ pathname: '/' }));
export const generateViewport = () => toNextViewport(getFimoSeo({ pathname: '/' }));

export default async function HomeRoute() {
  const fimo = createFimo({ content, locale: defaultLocale });
  const [home, settings, menu, labels] = await Promise.all([
    fimo.homePage.get(),
    fimo.siteSettings.get(),
    fimo.menuSections.list({ sort: ['position'], limit: 20 }),
    getLabels({ locale: defaultLocale }),
  ]);
  const { t } = labels;

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        <Text value={t('nav.skip')} as="span" />
      </a>

      <SiteHeader settings={SiteSettings.serialize(settings)} />

      <main id="main">
        {/* HERO */}
        <section id="top" data-hero className="relative h-[100dvh] min-h-[620px] overflow-hidden bg-secondary">
          <div data-hero-img className="absolute inset-0" style={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}>
            <Image
              value={home.heroImage}
              width={2048}
              height={1365}
              sizes="100vw"
              fit="cover"
              loading="eager"
              className="fill-img"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(192_45%_8%/0.85)] via-[hsl(192_45%_10%/0.15)] to-[hsl(192_45%_10%/0.45)]" />
          </div>
          <div
            data-hero-title
            className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 text-[hsl(36_50%_96%)] md:px-10 md:pb-14"
          >
            <Text value={home.heroEyebrow} as="p" data-hero-fade="" className="eyebrow mb-4 text-accent" />
            <Text
              value={settings.brandName}
              as="h1"
              data-hero-letters=""
              className="display overflow-hidden text-[23vw] leading-[0.82] font-light md:text-[19vw]"
            />
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <Text
                value={home.heroTagline}
                as="p"
                data-hero-fade=""
                className="display max-w-md text-xl italic font-light md:text-2xl"
              />
              <div data-hero-fade className="flex shrink-0 gap-3 whitespace-nowrap">
                <a
                  href="#reserve"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.04]"
                >
                  <Text value={t('hero.reserve')} as="span" />
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
                <a
                  href="#menu"
                  className="rounded-full border border-[hsl(36_50%_96%/0.5)] px-6 py-3.5 text-sm backdrop-blur-sm transition-colors hover:bg-[hsl(36_50%_96%/0.15)]"
                >
                  <Text value={t('hero.menu')} as="span" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* THE ROOM */}
        <section id="story" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
          <div className="grid gap-10 md:grid-cols-12">
            <Text value={home.roomEyebrow} as="p" className="eyebrow text-primary md:col-span-3" />
            <Text
              value={home.manifesto}
              as="p"
              data-manifesto=""
              className="display text-3xl leading-[1.15] md:col-span-9 md:text-6xl"
            />
          </div>
          <div className="mt-24 grid gap-6 md:grid-cols-12 md:gap-10">
            <figure data-clip className="m-0 aspect-[4/5] overflow-hidden rounded-[2px] md:col-span-7 md:aspect-[5/4]">
              <Image
                value={home.roomImage}
                width={1400}
                height={1120}
                sizes="(min-width: 768px) 58vw, 100vw"
                fit="cover"
                className="fill-img"
              />
            </figure>
            <div className="flex flex-col justify-end gap-8 md:col-span-4 md:col-start-9">
              <dl className="m-0 grid grid-cols-2 gap-6 border-t border-border pt-6">
                {home.stats.map((stat) => (
                  <div key={stat._key} data-fade>
                    <Text value={stat.value} as="dt" className="display text-5xl text-primary" />
                    <Text value={stat.label} as="dd" className="ml-0 mt-1 text-sm text-muted-foreground" />
                  </div>
                ))}
              </dl>
              <Text value={home.roomNote} as="p" data-fade="" className="leading-relaxed text-muted-foreground" />
            </div>
          </div>
        </section>

        {/* AN EVENING */}
        <section id="evening" data-evening className="relative overflow-hidden bg-secondary text-secondary-foreground">
          <div
            data-sun
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[8%] h-[38vmin] w-[38vmin] -translate-x-1/2 rounded-full bg-accent opacity-80 blur-[2px]"
          />
          <div
            data-track
            className="relative flex flex-col gap-16 px-5 py-24 md:h-[100dvh] md:w-max md:flex-row md:items-center md:gap-[6vw] md:px-[8vw] md:py-0"
          >
            <div className="md:w-[34vw] md:shrink-0">
              <Text value={home.eveningEyebrow} as="p" className="eyebrow text-accent" />
              <h2 data-reveal-lines className="display mt-6 text-5xl leading-[0.95] font-normal md:text-7xl">
                <MaskLine value={home.eveningHeading} />
                <MaskLine value={home.eveningHeadingAccent} className="italic text-accent" />
              </h2>
              <Text value={home.eveningIntro} as="p" className="mt-6 max-w-sm opacity-75" />
            </div>
            {home.moments.map((moment, i) => (
              <article
                key={moment._key}
                className={`group md:w-[30vw] md:shrink-0 ${i % 2 ? 'md:translate-y-[8vh]' : 'md:-translate-y-[6vh]'}`}
              >
                <div data-panel className="aspect-[4/5] overflow-hidden">
                  {moment.image ? (
                    <Image
                      value={moment.image}
                      width={800}
                      height={1000}
                      sizes="(min-width: 768px) 30vw, 100vw"
                      fit="cover"
                      className="fill-img transition-[filter] duration-700 group-hover:saturate-[1.25]"
                    />
                  ) : null}
                </div>
                <Text value={moment.time} as="p" className="eyebrow mt-5 text-accent" />
                <Text value={moment.title} as="h3" className="display mt-2 text-3xl font-normal" />
                {moment.body ? <Text value={moment.body} as="p" className="mt-2 max-w-xs text-sm opacity-70" /> : null}
              </article>
            ))}
          </div>
        </section>

        {/* MENU */}
        <section id="menu" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <Text value={home.menuEyebrow} as="p" className="eyebrow text-primary" />
              <h2 data-reveal-lines className="display mt-6 text-6xl leading-[0.9] font-normal md:text-8xl">
                <MaskLine value={home.menuHeading} />
                <MaskLine value={home.menuHeadingAccent} className="italic text-primary" />
              </h2>
            </div>
            <Text value={home.menuNote} as="p" className="max-w-xs text-sm text-muted-foreground" />
          </div>
          <MenuTabs sections={MenuSection.serialize(menu.items)} />
        </section>

        {/* KITCHEN */}
        <section id="kitchen" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <figure data-clip className="relative m-0 aspect-[3/4] overflow-hidden md:col-span-5">
              <Image
                value={home.kitchenImage}
                width={900}
                height={1200}
                sizes="(min-width: 768px) 42vw, 100vw"
                fit="cover"
                className="fill-img"
              />
            </figure>
            <div className="md:col-span-6 md:col-start-7">
              <Text value={home.kitchenEyebrow} as="p" className="eyebrow text-primary" />
              <h2 data-reveal-lines className="display mt-6 text-5xl leading-[0.95] font-normal md:text-7xl">
                <MaskLine value={home.kitchenHeading} />
                <MaskLine value={home.kitchenHeadingAccent} className="italic text-primary" />
              </h2>
              <Text
                value={home.kitchenQuote}
                as="blockquote"
                data-fade=""
                className="display mx-0 mt-10 border-l-2 border-primary pl-6 text-2xl italic font-light leading-snug"
              />
              <Text value={home.kitchenQuoteBy} as="p" data-fade="" className="eyebrow mt-5 text-muted-foreground" />
              <div data-fade className="mt-12 grid grid-cols-2 gap-6 text-sm">
                {home.kitchenFeatures.map((feature) => (
                  <div key={feature._key}>
                    <Text value={feature.title} as="p" className="display text-xl" />
                    {feature.body ? <Text value={feature.body} as="p" className="mt-1 text-muted-foreground" /> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRESS */}
        <section aria-label={String(t('press.aria'))} className="overflow-hidden border-y border-border py-8">
          <div data-marquee className="flex w-max gap-16 whitespace-nowrap">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-16" aria-hidden={copy === 1}>
                {home.pressQuotes.map((press) => (
                  <span key={press._key} className="display text-2xl italic font-light md:text-3xl">
                    <Text value={press.quote} as="span" />{' '}
                    {press.source ? <Text value={press.source} as="span" /> : null}
                    <span className="mx-6 not-italic text-primary">&#10022;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* RESERVE */}
        <section id="reserve" className="relative overflow-hidden py-28 md:py-40">
          <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:grid-cols-12 md:px-10">
            <div className="md:col-span-5">
              <Text value={home.reserveEyebrow} as="p" className="eyebrow text-primary" />
              <h2 data-reveal-lines className="display mt-6 text-6xl leading-[0.9] font-normal md:text-7xl">
                <MaskLine value={home.reserveHeading} />
              </h2>
              <Text value={home.reserveIntro} as="p" data-fade="" className="mt-6 max-w-sm text-muted-foreground" />
              <div
                data-fade
                role="note"
                className="mt-8 flex items-start gap-3 rounded-md border border-accent/60 bg-accent/15 p-4 text-sm"
              >
                <span aria-hidden className="mt-0.5 text-primary">
                  &#9432;
                </span>
                <p className="m-0">
                  <Text value={home.reserveNoticeTitle} as="strong" className="font-medium" />{' '}
                  <Text value={home.reserveNotice} as="span" />
                </p>
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Reservation home={HomePage.serialize(home)} />
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section className="bg-secondary text-secondary-foreground">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10">
            <div className="md:col-span-6">
              <h2 data-reveal-lines className="display m-0 text-6xl leading-[0.9] font-normal md:text-8xl">
                <MaskLine value={home.visitHeading} />
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm md:col-span-6">
              <div>
                <Text value={t('visit.findUs')} as="p" className="eyebrow text-accent" />
                <Text value={settings.address} as="p" className="pre-line mt-3 leading-relaxed opacity-80" />
              </div>
              <div>
                <Text value={t('visit.hours')} as="p" className="eyebrow text-accent" />
                <Text value={settings.hours} as="p" className="pre-line mt-3 leading-relaxed opacity-80" />
              </div>
              <div>
                <Text value={t('visit.write')} as="p" className="eyebrow text-accent" />
                <a href={`mailto:${String(settings.email)}`} className="link-u mt-3 inline-block opacity-80">
                  <Text value={settings.email} as="span" />
                </a>
              </div>
              <div>
                <Text value={t('visit.follow')} as="p" className="eyebrow text-accent" />
                <Text value={settings.social} as="p" className="mt-3 opacity-80" />
              </div>
            </div>
          </div>
          <footer className="border-t border-[hsl(36_45%_93%/0.15)]">
            <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-xs opacity-60 md:flex-row md:justify-between md:px-10">
              <Text value={settings.footerNote} as="p" className="m-0" />
              <a href="#top" className="link-u inline-flex items-center gap-1 self-start">
                <Text value={t('footer.backToTop')} as="span" /> <span aria-hidden>&nearr;</span>
              </a>
            </div>
          </footer>
        </section>
      </main>

      {String(settings.demoBadge) ? (
        <div className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur md:flex">
          <span aria-hidden>&#9432;</span>
          <Text value={settings.demoBadge} as="span" />
        </div>
      ) : null}

      <MarenaMotion />
    </div>
  );
}
