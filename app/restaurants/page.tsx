import Link from "next/link";
import PageShell from "@/components/page-shell";
import {Card,Photo} from "@/components/fx";
const items=[["Biryani House","Biryani • North Indian","4.9","hero-biryani"],["Farm Fresh Bowls","Healthy • Fresh","4.8","healthy-bowls"],["Spice Route","Indian • Homestyle","4.7","north-indian"],["The Local Tandoor","Tandoor • Non-Veg","4.9","non-veg"],["South Story","South Indian","4.8","south-indian"],["Sweet District","Desserts","4.7","desserts"]];
export default function Restaurants(){return <PageShell image="/images/non-veg.jpg" eyebrow="Restaurants" title="Great kitchens, one simple marketplace." description="Explore restaurants by cuisine, rating and delivery experience.">
<section className="px-5 py-20"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map(([name,kind,,img],i)=><Card key={name} delay={(i%3)*.12} className="overflow-hidden rounded-3xl bg-white shadow-card"><Photo src={`/images/${img}.jpg`} alt={name} className="h-52"/><div className="p-6"><div className="flex justify-between gap-4"><div><h2 className="text-2xl">{name}</h2><p className="mt-1 text-sm text-slate-500">{kind}</p></div></div><Link href="/dishes" className="shine mt-5 inline-block rounded-xl bg-allino-green px-4 py-2 text-sm font-bold text-white">View Menu</Link></div></Card>)}</div></section>
</PageShell>}
