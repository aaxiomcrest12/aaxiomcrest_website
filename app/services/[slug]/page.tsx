import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ArrowUpRight, Phone } from 'lucide-react';
import { PageHead, CTA, WhatsAppIcon } from '@/components/Chrome';
import { services, process } from '@/lib/data';
import { company, waLink } from '@/lib/config';

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = services.find(x => x.slug === params.slug);
  if (!s) return {};
  return { title: s.title, description: `${s.desc} ${s.intro}`.slice(0, 158), alternates: { canonical: `/services/${s.slug}/` } };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = services.find(x => x.slug === params.slug);
  if (!s) notFound();
  const others = services.filter(x => x.slug !== s.slug).slice(0, 3);
  const msg = `Hi AaxiomCrest, I'm interested in ${s.title}. Can we discuss my project?`;
  return (
    <>
      <PageHead title={s.title} lead={s.desc} crumbs={[['Services', '/services/'], [s.title, `/services/${s.slug}/`]]} />

      <section className="wrap py-20 grid lg:grid-cols-[1.4fr_1fr] gap-16">
        <div>
          <p className="text-xl leading-relaxed text-ink/80">{s.intro}</p>
          <div className="grid sm:grid-cols-2 gap-10 mt-14">
            <div>
              <h2 className="font-display text-2xl border-b border-steel pb-3 mb-5">Challenges we solve</h2>
              <ul className="space-y-3">{s.challenges.map(c => <li key={c} className="flex gap-3 text-ink/75"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald" />{c}</li>)}</ul>
            </div>
            <div>
              <h2 className="font-display text-2xl border-b border-steel pb-3 mb-5">What we deliver</h2>
              <ul className="space-y-3">{s.deliverables.map(c => <li key={c} className="flex gap-3 text-ink/75"><Check size={18} className="mt-0.5 shrink-0 text-emerald" />{c}</li>)}</ul>
            </div>
          </div>
          <div className="mt-14">
            <h2 className="font-display text-2xl border-b border-steel pb-3 mb-5">Technologies</h2>
            <ul className="flex flex-wrap gap-2">{s.stack.map(t => <li key={t} className="font-mono text-sm border border-steel/60 px-3 py-1">{t}</li>)}</ul>
          </div>
          <div className="mt-14">
            <h2 className="font-display text-2xl border-b border-steel pb-3 mb-5">Typical applications</h2>
            <ul className="grid sm:grid-cols-2 gap-3">{s.applications.map(a => <li key={a} className="bg-soft px-4 py-3 font-medium">{a}</li>)}</ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 self-start bg-navy text-white p-8">
          <h2 className="font-display text-2xl">Discuss your {s.title.toLowerCase()} project</h2>
          <p className="mt-3 text-steel text-sm">Free consultation. Detailed estimate within 48 hours. NDA on request.</p>
          <div className="mt-8 grid gap-3">
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white justify-center"><WhatsAppIcon size={18} />Chat on WhatsApp</a>
            <a href={company.phoneHref} className="btn bg-white text-navy justify-center"><Phone size={16} />Call {company.phone}</a>
            <Link href="/contact/" className="btn border border-steel/40 justify-center hover:border-emerald hover:text-emerald">Send an enquiry</Link>
          </div>
        </aside>
      </section>

      <section className="bg-soft py-20">
        <div className="wrap">
          <h2 className="h2 mb-12">How we deliver</h2>
          <ol className="grid md:grid-cols-4 gap-8">
            {process.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-emerald pt-5"><span className="font-mono text-sm text-emerald">0{i + 1}</span><h3 className="font-display text-2xl mt-2">{t}</h3><p className="mt-2 text-ink/70 text-sm">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-20">
        <h2 className="h2 mb-10">Related services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {others.map(o => (
            <Link key={o.slug} href={`/services/${o.slug}/`} className="group border border-steel/50 p-8 hover:border-emerald transition-colors">
              <h3 className="font-display text-xl">{o.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{o.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-emerald">Learn more <ArrowUpRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
