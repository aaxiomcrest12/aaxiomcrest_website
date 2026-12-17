import type { Metadata } from 'next';
import { Mail } from 'lucide-react';
import { PageHead, WhatsAppIcon } from '@/components/Chrome';
import { company, waLink } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join AaxiomCrest Technologies. We are always looking for talented developers, designers and engineers.',
  alternates: { canonical: '/careers/' },
};

const roles = ['Full-Stack Developers (React / Node.js)', 'Mobile App Developers (Flutter / React Native)', 'Java & Python Backend Engineers', 'UI/UX Designers', 'QA & Test Engineers', 'DevOps & Cloud Engineers', 'Interns & Freshers'];
const perks = [['Real projects', 'Work on live products for real clients from day one.'], ['Learning culture', 'Mentorship, code reviews and time to learn new technologies.'], ['Growth', 'Clear paths to grow into senior and lead roles.'], ['Flexibility', 'Hybrid working and a healthy work–life balance.']];

export default function Careers() {
  const subject = encodeURIComponent('Job application — [Role]');
  return (
    <>
      <PageHead title="Build your career with us." lead="We are a growing team of engineers and designers who love building great software." crumbs={[['Careers', '/careers/']]} />
      <section className="wrap py-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="h2 mb-8">Why work with us</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {perks.map(([t, d]) => <div key={t} className="border-t border-steel pt-4"><h3 className="font-display text-xl">{t}</h3><p className="mt-2 text-sm text-ink/70">{d}</p></div>)}
          </div>
        </div>
        <div className="bg-soft p-8 md:p-10">
          <h2 className="font-display text-2xl">Roles we hire for</h2>
          <ul className="mt-5 space-y-3">{roles.map(r => <li key={r} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald" />{r}</li>)}</ul>
          <p className="mt-8 text-ink/70 text-sm">Send your CV with the role in the subject line. We review every application and will contact shortlisted candidates.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${company.email}?subject=${subject}`} className="btn bg-navy text-white hover:bg-emerald hover:text-navy"><Mail size={16} />Email your CV</a>
            <a href={waLink('Hi AaxiomCrest, I would like to apply for a role at your company.')} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-110"><WhatsAppIcon size={16} />Ask on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
