import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { PageHead, WhatsAppIcon } from '@/components/Chrome';
import { company, waLink } from '@/lib/config';
import { faqs } from '@/lib/data';
import Form from './Form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Talk to AaxiomCrest Technologies about your software project. Call or WhatsApp ${company.phone}.`,
  alternates: { canonical: '/contact/' },
};

export default function Ct() {
  const cards = [
    { icon: <Phone size={22} />, label: 'Call us', value: company.phone, href: company.phoneHref, ext: false },
    { icon: <WhatsAppIcon size={22} />, label: 'WhatsApp', value: company.phone, href: waLink(), ext: true },
    { icon: <Mail size={22} />, label: 'Email', value: company.email, href: `mailto:${company.email}`, ext: false },
  ];
  return (
    <>
      <PageHead title="Let’s Build Something Meaningful." lead="Tell us about your project. We reply within one business day — or chat with us instantly on WhatsApp." crumbs={[['Contact', '/contact/']]} />
      <section className="wrap py-16 grid sm:grid-cols-3 gap-4">
        {cards.map(c => (
          <a key={c.label} href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center gap-4 border border-steel/50 p-6 hover:border-emerald hover:bg-soft transition-colors">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-navy text-emerald group-hover:bg-emerald group-hover:text-navy transition-colors">{c.icon}</span>
            <span className="min-w-0"><span className="block text-sm text-ink/60">{c.label}</span><span className="block font-display text-lg break-all">{c.value}</span></span>
          </a>
        ))}
      </section>
      <section className="wrap pb-20 grid lg:grid-cols-[1.5fr_1fr] gap-16">
        <div>
          <h2 className="h2 mb-8">Send us your requirement</h2>
          <Form />
        </div>
        <aside className="space-y-8">
          <div className="bg-navy text-white p-8">
            <h2 className="font-display text-2xl">Office</h2>
            <ul className="mt-5 space-y-4 text-steel text-sm">
              <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-emerald" />{company.address}</li>
              <li className="flex gap-3"><Clock size={18} className="shrink-0 text-emerald" />{company.hours}</li>
              <li className="flex gap-3"><Phone size={18} className="shrink-0 text-emerald" /><a href={company.phoneHref} className="hover:text-white">{company.phone}</a></li>
            </ul>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white mt-8 w-full justify-center"><WhatsAppIcon size={18} />Start WhatsApp chat</a>
          </div>
          <div>
            <h2 className="font-display text-2xl mb-4">Frequently asked questions</h2>
            <div className="divide-y divide-steel/50 border-y border-steel/50">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">{q}<span className="text-emerald text-xl transition-transform group-open:rotate-45">+</span></summary>
                  <p className="mt-3 text-sm text-ink/70">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
