import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './globals.css';
import { Nav, Footer, FloatingContact } from '@/components/Chrome';
import { Progress } from '@/components/Fx';
import { company } from '@/lib/config';


export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: `${company.name} | ${company.tagline}`, template: `%s | ${company.name}` },
  description: company.description,
  keywords: ['software development company', 'custom software development', 'web development', 'mobile app development', 'ERP development', 'fintech software', 'AI solutions', 'IT company India'],
  openGraph: { title: company.name, description: company.description, url: company.url, siteName: company.name, type: 'website', locale: 'en_IN', images: [{ url: '/logo.png', width: 500, height: 500, alt: company.name }] },
  twitter: { card: 'summary', title: company.name, description: company.description, images: ['/logo.png'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#000435', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: company.url,
  foundingDate: String(company.founded),
  logo: `${company.url}/logo.png`,
  email: company.email,
  telephone: company.phone.replace(/\s/g, ''),
  description: company.description,
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  contactPoint: [{ '@type': 'ContactPoint', telephone: company.phone.replace(/\s/g, ''), contactType: 'sales', areaServed: 'Worldwide', availableLanguage: ['English', 'Hindi', 'Telugu'] }],
};

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:bg-white focus:p-3">Skip to content</a>
        <Progress />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
