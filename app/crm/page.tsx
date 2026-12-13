"use client";
import {AnimatedText} from "@/components/fx";
import {useState} from "react";
import {dishes} from "@/lib/dishes";
import {motion} from "framer-motion";
import {Activity,BadgeIndianRupee,ChefHat,ChevronRight,LayoutDashboard,Search,Settings,ShoppingBag,Store,Users} from "lucide-react";
import {AnimatedCard,Counter,FloatingOrb,Stagger,fadeUp} from "@/components/motion-ui";

const nav=[["Dashboard",LayoutDashboard],["Orders",ShoppingBag],["Customers",Users],["Partners",Store],["Menu & Products",ChefHat],["Payments",BadgeIndianRupee],["Reports",Activity],["Settings",Settings]] as const;
const stats=[["Total Orders",1284,"+12.4%"],["Revenue",846200,"+8.1%"],["Customers",3920,"+18.6%"],["Active Partners",186,"+6.8%"]];
const orders=[["ALN-26041","Riya Sharma","Green Bowl Kitchen","₹458","Preparing"],["ALN-26040","Aman Patel","Spice Route","₹729","Confirmed"],["ALN-26039","Neha Jain","Local Tandoor","₹1,120","Delivered"],["ALN-26038","Kabir Khan","Green Bowl Kitchen","₹349","Out for delivery"]];

type Section = (typeof nav)[number][0];

const orderColumns = ["Order", "Customer", "Kitchen", "Amount", "Status"];
const tables: Record<Exclude<Section, "Dashboard" | "Settings">, {columns: string[]; rows: string[][]}> = {
  Orders: {columns: orderColumns, rows: orders},
  Customers: {columns: ["Customer", "Recent order", "Status"], rows: orders.map(([id, customer, , , status]) => [customer, id, status])},
  Partners: {columns: ["Kitchen", "Listed dishes", "Cities"], rows: [...new Set(dishes.map(dish => dish.maker))].map(name => {
    const menu = dishes.filter(dish => dish.maker === name);
    return [name, String(menu.length), [...new Set(menu.map(dish => dish.location))].join(", ")];
  })},
  "Menu & Products": {columns: ["Dish", "Kitchen", "City", "Price"], rows: dishes.map(dish => [dish.dish, dish.maker, dish.location, "₹" + dish.price])},
  Payments: {columns: ["Order", "Customer", "Order amount"], rows: orders.map(([id, customer, , amount]) => [id, customer, amount])},
  Reports: {columns: ["Metric", "Sample value", "Change"], rows: stats.map(([name, value, change]) => [
    String(name), (name === "Revenue" ? "₹" : "") + Number(value).toLocaleString("en-IN"), String(change),
  ])},
};

function Records({columns, rows}: {columns: string[]; rows: string[][]}) {
  if (!rows.length) return <p className="p-5 text-sm text-white/70" role="status">No matching records.</p>;
  return <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="text-xs uppercase tracking-wider text-white/60"><tr>
        {columns.map(column => <th key={column} scope="col" className="whitespace-nowrap px-5 py-4 font-semibold">{column}</th>)}
      </tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index} className="crm-row border-t border-white/5 text-white/80">
        {row.map((value, columnIndex) => <td key={columnIndex} className="px-5 py-4">{columns[columnIndex] === "Status"
          ? <span className="rounded-full bg-allino-lime/10 px-2.5 py-1 text-xs font-bold text-allino-lime">{value}</span>
          : value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function CRM(){
 const [section, setSection] = useState<Section>("Dashboard");
 const [query, setQuery] = useState("");
 const dashboard = section === "Dashboard";
 const table = section === "Settings" ? null : tables[dashboard ? "Orders" : section];
 const filtered = table?.rows.filter(row => row.some(value => value.toLowerCase().includes(query.trim().toLowerCase()))) ?? [];

 function openSection(next: Section) {
   setSection(next);
   setQuery("");
 }

 return <main className="allino-surface-dark grid min-h-screen text-white lg:grid-cols-[250px_1fr]">
  <aside className="min-w-0 border-b border-white/5 bg-[#081913] p-4 lg:border-b-0 lg:border-r lg:p-5"><motion.div initial={{opacity:0,x:-15}} animate={{opacity:1,x:0}} className="mb-4 flex lg:mb-10 items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-allino-gold text-allino-ink"><ChefHat/></span><div><b>ALLINO CRM</b><p className="text-xs text-white/40">Operations OS</p></div></motion.div><motion.nav initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.06}}}} aria-label="CRM sections" className="flex gap-1 overflow-x-auto lg:block lg:space-y-1">{nav.map(([name,Icon])=><motion.button type="button" onClick={()=>openSection(name)} aria-current={section===name?"page":undefined} variants={fadeUp} key={name} className={"group flex shrink-0 items-center whitespace-nowrap lg:w-full justify-between rounded-xl px-3 py-3 text-left text-sm font-semibold transition "+(section===name?"bg-allino-gold text-allino-ink":"text-white/60 hover:bg-white/5 hover:text-white")}><span className="flex items-center gap-3"><Icon size={17}/>{name}</span><ChevronRight size={15} className="ml-2 hidden opacity-0 transition group-hover:opacity-100 lg:block"/></motion.button>)}</motion.nav></aside>

  <section className="grid-bg relative min-w-0 overflow-hidden p-4 md:p-8"><FloatingOrb className="absolute right-10 top-10 h-72 w-72 rounded-full bg-allino-lime/10 blur-[90px]"/><FloatingOrb delay={2} className="absolute bottom-10 left-20 h-72 w-72 rounded-full bg-allino-gold/10 blur-[100px]"/>
   <div className="relative z-10 mx-auto max-w-[1500px]">
    <motion.header initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} transition={{type:"spring",stiffness:110,damping:20}} className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><p className="text-sm text-white/60">CRM demo</p><h1 className="mt-1 text-3xl font-black tracking-tight">{dashboard ? "Operations Dashboard" : section}</h1></div>{table && <label className="dark-glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/85">
      <Search size={17} aria-hidden/>
      <input type="search" aria-label={dashboard ? "Search recent orders" : "Search " + section} value={query} onChange={event=>setQuery(event.target.value)} placeholder={dashboard ? "Search recent orders…" : "Search " + section.toLowerCase() + "…"} className="w-full min-w-0 bg-transparent md:w-56"/>
    </label>}</motion.header>

    {!dashboard && <div className="dark-glass mt-8 overflow-hidden rounded-2xl">
      {table ? <>
        <p className="border-b border-white/5 px-5 py-4 text-sm text-white/70">
          {section === "Payments" ? "Sample order amounts. Payment transactions are unavailable in the demo." : section === "Menu & Products" || section === "Partners" ? "Read-only website catalogue" : "Sample records"}
        </p>
        <Records columns={table.columns} rows={filtered}/>
      </> : <div className="p-5">
        <h2 className="font-bold">Demo settings</h2>
        <p className="mt-2 text-sm text-white/70">User accounts, roles and integrations are unavailable in this preview.</p>
      </div>}
    </div>}

    {dashboard && <>
    <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label,value,delta])=><AnimatedCard key={label} className="dark-glass rounded-2xl p-5 shadow-glow"><div className="flex justify-between"><span className="text-sm text-white/50">{label}</span><span className="rounded-full bg-allino-lime/10 px-2 py-1 text-xs font-bold text-allino-lime">{delta}</span></div><div className="mt-5 text-3xl font-black">{label==="Revenue"?"₹":""}<Counter value={Number(value)}/></div><div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/5"><motion.div initial={{width:0}} whileInView={{width:"72%"}} viewport={{once:true}} transition={{duration:.8}} className="h-full rounded-full bg-allino-gold"/></div></AnimatedCard>)}</Stagger>

    <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_.6fr]">
      <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{type:"spring",stiffness:105,damping:20,delay:.12}} className="dark-glass overflow-hidden rounded-2xl"><div className="flex items-center justify-between border-b border-white/5 p-5"><div><AnimatedText as="h2" className="font-black" text="Recent Orders"/><p className="mt-1 text-xs text-white/60">Sample orders</p></div><button type="button" onClick={()=>openSection("Orders")} className="rounded-lg px-3 py-2 text-xs font-bold text-allino-gold hover:bg-white/5">View all</button></div><Records columns={orderColumns} rows={filtered}/></motion.div>
      <div className="space-y-6"><motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{type:"spring",stiffness:105,damping:20,delay:.16}} className="dark-glass rounded-2xl p-5"><AnimatedText as="h2" className="font-black" text="Order Flow"/><p className="mt-1 text-xs text-white/40">Sample order stages</p><div className="mt-6 space-y-4">{[["Placed",86],["Preparing",63],["Ready",42],["Out for delivery",71],["Delivered",94]].map(([x,v])=><div key={x}><div className="mb-1 flex justify-between text-xs"><span className="text-white/55">{x}</span><span className="font-bold">{v}%</span></div><div className="h-2 rounded-full bg-white/5"><motion.div initial={{scaleX:0}} animate={{scaleX:Number(v)/100}} transition={{delay:.45,duration:.65}} style={{transformOrigin:"left"}} className="h-full rounded-full bg-gradient-to-r from-allino-lime to-allino-gold"/></div></div>)}</div></motion.div>
      <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{type:"spring",stiffness:105,damping:20,delay:.2}} className="rounded-2xl bg-gradient-to-br from-allino-green to-[#102f24] p-5"><p className="text-xs font-bold uppercase tracking-[.18em] text-allino-gold">Partner pipeline</p><h3 className="mt-3 text-2xl font-black">23 kitchens onboarding</h3><p className="mt-2 text-sm text-white/50">KYC → Kitchen → Menu → Verification → Approval</p></motion.div></div>
    </div>
    </>}
   </div>
  </section>
 </main>
}
