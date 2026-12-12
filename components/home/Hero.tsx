"use client";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {FormEvent,useEffect,useRef,useState} from "react";
import {AnimatePresence,motion,useReducedMotion,useScroll,useTransform} from "framer-motion";
import {ChevronDown,ChevronLeft,ChevronRight,Clock3,Leaf,MapPin,Search,ShieldCheck,Star,Users,Zap} from "lucide-react";

const slides=[
  {name:"Chicken Dum Biryani",lines:["Chicken","Dum Biryani"],note:"Aromatic, flavorful & made fresh daily.",price:299,rating:"4.9",time:"25 min",image:"/images/hero-biryani.jpg",href:"/dishes/chicken-dum-biryani"},
  {name:"Homestyle Thali",lines:["Homestyle","Thali"],note:"Ghar jaisa swaad, poori thali mein.",price:189,rating:"4.9",time:"30 min",image:"/images/thali.jpg",href:"/dishes/homestyle-thali"},
  {name:"Tiffin Service",lines:["Tiffin","Service"],note:"Simple, balanced meals for every day.",price:159,rating:"4.8",time:"35 min",image:"/images/tiffin.jpg",href:"/dishes/ghar-ka-tiffin"},
  {name:"Fast Food",lines:["Fast","Food"],note:"Burgers, fries and quick favourites.",price:199,rating:"4.7",time:"20 min",image:"/images/fast-food.jpg",href:"/dishes"},
  {name:"Non-Veg Special",lines:["Non-Veg","Special"],note:"Tandoori flavours and hearty meals.",price:279,rating:"4.9",time:"30 min",image:"/images/non-veg.jpg",href:"/dishes/chicken-curry-meal"},
];
const trust=[[Leaf,"Verified Kitchens"],[Zap,"Fast Local Delivery"],[ShieldCheck,"Fresh Ingredients"],[Users,"Local Community"]] as const;
const ease=[.22,1,.36,1] as const;

function Line({children,delay,className=""}:{children:string;delay:number;className?:string}){
  return <span className="block sm:whitespace-nowrap">
    {children.split(" ").map((w,i)=><span key={i} className="inline-block overflow-hidden pb-[.12em] -mb-[.12em] pr-[.22em] align-bottom">
      <motion.span className={"inline-block "+className} initial={{y:"115%",rotate:6}} animate={{y:"0%",rotate:0}} transition={{duration:.9,ease,delay:delay+i*.09}}>{w}</motion.span>
    </span>)}
  </span>;
}

export default function Hero(){
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const reduce=useReducedMotion();
  const router=useRouter();
  const ref=useRef<HTMLElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const bgY=useTransform(scrollYProgress,[0,1],[0,reduce?0:140]);
  const textY=useTransform(scrollYProgress,[0,1],[0,reduce?0:70]);
  const current=slides[index];
  const change=(d:number)=>setIndex(v=>(v+d+slides.length)%slides.length);

  useEffect(()=>{
    if(reduce||paused) return;
    const id=window.setInterval(()=>setIndex(v=>(v+1)%slides.length),5600);
    return()=>window.clearInterval(id);
  },[reduce,paused,index]);

  const search=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    router.push("/dishes?"+new URLSearchParams({location:String(data.get("location")),q:String(data.get("q"))}));
  };

  return <section ref={ref} className="hero-dark relative overflow-hidden px-4 pb-7 pt-20 text-white sm:pb-10 sm:pt-28 md:px-8">
    <motion.div aria-hidden style={{y:bgY}} className="absolute inset-y-0 left-[22%] hidden w-[36%] lg:block">
      <img src="/images/hero-herbs.jpg" alt="" className="h-full w-full object-cover opacity-50 [mask-image:radial-gradient(closest-side,black_35%,transparent)]"/>
    </motion.div>

    <div className="relative mx-auto grid max-w-[1300px] items-center gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)]">
      <motion.div style={{y:textY}} className="relative z-10 max-lg:!transform-none">
        <motion.p initial={{opacity:0,letterSpacing:".6em"}} animate={{opacity:1,letterSpacing:".3em"}} transition={{duration:1.1,ease}} className="text-[10px] font-bold uppercase sm:text-xs">
          <span aria-hidden className="mr-2 text-[#E9B85A]">❧</span>Fresh food, closer to you
        </motion.p>
        <h1 aria-label="Fresh Food. Local Kitchens. One Platform." className="mt-2 text-[clamp(1.85rem,8.5vw,2.85rem)] sm:mt-4 sm:text-[clamp(2.7rem,5.1vw,4.6rem)] leading-[.98]">
          <span aria-hidden>
            <Line delay={.15}>Fresh Food.</Line>
            <Line delay={.4} className="hero-gold gold-shimmer italic pr-1">Local Kitchens.</Line>
            <Line delay={.65}>One Platform.</Line>
          </span>
        </h1>
        <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.95,duration:.6}} className="mt-3 max-w-md text-sm leading-5 sm:mt-5 sm:text-base sm:leading-7 text-white/85">
          Discover trusted restaurants, talented home chefs and fresh local meals with a warmer, smarter food experience.
        </motion.p>
        <motion.form onSubmit={search} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:1.1,duration:.6,ease}} className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 sm:mt-7 sm:flex sm:gap-2 rounded-2xl bg-[#FBF7EC] p-2 text-allino-ink shadow-2xl sm:flex-row sm:items-center">
          <label className="relative col-span-2 flex items-center gap-2 px-2 max-sm:border-b max-sm:border-black/10 sm:border-r sm:border-black/10">
            <MapPin size={18} className="shrink-0 text-[#B98A2E]"/>
            <select name="location" aria-label="Location" className="w-full appearance-none bg-transparent py-3 pr-6 text-xs font-bold outline-none">
              <option value="Bhopal">Bhopal, MP</option><option value="Raisen">Raisen, MP</option><option value="Sehore">Sehore, MP</option>
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-2"/>
          </label>
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-black/[.04] px-3">
            <Search size={17} className="shrink-0"/>
            <input name="q" aria-label="Search dishes" placeholder="Search for food or dishes..." className="w-full min-w-0 bg-transparent py-2 text-base sm:py-3 sm:text-sm outline-none"/>
          </label>
          <motion.button whileHover={{scale:1.04}} whileTap={{scale:.96}} className="shine rounded-xl bg-allino-green min-h-11 whitespace-nowrap px-3 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm font-bold text-white">Find Food</motion.button>
        </motion.form>
        <motion.ul initial="hidden" animate="show" variants={{show:{transition:{delayChildren:1.35,staggerChildren:.1}}}} className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1.5 text-[10px] sm:mt-6 sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-3 sm:text-[11px] font-semibold">
          {trust.map(([Icon,label])=><motion.li key={label} variants={{hidden:{opacity:0,y:10},show:{opacity:1,y:0}}} className="flex items-center gap-2">
            <Icon size={18} className="text-[#E9B85A]"/>{label}
          </motion.li>)}
        </motion.ul>
      </motion.div>

      <motion.div initial={{opacity:0,x:60,scale:.96}} animate={{opacity:1,x:0,scale:1}} transition={{duration:1,ease,delay:.25}} className="relative min-w-0" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
        <div className="relative min-h-[324px] overflow-hidden rounded-[1.5rem] sm:min-h-[440px] sm:rounded-[2rem] border border-[#E9B85A]/30 bg-[#120D07] shadow-[0_40px_90px_rgba(0,0,0,.45)] md:min-h-[470px]">
          <AnimatePresence initial={false}>
            <motion.div key={current.image} initial={{opacity:0,scale:1.12}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.9,ease}} className="absolute right-0 top-0 h-[74%] w-full sm:w-[76%]">
              <motion.img src={current.image} alt={current.name} animate={reduce?{}:{scale:[1,1.07,1]}} transition={{duration:11,repeat:Infinity,ease:"easeInOut"}} className="h-full w-full object-cover"/>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#120D07_8%,rgba(18,13,7,.72)_32%,transparent_62%),linear-gradient(0deg,#120D07_20%,transparent_55%)]"/>
          <div aria-hidden className="absolute right-[12%] top-6 h-40 w-64">
            {[0,1,2,3].map(i=><span key={i} className="steam" style={{left:`${i*26}%`,animationDelay:`${i*1.2}s`}}/>)}
          </div>

          <div className="absolute left-3 top-3 space-y-2 text-[10px] font-bold sm:left-6 sm:top-5 sm:text-xs md:left-8">
            <span className="flex w-fit items-center gap-2 rounded-full bg-[#0F3A2A] px-4 py-2"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#8FE33F]"/>Live Kitchen</span>
            <motion.span animate={reduce?{}:{y:[0,-6,0]}} transition={{duration:4,repeat:Infinity}} className="flex w-fit items-center gap-2 rounded-full bg-[#FBF7EC] px-4 py-2 text-allino-green"><Leaf size={15}/>Fresh & Local</motion.span>
          </div>
          <motion.span animate={reduce?{}:{y:[0,8,0],rotate:[-2,2,-2]}} transition={{duration:4.5,repeat:Infinity}} className="absolute right-3 top-3 flex sm:right-4 sm:top-6 items-center gap-1.5 rounded-xl bg-[#FBF7EC] px-4 py-2 text-xs font-bold text-allino-ink"><Zap size={15} className="text-[#C8922D]"/>{current.time}</motion.span>

          <AnimatePresence mode="wait">
            <motion.div key={current.name} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.35}} className="absolute bottom-[85px] left-5 right-4 sm:bottom-[118px] sm:left-6 md:left-8">
              <Link href={current.href} className="font-display block text-[1.75rem] leading-[1.02] sm:text-4xl hover:text-[#F4D58D]">{current.lines[0]}<br/>{current.lines[1]}</Link>
              <p className="mt-2 max-w-[190px] text-xs leading-5 text-white/80">{current.note}</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold sm:mt-3 sm:gap-3 sm:text-xs">
                <span className="flex items-center gap-1.5"><Star size={15} className="fill-[#E9B85A] text-[#E9B85A]"/>{current.rating} Rating</span>
                <span className="flex items-center gap-1.5 border-l border-white/20 pl-3"><Clock3 size={14}/>{current.time}</span>
                <span className="border-l border-white/20 pl-3 text-lg text-[#F4C464]">₹{current.price}</span>
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-x-3 bottom-3 grid grid-cols-4 gap-2 md:inset-x-6 md:gap-3">
            {slides.slice(1).map((s,i)=><motion.button key={s.name} whileHover={{y:-6}} onClick={()=>setIndex(i+1)} aria-pressed={index===i+1} className={"relative h-[62px] overflow-hidden sm:h-24 rounded-xl border-2 text-left "+(index===i+1?"border-[#E9B85A]":"border-white/15")}>
              <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"/>
              <span className="absolute bottom-1 left-1 right-1 text-[10px] sm:bottom-2 sm:left-2 font-bold leading-tight md:text-xs">{s.name}</span>
            </motion.button>)}
          </div>
        </div>
        <button onClick={()=>change(-1)} aria-label="Previous dish" className="absolute -left-3 top-[38%] grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/60 backdrop-blur hover:bg-black/80"><ChevronLeft size={18}/></button>
        <button onClick={()=>change(1)} aria-label="Next dish" className="absolute -right-3 top-[38%] grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/60 backdrop-blur hover:bg-black/80"><ChevronRight size={18}/></button>
        <div className="mt-3 flex justify-center gap-2">
          {slides.map((s,i)=><button key={s.name} aria-label={"Show "+s.name} onClick={()=>setIndex(i)} className={"h-2 rounded-full transition-all duration-500 "+(i===index?"w-7 bg-[#E9B85A]":"w-2 bg-white/40")}/>)}
        </div>
      </motion.div>
    </div>
  </section>;
}
