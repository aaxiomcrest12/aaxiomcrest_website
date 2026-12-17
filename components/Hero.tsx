'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Spot } from './Fx';
import { WhatsAppIcon } from './Chrome';
import { waLink } from '@/lib/config';
const L=['Engineering','Digital','Excellence.'];
const ease=[.22,1,.36,1] as const;
export default function Hero() {
  return (<Spot className="bg-navy grid-bg text-white">
    <div aria-hidden className="absolute -top-40 -right-32 w-[720px] h-[720px] rounded-full bg-emerald/10 blur-3xl"/>
    <div className="wrap relative grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center min-h-[90vh] py-20">
      <div>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.1}} className="font-mono text-xs tracking-[0.35em] text-emerald mb-8">AAXIOMCREST TECHNOLOGIES · EST. 2023</motion.p>
        <h1 className="font-display font-semibold tracking-tight leading-[.95] text-5xl sm:text-6xl md:text-8xl">
          {L.map((t,i)=><span key={t} className="block overflow-hidden pb-2"><motion.span className={`block ${i===2?'shine':''}`} initial={{y:'115%'}} animate={{y:0}} transition={{duration:1.1,delay:.2+i*.15,ease}}>{t}</motion.span></span>)}</h1>
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.9,duration:.9,ease}} className="mt-8 text-lg text-steel max-w-xl">We design and engineer intelligent digital products, enterprise platforms and scalable technology solutions that help businesses move forward.</motion.p>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.1,duration:.9,ease}} className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact/" className="btn bg-emerald text-navy hover:bg-white">Get a Free Quote</Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-110"><WhatsAppIcon size={16}/>WhatsApp Us</a>
          <Link href="/services/" className="btn border border-steel/40 hover:border-emerald hover:text-emerald">Explore Services</Link></motion.div>
      </div>
      <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:1.4,delay:.4,ease}} className="relative aspect-square w-full max-w-[520px] mx-auto" aria-hidden>
        <div className="absolute inset-0 rounded-full border border-steel/20 spin-a"><span className="absolute -top-1.5 left-1/2 w-3 h-3 bg-emerald"/></div>
        <div className="absolute inset-[10%] rounded-full border border-dashed border-steel/30 spin-b"><span className="absolute top-1/2 -right-1.5 w-3 h-3 bg-steel"/></div>
        <div className="absolute inset-[22%] rounded-full border border-emerald/30 spin-a"/>
        <div className="absolute inset-[30%] rounded-full bg-emerald/20 blur-3xl"/>
        <div className="absolute inset-[30%] grid place-items-center bg-white/95 drift shadow-[0_0_80px_rgba(25,183,122,.35)]"><img src="/aaxiomcrest-mark.png" alt="" width={222} height={218} className="w-2/3"/></div>
      </motion.div>
    </div></Spot>);
}
