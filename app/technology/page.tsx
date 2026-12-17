import type { Metadata } from 'next';
import { PageHead, CTA } from '@/components/Chrome';
import { tech } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Technology & Expertise',
  description: 'Our engineering stack across frontend, mobile, backend, data, cloud and AI.',
  alternates: { canonical: '/technology/' },
};

const practices = [
  ['Code quality', 'Peer code reviews, linting and consistent standards on every pull request.'],
  ['Testing', 'Unit, integration and end-to-end tests plus manual QA before every release.'],
  ['Security', 'OWASP practices, encrypted data, role-based access and regular dependency audits.'],
  ['Performance', 'Optimised queries, caching and CDN delivery for fast load times.'],
];

export default function T() {
  return (
    <>
      <PageHead title="Technology & Expertise" lead="A modern, proven stack organised by discipline — chosen for reliability, not hype." crumbs={[['Technology', '/technology/']]} />
      <section className="wrap py-20 grid md:grid-cols-2 gap-10">
        {tech.map(([c, l]) => (
          <div key={c} className="border-t border-steel pt-4">
            <h2 className="font-display text-2xl">{c}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">{l.map(x => <li key={x} className="font-mono text-sm border border-steel/60 px-3 py-1">{x}</li>)}</ul>
          </div>
        ))}
      </section>
      <section className="bg-soft py-20">
        <div className="wrap">
          <h2 className="h2 mb-12">Engineering Practices</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practices.map(([t, d]) => <div key={t} className="bg-white border border-steel/40 p-6"><h3 className="font-display text-xl">{t}</h3><p className="mt-2 text-sm text-ink/70">{d}</p></div>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
