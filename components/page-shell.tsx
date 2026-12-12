"use client";
import {useRef} from "react";
import {motion,useReducedMotion,useScroll,useTransform} from "framer-motion";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {AnimatedText} from "@/components/fx";

export default function PageShell({eyebrow,title,description,image="/images/hero-biryani.jpg",children}:{eyebrow:string;title:string;description:string;image?:string;children:React.ReactNode}){
  const ref=useRef<HTMLElement>(null);
  const reduce=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const y=useTransform(scrollYProgress,[0,1],[0,reduce?0:120]);

  return <main className="min-h-screen overflow-x-clip bg-[#F8F3E7] text-allino-ink"><SiteHeader/>
    <section ref={ref} className="hero-dark relative overflow-hidden px-5 pb-20 pt-36 text-white">
      <motion.div aria-hidden style={{y}} className="absolute inset-y-0 right-0 w-full opacity-30 md:w-[58%] md:opacity-100">
        <motion.img src={image} alt="" initial={{scale:1.25,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1.4,ease:[.22,1,.36,1]}} className="h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent,black_60%)]"/>
      </motion.div>
      <div className="relative mx-auto max-w-7xl">
        <motion.p initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{duration:.6}} className="text-xs font-extrabold uppercase tracking-[.25em] text-[#E9B85A]">{eyebrow}</motion.p>
        <AnimatedText as="h1" text={title} delay={.15} className="mt-4 max-w-3xl text-5xl leading-[1.05] md:text-6xl"/>
        <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.6,duration:.6}} className="mt-6 max-w-xl text-lg leading-8 text-white/80">{description}</motion.p>
      </div>
    </section>
    {children}
    <SiteFooter/>
  </main>;
}
