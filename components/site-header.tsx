"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {AnimatePresence,motion,useMotionValueEvent,useScroll} from "framer-motion";
import {ChefHat,Menu,ShoppingBag,X} from "lucide-react";
import {useState} from "react";

const links=[["Explore Food","/menu"],["Restaurants","/restaurants"],["Home Chefs","/home-chefs"],["How It Works","/how-it-works"],["Sell With Allino","/partner"],["About","/about"],["Contact","/contact"]];

export default function SiteHeader(){
  const path=usePathname();
  const [open,setOpen]=useState(false);
  const [compact,setCompact]=useState(false);
  const {scrollY}=useScroll();
  useMotionValueEvent(scrollY,"change",v=>setCompact(v>40));

  return <motion.header initial={{y:-80,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.7,ease:[.22,1,.36,1]}} className="fixed inset-x-0 top-0 z-50 px-3 pt-2 md:px-6 md:pt-4">
    <div className={"mx-auto flex max-w-[1328px] items-center justify-between rounded-full border border-white/70 bg-[#FBF7EC]/95 px-2.5 sm:px-4 backdrop-blur transition-all duration-300 md:px-7 "+(compact?"py-1.5 shadow-[0_14px_40px_rgba(0,0,0,.22)]":"py-1.5 shadow-card sm:py-2.5")}>
      <Link href="/" className="flex shrink-0 items-center gap-2 font-extrabold sm:gap-3 tracking-tight text-allino-green">
        <motion.span whileHover={{rotate:-12,scale:1.08}} className="grid h-10 w-10 place-items-center rounded-xl bg-allino-green text-white"><ChefHat size={21}/></motion.span>
        <span className="hidden text-[17px] sm:inline">ALLINO FOODS <b className="text-[#B98A2E]">& RESTAURANTS</b></span>
        <span className="sm:hidden">ALLINO</span>
      </Link>
      <nav className="hidden items-center gap-4 whitespace-nowrap text-[13px] font-semibold text-allino-ink xl:flex 2xl:gap-7">
        {links.map(([label,href])=><Link key={href} href={href} aria-current={path===href?"page":undefined} className="group relative py-2">
          {label}
          <span className={"absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-[#D6A84B] transition-transform duration-300 group-hover:scale-x-100 "+(path===href?"scale-x-100":"scale-x-0")}/>
        </Link>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link href="/login" className="hidden rounded-full px-3 py-2 sm:inline-flex text-sm font-semibold text-allino-green hover:bg-green-50">Login</Link>
        <Link href="/dishes" className="shine flex min-h-11 items-center gap-1.5 rounded-xl bg-allino-green px-3 py-2.5 sm:gap-2 text-sm font-bold text-white sm:px-6"><ShoppingBag size={16}/> Browse Dishes</Link>
        <button onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="allino-mobile-nav" aria-label="Menu" className="grid h-11 w-11 place-items-center rounded-xl text-allino-green xl:hidden">{open?<X size={22}/>:<Menu size={22}/>}</button>
      </div>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="allino-mobile-nav" aria-label="Main navigation" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} className="mx-auto mt-2 max-h-[calc(100dvh-5rem)] max-w-[1328px] overflow-y-auto rounded-3xl bg-[#FBF7EC] p-3 shadow-card xl:hidden">
        <Link href="/login" onClick={()=>setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold text-allino-green hover:bg-green-50 sm:hidden">Login</Link>
        {links.map(([label,href],i)=><motion.div key={href} initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{delay:i*.04}}>
          <Link href={href} onClick={()=>setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold text-allino-green hover:bg-green-50">{label}</Link>
        </motion.div>)}
      </motion.nav>}
    </AnimatePresence>
  </motion.header>;
}
