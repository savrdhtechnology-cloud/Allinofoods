"use client";
import Image from "next/image";
import {motion} from "framer-motion";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {AnimatedText} from "@/components/fx";

export default function PageShell({eyebrow,title,description,image="/images/hero-biryani.jpg",children}:{eyebrow:string;title:string;description:string;image?:string;children:React.ReactNode}){
  return <main className="min-h-screen overflow-x-clip bg-[#F8F3E7] text-allino-ink"><SiteHeader/>
    <section className="hero-dark relative overflow-hidden px-5 pb-10 pt-24 text-white md:pb-16 md:pt-32">
      <div aria-hidden className="absolute inset-y-0 right-0 w-full opacity-30 md:w-[58%] md:opacity-100">
        <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 58vw" className="object-cover [mask-image:linear-gradient(90deg,transparent,black_60%)]"/>
      </div>
      <div className="relative mx-auto max-w-7xl">
        <motion.p initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{duration:.6}} className="text-xs font-extrabold uppercase tracking-[.25em] text-[#E9B85A]">{eyebrow}</motion.p>
        <AnimatedText as="h1" text={title} delay={.15} className="mt-4 max-w-3xl text-4xl leading-[1.05] md:text-6xl"/>
        <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.6,duration:.6}} className="mt-6 max-w-xl text-lg leading-8 text-white/80">{description}</motion.p>
      </div>
    </section>
    {children}
    <SiteFooter/>
  </main>;
}
