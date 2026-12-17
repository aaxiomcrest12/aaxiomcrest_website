'use client';
import { motion, useScroll, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({children,delay=0,className=''}:{children:ReactNode;delay?:number;className?:string}) {
  return <motion.div className={className} initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}} transition={{duration:.9,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export function Progress() {
  const {scrollYProgress}=useScroll(); const s=useSpring(scrollYProgress,{stiffness:120,damping:30});
  return <motion.div aria-hidden style={{scaleX:s}} className="fixed top-0 inset-x-0 h-[2px] origin-left bg-emerald z-[60]"/>;
}
export function Spot({children,className='',as=0.18}:{children:ReactNode;className?:string;as?:number}) {
  const x=useMotionValue(-300), y=useMotionValue(-300);
  const bg=useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, rgba(25,183,122,${as}), transparent 70%)`;
  return (<div className={`relative overflow-hidden ${className}`} onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set(e.clientX-r.left);y.set(e.clientY-r.top);}}>
    <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{background:bg}}/>{children}</div>);
}
export function Line({className=''}:{className?:string}) {
  return <motion.div aria-hidden className={`h-px bg-emerald origin-left ${className}`} initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.8,ease:[.22,1,.36,1]}}/>;
}
export function Marquee({items}:{items:string[]}) {
  return (<div className="overflow-hidden border-y border-white/10 bg-deep py-5" aria-hidden><div className="mq flex w-max gap-12 font-mono text-sm text-steel">
    {[...items,...items].map((t,i)=><span key={i} className="flex items-center gap-12">{t}<span className="text-emerald">◆</span></span>)}</div></div>);
}
