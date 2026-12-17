import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHead, CTA } from '@/components/Chrome';
import { services, engagement } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Software Development Services',
  description: 'Custom software, web and mobile app development, ERP, fintech, cloud & DevOps, AI and UI/UX design services by AaxiomCrest Technologies.',
  alternates: { canonical: '/services/' },
};

export default function Services() {
  return (
    <>
      <PageHead title="Services" lead={`${services.length} engineering disciplines, delivered as one coordinated team — from idea to launch and beyond.`} crumbs={[['Services', '/services/']]} />
      <section className="wrap py-20 grid gap-px bg-steel/40 sm:grid-cols-2 lg:grid-cols-4 border border-steel/40">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}/`} className="group bg-white p-8 flex flex-col min-h-[260px] hover:bg-navy hover:text-white transition-colors">
            <span className="font-mono text-xs text-emerald">{String(i + 1).padStart(2, '0')}</span>
            <h2 className="font-display text-xl font-semibold mt-6">{s.title}</h2>
            <p className="mt-3 text-sm text-ink/70 group-hover:text-steel flex-1">{s.desc}</p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-emerald">Learn more <ArrowUpRight size={15} /></span>
          </Link>
        ))}
      </section>
      <section className="bg-soft py-20">
        <div className="wrap">
          <h2 className="h2 mb-4">Engagement Models</h2>
          <p className="text-ink/70 max-w-2xl mb-12">Choose the way of working that suits your budget and stage of growth.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {engagement.map(e => (
              <div key={e.title} className="bg-white border border-steel/40 p-8">
                <h3 className="font-display text-2xl">{e.title}</h3>
                <p className="mt-3 text-ink/70">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
