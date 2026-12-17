import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHead, CTA, WhatsAppIcon } from '@/components/Chrome';
import { solutions } from '@/lib/data';
import { waLink } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Software Solutions',
  description: 'Ready-to-customise business software: websites, e-commerce, CRM, ERP, HRMS, school and hospital management, fintech, delivery apps, AI chatbots and dashboards.',
  alternates: { canonical: '/solutions/' },
};

export default function Solutions() {
  return (
    <>
      <PageHead title="Solutions" lead="Proven platforms we build and tailor to your business — launch faster, with less risk." crumbs={[['Solutions', '/solutions/']]} />
      <section className="wrap py-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {solutions.map(s => (
          <div key={s.title} className="flex flex-col border border-steel/50 p-8 hover:border-emerald transition-colors">
            <h2 className="font-display text-2xl">{s.title}</h2>
            <p className="mt-2 text-ink/70 flex-1">{s.desc}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
              <a href={waLink(`Hi AaxiomCrest, I'm interested in ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#128C7E] hover:underline"><WhatsAppIcon size={15} />Enquire</a>
              <Link href={`/services/${s.service}/`} className="inline-flex items-center gap-1 text-navy hover:text-emerald">Related service <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        ))}
      </section>
      <CTA title="Need Something Different?" text="Every business is unique. Tell us what you need and we will design a solution around it." />
    </>
  );
}
