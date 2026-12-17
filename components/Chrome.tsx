'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, MapPin, Clock, ChevronRight } from 'lucide-react';
import { company, nav, waLink } from '@/lib/config';
import { services } from '@/lib/data';

export function WhatsAppIcon({ size = 20, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src={company.logoSrc} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
      <span className="leading-none">
        <span className={`block font-display font-bold tracking-[0.16em] text-[17px] ${light ? 'text-white' : 'text-navy'}`}>AAXIOMCREST</span>
        <span className="block font-mono text-[9px] tracking-[0.42em] text-emerald mt-1">TECHNOLOGIES</span>
      </span>
    </span>
  );
}

const norm = (p: string) => (p.endsWith('/') ? p : p + '/');

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname() || '/';
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  const active = (h: string) => (h === '/' ? path === '/' : norm(path).startsWith(h));
  return (
    <header className="sticky top-0 z-50 bg-navy/90 backdrop-blur-xl border-b border-white/10">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label={`${company.name} home`}><Logo /></Link>
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary">
          {nav.filter(([l]) => l !== 'Contact').map(([l, h]) => (
            <Link key={h} href={h} aria-current={active(h) ? 'page' : undefined}
              className={`text-sm transition-colors ${active(h) ? 'text-white' : 'text-steel hover:text-white'}`}>{l}</Link>
          ))}
        </nav>
        <div className="hidden xl:flex items-center gap-3">
          <a href={company.phoneHref} className="flex items-center gap-2 text-sm text-steel hover:text-white"><Phone size={15} />{company.phone}</a>
          <Link href="/contact/" className="btn bg-emerald text-navy hover:bg-white">Let&rsquo;s Talk</Link>
        </div>
        <div className="flex xl:hidden items-center gap-1">
          <a href={company.phoneHref} aria-label={`Call ${company.phone}`} className="p-2 text-white"><Phone size={20} /></a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="p-2 text-[#25D366]"><WhatsAppIcon size={22} /></a>
          <button className="p-2 text-white" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="xl:hidden bg-navy border-t border-white/10 h-[calc(100dvh-4rem)] overflow-y-auto" aria-label="Mobile">
          <div className="wrap py-4 grid gap-1">
            {nav.map(([l, h]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={active(h) ? 'page' : undefined}
                className={`py-3 text-lg font-display border-b border-white/10 ${active(h) ? 'text-emerald' : 'text-white'}`}>{l}</Link>
            ))}
            <div className="grid grid-cols-2 gap-3 mt-5">
              <a href={company.phoneHref} className="btn bg-white text-navy justify-center"><Phone size={16} />Call Now</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white justify-center"><WhatsAppIcon size={16} />WhatsApp</a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-steel">
      <div className="wrap py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label={`${company.name} home`}><Logo /></Link>
          <p className="mt-4 text-sm leading-relaxed">{company.description}</p>
          <p className="mt-3 font-mono text-xs tracking-[0.2em] text-emerald">ESTABLISHED {company.founded}</p>
          <div className="flex gap-3 mt-5">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white px-4 py-2"><WhatsAppIcon size={16} />WhatsApp</a>
            <a href={company.phoneHref} className="btn border border-steel/40 text-white hover:border-emerald px-4 py-2"><Phone size={15} />Call</a>
          </div>
        </div>
        <div>
          <h3 className="text-white font-display mb-3">Company</h3>
          <ul className="space-y-2 text-sm">{nav.map(([l, h]) => <li key={h}><Link className="hover:text-white" href={h}>{l}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="text-white font-display mb-3">Services</h3>
          <ul className="space-y-2 text-sm">{services.map(s => <li key={s.slug}><Link className="hover:text-white" href={`/services/${s.slug}/`}>{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="text-white font-display mb-3">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            <li><a className="flex gap-2 hover:text-white" href={company.phoneHref}><Phone size={16} className="mt-0.5 shrink-0 text-emerald" />{company.phone}</a></li>
            <li><a className="flex gap-2 hover:text-white" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16} className="mt-0.5 shrink-0 text-emerald" />WhatsApp: {company.phone}</a></li>
            <li><a className="flex gap-2 hover:text-white break-all" href={`mailto:${company.email}`}><Mail size={16} className="mt-0.5 shrink-0 text-emerald" />{company.email}</a></li>
            <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-emerald" />{company.hours}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-emerald" />{company.address}</li>
            {(company.linkedin || company.instagram) && (
              <li className="flex gap-4 pt-2">
                {company.linkedin && <a className="hover:text-white" href={company.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a>}
                {company.instagram && <a className="hover:text-white" href={company.instagram} rel="noopener noreferrer" target="_blank">Instagram</a>}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-6 flex flex-wrap justify-between gap-3 text-xs">
          <span>&copy; {company.founded}–{new Date().getFullYear()} {company.name}. All rights reserved. Est. {company.founded}.</span>
          <span className="flex gap-5"><Link href="/privacy/" className="hover:text-white">Privacy Policy</Link><Link href="/terms/" className="hover:text-white">Terms of Use</Link></span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label={`Chat with us on WhatsApp at ${company.phone}`}
        className="group flex items-center gap-2 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 p-3.5 hover:pr-5 transition-all">
        <span className="absolute inline-flex h-12 w-12 rounded-full bg-[#25D366] opacity-40 animate-ping motion-reduce:hidden" aria-hidden />
        <WhatsAppIcon size={26} className="relative" />
        <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 group-hover:max-w-[140px]">Chat with us</span>
      </a>
    </div>
  );
}

export function CTA({ title = 'Have an Ambitious Idea? Let\u2019s Engineer It.', text = 'Whether you\u2019re building a new digital product or transforming an existing business platform, talk to our team today. Free consultation, estimate within 48 hours.', label = 'Get a Free Quote' }) {
  return (
    <section className="bg-navy grid-bg text-white">
      <div className="wrap py-24 md:py-32 max-w-4xl">
        <h2 className="h2">{title}</h2>
        <p className="mt-6 text-steel text-lg max-w-2xl">{text}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact/" className="btn bg-emerald text-navy hover:bg-white">{label}<ArrowUpRight size={16} /></Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-110"><WhatsAppIcon size={16} />WhatsApp Us</a>
          <a href={company.phoneHref} className="btn border border-steel/40 hover:border-emerald hover:text-emerald"><Phone size={16} />{company.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ title, lead, crumbs = [] }: { title: string; lead: string; crumbs?: [string, string][] }) {
  return (
    <section className="bg-navy grid-bg text-white">
      <div className="wrap py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs font-mono text-steel">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            {crumbs.map(([l, h], i) => (
              <li key={h} className="flex items-center gap-1"><ChevronRight size={12} />
                {i === crumbs.length - 1 ? <span aria-current="page" className="text-emerald">{l}</span> : <Link href={h} className="hover:text-white">{l}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="h1 max-w-4xl">{title}</h1>
        <p className="mt-6 text-steel text-lg max-w-2xl">{lead}</p>
      </div>
    </section>
  );
}
