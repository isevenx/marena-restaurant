import { Analytics } from 'fimo-analytics/next';
import { FimoProvider, getLabels } from 'fimo-next';
import { toNextMetadata, toNextViewport } from 'fimo-next/seo';
import { buildSiteSchemas, serializeJsonLd } from 'fimo/seo';
import { getFimoSeo } from 'fimo/seo/server';
import type { ReactNode } from 'react';

import { defaultLocale } from '../locales';

import './globals.css';

export const generateMetadata = () => toNextMetadata(getFimoSeo());
export const generateViewport = () => toNextViewport(getFimoSeo());

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  // Client components (header, menu tabs, booking form) read labels from this snapshot.
  const labels = await getLabels({ locale: defaultLocale });
  return (
    <html lang={defaultLocale}>
      <body>
        {buildSiteSchemas(getFimoSeo()).map((schema) => (
          <script
            key={String(schema['@type'])}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
          />
        ))}
        <FimoProvider labels={labels.snapshot} locale={defaultLocale}>
          {children}
        </FimoProvider>
        <Analytics />
      </body>
    </html>
  );
}
