import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PageHead, CTA } from '@/components/Chrome';
import { industries } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Software solutions for fintech, education, healthcare, retail, enterprise operations and agriculture.',
  alternates: { canonical: '/industries/' },
};

export default function Industries() {
  return (
    <>
      <PageHead title="Industries" lead="Domain-aware engineering for the sectors we build in." crumbs={[['Industries', '/industries/']]} />
      <section className="wrap py-20">
        {industries.map((i, n) => (
          <div key={i.title} className="grid md:grid-cols-3 gap-6 border-t border-steel py-12">
            <div><span className="font-mono text-sm text-emerald">{String(n + 1).padStart(2, '0')}</span><h2 className="font-display text-3xl mt-2">{i.title}</h2></div>
            <div className="md:col-span-2">
              <p className="text-lg text-ink/75">{i.desc}</p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">{i.points.map(p => <li key={p} className="flex gap-3 text-ink/75"><Check size={18} className="mt-0.5 shrink-0 text-emerald" />{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </section>
      <CTA />
    </>
  );
}
