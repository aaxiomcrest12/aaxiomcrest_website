import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = { alternates: { canonical: '/' } };
import Hero from '@/components/Hero';
import { CTA } from '@/components/Chrome';
import { Reveal, Spot, Line, Marquee } from '@/components/Fx';
import { services, process, industries, tech, why } from '@/lib/data';
export default function Home() {
  const all=tech.flatMap(([,l])=>l);
  return (<>
  <Hero/>
  <Marquee items={[...new Set(all)]}/>
  <section className="wrap py-32 grid md:grid-cols-2 gap-16"><Reveal><h2 className="h2">Technology Built Around What&rsquo;s Next.</h2></Reveal>
    <Reveal delay={.15}><p className="text-xl text-ink/75 leading-relaxed">At AaxiomCrest Technologies, we transform complex business challenges into intelligent digital solutions. Our engineering approach combines strategic thinking, modern technologies and disciplined execution to create software that is designed for scale.</p></Reveal></section>
  <section className="bg-navy text-white py-32"><div className="wrap"><Reveal><div className="flex flex-wrap items-end justify-between gap-6 mb-16"><h2 className="h2">Our Capabilities</h2><Link href="/services/" className="text-emerald hover:text-white font-medium">View all {services.length} services &rarr;</Link></div></Reveal>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">{services.slice(0,6).map((s,i)=>
      <Reveal key={s.slug} delay={(i%3)*.1}><Spot className="bg-navy h-full"><Link href={`/services/${s.slug}/`} className="group relative block p-10 h-full min-h-[280px]">
        <span className="font-mono text-xs text-steel">{String(i+1).padStart(2,'0')}</span>
        <h3 className="font-display text-2xl font-semibold mt-12 group-hover:text-emerald transition-colors">{s.title}</h3>
        <p className="mt-3 text-sm text-steel">{s.desc}</p>
        <span className="absolute left-10 bottom-0 h-px w-0 bg-emerald transition-all duration-700 group-hover:w-[calc(100%-5rem)]"/>
        <span className="absolute right-10 top-10 text-emerald opacity-0 translate-x-[-8px] group-hover:opacity-100 group-hover:translate-x-0 transition">Explore</span></Link></Spot></Reveal>)}</div></div></section>
  <section className="wrap py-32"><Reveal><h2 className="h2 mb-6">From Vision to Engineering.</h2></Reveal><Line className="mb-12"/>
    <ol className="grid md:grid-cols-4 gap-10">{process.map(([t,d],i)=><li key={t}><Reveal delay={i*.15}><span className="font-mono text-sm text-emerald">0{i+1}</span><h3 className="font-display text-3xl mt-3">{t}</h3><p className="mt-3 text-ink/70">{d}</p></Reveal></li>)}</ol></section>
  <section className="bg-soft py-32"><div className="wrap"><Reveal><h2 className="h2 mb-16">Industries We Engineer For</h2></Reveal>
    <div className="border-t border-steel/60">{industries.map(x=><Link href="/industries/" key={x.title} className="group relative block border-b border-steel/60 py-8 overflow-hidden">
      <span aria-hidden className="absolute inset-y-0 left-0 w-0 bg-navy transition-all duration-700 group-hover:w-full"/>
      <div className="relative flex flex-wrap items-baseline justify-between gap-4 px-2 transition-colors group-hover:text-white"><h3 className="font-display text-3xl md:text-4xl">{x.title}</h3>
      <p className="max-w-md text-sm text-ink/60 group-hover:text-steel">{x.desc}</p></div></Link>)}</div></div></section>
  <section className="bg-deep text-white py-32"><div className="wrap"><Reveal><h2 className="h2 mb-16">Technology Expertise</h2></Reveal>
    <div className="grid md:grid-cols-5 gap-8">{tech.map(([c,l],i)=><Reveal key={c} delay={i*.08}><h3 className="font-display border-b border-emerald/60 pb-3 mb-4">{c}</h3><ul className="font-mono text-sm text-steel space-y-2">{l.map(x=><li key={x}>{x}</li>)}</ul></Reveal>)}</div></div></section>
  <section className="wrap py-32"><Reveal><h2 className="h2 max-w-3xl">Engineering With Purpose. Delivering With Precision.</h2></Reveal>
    <ul className="mt-16 grid md:grid-cols-2 gap-x-16">{why.map((w,i)=><li key={w} className="border-t border-steel/60 py-6"><Reveal delay={(i%2)*.1}><span className="flex items-baseline gap-4 font-display text-xl md:text-2xl"><span className="font-mono text-sm text-emerald">{String(i+1).padStart(2,'0')}</span>{w}</span></Reveal></li>)}</ul></section>
  <CTA/></>);
}
