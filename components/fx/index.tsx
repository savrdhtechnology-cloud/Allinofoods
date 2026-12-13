"use client";
import Image from "next/image";
import {motion, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform, type Variants} from "framer-motion";
import {useRef, type ReactNode} from "react";

const ease=[.22,1,.36,1] as const;

/** Honour the visitor's "reduce motion" setting on every framer-motion element. */
export function MotionProvider({children}:{children:ReactNode}){
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const word:Variants={hidden:{y:"115%",rotate:4},show:{y:"0%",rotate:0,transition:{duration:.8,ease}}};

/** Heading whose words rise one after another when it scrolls into view. */
export function AnimatedText({text,as="h2",className="",wordClassName="",delay=0}:{
  text:string;as?:"h1"|"h2"|"h3"|"p"|"span";className?:string;wordClassName?:string;delay?:number;
}){
  const Tag=motion[as];
  return <Tag className={className} aria-label={text} initial="hidden" whileInView="show"
    viewport={{once:true,amount:.2}}
    variants={{hidden:{},show:{transition:{staggerChildren:.07,delayChildren:delay}}}}>
    {text.split(" ").map((w,i)=><span key={i} aria-hidden>
      <span className="inline-block overflow-hidden pb-[.14em] -mb-[.14em] pr-[.04em] align-bottom">
        <motion.span variants={word} className={"inline-block origin-bottom-left "+wordClassName}>{w}</motion.span>
      </span>{" "}
    </span>)}
  </Tag>;
}

export function FadeUp({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}){
  return <motion.div className={className} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}}
    viewport={{once:true,amount:.15}} transition={{duration:.7,ease,delay}}>{children}</motion.div>;
}

/** Card: rises into view, lifts on hover. */
export function Card({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}){
  return <motion.div className={"group "+className}
    initial={{opacity:0,y:48,scale:.94}} whileInView={{opacity:1,y:0,scale:1}}
    viewport={{once:true,amount:.2}} transition={{duration:.65,ease,delay}}
    whileHover={{y:-8,transition:{duration:.25}}}>{children}</motion.div>;
}

/** Image that wipes open on scroll and zooms when its .group parent is hovered. */
export function Photo({src,alt,className="",delay=0}:{src:string;alt:string;className?:string;delay?:number}){
  return <motion.div className={"relative overflow-hidden "+className}
    initial="hidden" whileInView="show" viewport={{once:true,amount:.2}}>
    <motion.div className="relative h-full w-full" variants={{
      hidden:{opacity:0,scale:1.25},
      show:{opacity:1,scale:1,transition:{duration:1.1,ease,delay}}
    }}>
      <Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"/>
    </motion.div>
  </motion.div>;
}

/** Moves its content at a different speed from the page while scrolling past. */
export function Parallax({children,className="",distance=40}:{children:ReactNode;className?:string;distance?:number}){
  const ref=useRef<HTMLDivElement>(null);
  const reduce=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const y=useTransform(scrollYProgress,[0,1],reduce?[0,0]:[distance,-distance]);
  return <div ref={ref} className={className}><motion.div style={{y}} className="h-full w-full">{children}</motion.div></div>;
}

export function ScrollProgress(){
  const {scrollYProgress}=useScroll();
  const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:28});
  return <motion.div aria-hidden style={{scaleX}} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#95C11F] via-[#E9B85A] to-[#F4D58D]"/>;
}
