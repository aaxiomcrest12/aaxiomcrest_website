import type { Metadata } from 'next';
import { PageHead, CTA } from '@/components/Chrome';
import { why, process } from '@/lib/data';
import { company } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'AaxiomCrest Technologies is a software development company building intelligent digital products and enterprise platforms.',
  alternates: { canonical: '/about/' },
};

const blocks = [
  ['Who We Are', 'Founded in 2023, AaxiomCrest Technologies is a software development and digital engineering company. We build custom software, web and mobile applications, enterprise platforms and AI-powered solutions for startups, SMEs and enterprises.'],
  ['Our Vision', 'To be a trusted engineering partner for businesses turning ambitious ideas into reliable digital products.'],
  ['Our Mission', 'To combine product thinking, engineering expertise and modern technologies to deliver dependable software that creates measurable business value.'],
  ['Engineering Philosophy', 'Architecture first, simplicity in design, and software built to be maintained for years — not rewritten in months.'],
  ['How We Work', 'Close collaboration, clear milestones and transparent communication from discovery to launch and ongoing evolution.'],
  ['Commitment to Quality', 'Code reviews, automated testing and secure-by-design practices shape every delivery.'],
];

export default function About() {
  return (
    <>
      <PageHead title="Engineering technology that moves businesses forward." lead={`Founded in ${company.founded} — who we are, what we believe and how we build.`} crumbs={[['About', '/about/']]} />
      <section className="wrap py-20 grid md:grid-cols-2 gap-x-16 gap-y-12">
        {blocks.map(([t, d]) => <div key={t} className="border-t border-steel pt-5"><h2 className="font-display text-2xl">{t}</h2><p className="mt-3 text-ink/70 leading-relaxed">{d}</p></div>)}
      </section>
      <section className="bg-soft py-20">
        <div className="wrap">
          <h2 className="h2 mb-12">Why Clients Choose Us</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {why.map((w, i) => <li key={w} className="bg-white border border-steel/40 p-6"><span className="font-mono text-sm text-emerald">{String(i + 1).padStart(2, '0')}</span><p className="font-display text-lg mt-3">{w}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="wrap py-20">
        <h2 className="h2 mb-12">Our Process</h2>
        <ol className="grid md:grid-cols-4 gap-8">
          {process.map(([t, d], i) => <li key={t} className="border-t-2 border-emerald pt-5"><span className="font-mono text-sm text-emerald">0{i + 1}</span><h3 className="font-display text-2xl mt-2">{t}</h3><p className="mt-2 text-ink/70 text-sm">{d}</p></li>)}
        </ol>
      </section>
      <CTA />
    </>
  );
}
