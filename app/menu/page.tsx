import Link from "next/link";
import PageShell from "@/components/page-shell";
import {Card,Photo} from "@/components/fx";
const groups=[["North Indian","north-indian","Indian"],["South Indian","south-indian","South Indian"],["Healthy Bowls","healthy-bowls","Healthy"],["Street Food","street-food","Street Food"],["Desserts","desserts","Desserts"],["Beverages","beverages","Beverages"],["Meals","thali","Meals"],["Tiffin","tiffin","Tiffin"]];
export default async function Menu({searchParams}:{searchParams:Promise<{dish?:string;maker?:string}>}){
const {dish,maker}=await searchParams;
return <PageShell image="/images/north-indian.jpg" eyebrow="Explore Food" title="Find something fresh for every craving." description="Browse Allino categories across restaurants and home kitchens.">
{dish && <div className="px-5 pt-10"><div className="mx-auto max-w-7xl rounded-3xl border border-allino-gold/40 bg-white p-6 shadow-card"><p className="font-bold">You picked {dish}{maker?" from "+maker:""}.</p><p className="mt-1 text-sm text-slate-600">Online ordering is not live yet. <Link href="/contact" className="font-bold text-allino-green underline">Send us an enquiry</Link> to order it.</p></div></div>}
<section className="px-5 py-20"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 md:grid-cols-4">{groups.map(([name,img,cat],i)=><Card key={name} delay={(i%4)*.1}><Link href={"/dishes?category="+encodeURIComponent(cat)} className="block overflow-hidden rounded-3xl bg-white text-center shadow-card"><Photo src={`/images/${img}.jpg`} alt={name} className="aspect-[4/3]"/><h2 className="pt-4 text-2xl">{name}</h2><p className="pb-4 text-xs text-slate-500">Explore dishes</p></Link></Card>)}</div></section>
</PageShell>}
