"use client";
import Link from "next/link";
import {useState} from "react";
import {motion} from "framer-motion";
import {ArrowRight,BarChart3,ChefHat,Clock3,Crown,Heart,Home,Leaf,ShieldCheck,Star,UtensilsCrossed,Zap} from "lucide-react";
import {AnimatedText,Card,FadeUp,Parallax,Photo} from "@/components/fx";

const eyebrow="text-[11px] font-extrabold uppercase tracking-[.25em] text-[#8A6420]";
const wrap="mx-auto max-w-[1300px] px-4 md:px-8";

const cuisines=[["North Indian","north-indian","Indian"],["South Indian","south-indian","South Indian"],["Healthy Bowls","healthy-bowls","Healthy"],["Street Food","street-food","Street Food"],["Desserts","desserts","Desserts"],["Beverages","beverages","Beverages"]];
const dishes=[
  ["Chicken Butter Masala","butter-masala","chicken-butter-masala","4.9 (3.2K)","25 min",299],
  ["Paneer Tikka Wraps","paneer-wraps","paneer-tikka-wraps","4.8 (1.9K)","20 min",199],
  ["Veg Biryani","veg-biryani","veg-biryani","4.9 (4.1K)","25 min",249],
  ["Masala Dosa","masala-dosa","masala-dosa","4.8 (2.6K)","20 min",149],
] as const;
const kitchens=[
  {name:"Ammu's Home Kitchen",kind:"Home Chef",img:"kitchen-ammu",rating:"4.9 (1.8K)",time:"25 min",Icon:ChefHat,color:"bg-[#0F4A34]",href:"/home-chefs"},
  {name:"The Local Tiffin Co.",kind:"Tiffin Service",img:"kitchen-tiffin",rating:"4.8 (2.9K)",time:"20 min",Icon:UtensilsCrossed,color:"bg-[#5E8F2E]",href:"/home-chefs"},
  {name:"Biryani House",kind:"Restaurant",img:"kitchen-biryani",rating:"4.9 (5.4K)",time:"25 min",Icon:Home,color:"bg-[#6B4423]",href:"/restaurants"},
  {name:"Farm Fresh Bowls",kind:"Healthy Kitchen",img:"kitchen-bowls",rating:"4.8 (1.2K)",time:"20 min",Icon:Leaf,color:"bg-[#7DA03A]",href:"/restaurants"},
];

function ViewAll({href,label}:{href:string;label:string}){
  return <Link href={href} className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-bold text-allino-green">{label}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5"/></Link>;
}

function Marquee(){
  const items=["Fresh Local Food","Verified Kitchens","Home Chefs","Fast Delivery","Daily Tiffin","Local Community"];
  return <div aria-hidden className="allino-marquee border-b border-allino-green/10 py-3">
    <div className="allino-marquee-track">
      {[...items,...items,...items,...items].map((x,i)=><span key={i} className="font-display flex items-center gap-4 px-6 text-xl italic text-allino-green">{x}<span className="text-sm not-italic text-[#D6A84B]">✦</span></span>)}
    </div>
  </div>;
}

export default function HomeSections(){
  const [liked,setLiked]=useState<string[]>([]);
  return <>
    <Marquee/>

    <section className={wrap+" grid items-center gap-4 py-8 sm:gap-8 sm:py-12 lg:grid-cols-[230px_1fr]"}>
      <div>
        <FadeUp><p className={eyebrow}>Explore by cuisine</p></FadeUp>
        <AnimatedText text="Find Your Next Meal" className="mt-2 text-4xl leading-none text-allino-green md:text-5xl"/>
        <motion.svg aria-hidden viewBox="0 0 90 14" className="mt-2 w-24">
          <motion.path d="M3 11C28 3 58 2 87 6" fill="none" stroke="#D6A84B" strokeWidth="3" strokeLinecap="round" initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1.2,delay:.4}}/>
        </motion.svg>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {cuisines.map(([name,img,cat],i)=><Card key={name} delay={i*.08}>
          <Link href={"/dishes?category="+encodeURIComponent(cat)} className="block overflow-hidden rounded-2xl bg-white shadow-card">
            <Photo src={`/images/${img}.jpg`} alt={name} delay={i*.08} className="aspect-[5/3] lg:aspect-[6/5]"/>
            <h3 className="py-3 text-center text-sm font-bold">{name}</h3>
          </Link>
        </Card>)}
      </div>
    </section>

    <section className={wrap+" pb-12"}>
      <div className="mb-4 flex items-end justify-between gap-2 sm:mb-5 sm:gap-4">
        <div>
          <FadeUp><p className={eyebrow}>Featured dishes</p></FadeUp>
          <AnimatedText text="Handpicked Favourites" className="mt-1 text-2xl sm:text-3xl md:text-4xl"/>
        </div>
        <ViewAll href="/dishes" label="View All"/>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {dishes.map(([name,img,slug,rating,time,price],i)=><Card key={name} delay={i*.1} className="overflow-hidden rounded-2xl bg-white shadow-card">
          <div className="relative">
            <Photo src={`/images/${img}.jpg`} alt={name} delay={i*.1} className="aspect-[2/1.15]"/>
            {img==="veg-biryani" && <span className="absolute left-2 top-2 flex items-center gap-1.5 rounded-full bg-allino-green px-3 py-1.5 text-[11px] font-bold text-white"><Crown size={13} className="fill-[#E9B85A] text-[#E9B85A]"/>Bestseller</span>}
            <motion.button whileTap={{scale:1.5}} aria-label={"Save "+name} aria-pressed={liked.includes(name)} onClick={()=>setLiked(l=>l.includes(name)?l.filter(x=>x!==name):[...l,name])} className="absolute right-1.5 top-1.5 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur">
              <Heart size={18} className={liked.includes(name)?"fill-red-500 text-red-500":""}/>
            </motion.button>
          </div>
          <div className="p-4">
            <h3 className="font-bold">{name}</h3>
            <p className="mt-2 flex items-center gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-1 font-bold"><Star size={13} className="fill-[#C8922D] text-[#C8922D]"/>{rating}</span>
              <span className="flex items-center gap-1"><Clock3 size={13}/>{time}</span>
            </p>
            <div className="mt-2 flex items-center justify-between">
              <b className="text-lg">₹{price}</b>
              <Link href={"/dishes/"+slug} className="shine rounded-lg bg-allino-green px-4 py-2 text-xs font-bold text-white">Order Now</Link>
            </div>
          </div>
        </Card>)}
      </div>
    </section>

    <section className={wrap+" pb-12"}>
      <div className="mb-4 flex items-end justify-between gap-2 sm:mb-5 sm:gap-4">
        <div>
          <FadeUp><p className={eyebrow}>Popular kitchens near you</p></FadeUp>
          <AnimatedText text="Trusted Local Kitchens" className="mt-1 text-2xl sm:text-3xl md:text-4xl"/>
        </div>
        <ViewAll href="/restaurants" label="View All Kitchens"/>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kitchens.map(({name,kind,img,rating,time,Icon,color,href},i)=><Card key={name} delay={i*.1}>
          <Link href={href} className="relative flex min-h-[112px] items-center gap-3 overflow-hidden rounded-2xl bg-white p-3 shadow-card">
            <img src={`/images/${img}.jpg`} alt="" className="absolute inset-y-0 right-0 h-full w-[34%] object-cover transition-transform duration-500 [mask-image:linear-gradient(90deg,transparent,black_55%)] group-hover:scale-110"/>
            <span className={"relative grid h-14 w-14 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-[360deg] "+color}><Icon size={24}/></span>
            <div className="relative min-w-0">
              <h3 className="text-sm font-bold">{name}</h3>
              <span className="mt-1 inline-block rounded-md bg-[#F6EDD8] px-2 py-0.5 text-[10px] font-semibold">{kind}</span>
              <p className="mt-2 flex flex-wrap gap-x-3 text-[11px]">
                <span className="flex items-center gap-1 font-bold"><Star size={12} className="fill-[#C8922D] text-[#C8922D]"/>{rating}</span>
                <span className="flex items-center gap-1"><Clock3 size={12}/>{time}</span>
              </p>
            </div>
          </Link>
        </Card>)}
      </div>
    </section>

    <section className={wrap+" pb-6 pt-6"}>
      <FadeUp className="relative grid items-center gap-6 rounded-3xl bg-gradient-to-r from-[#0A3121] to-[#0E4630] px-6 py-6 text-white shadow-2xl md:pl-[330px] xl:grid-cols-[1fr_auto_auto]">
        <Parallax distance={12} className="absolute -left-14 bottom-0 hidden w-[390px] md:block">
          <img src="/images/chefs.png" alt="An Allino home chef and restaurant chef" className="w-full"/>
        </Parallax>
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[.25em] text-[#E9B85A]">Partner with Allino</p>
          <h2 aria-label="Sell Your Food on Allino" className="mt-1 text-4xl">Sell Your Food on <span className="gold-shimmer italic">Allino</span></h2>
          <p className="mt-2 text-xs leading-5 text-white/80">Join restaurants, home chefs and local kitchens growing with a trusted food marketplace.</p>
        </div>
        <ul className="flex gap-5 text-center text-[11px] font-semibold">
          {[[BarChart3,"Reach More","Customers"],[ShieldCheck,"Get Verified","& Build Trust"],[Zap,"Easy","Onboarding"]].map(([I,a,b],i)=>{const Icon=I as typeof Zap;return <motion.li key={a as string} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.3+i*.15}}>
            <Icon size={24} className="mx-auto mb-2 text-[#E9B85A]"/>{a as string}<br/>{b as string}
          </motion.li>})}
        </ul>
        <Link href="/partner" className="shine flex items-center justify-center gap-2 rounded-xl bg-[#F0C268] px-6 py-3.5 text-sm font-extrabold text-allino-ink">Sell With Allino<ArrowRight size={17}/></Link>
      </FadeUp>
    </section>
  </>;
}
