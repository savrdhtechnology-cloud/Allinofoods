"use client";

import Image from "next/image";
import Link from "next/link";
import {dishes} from "@/lib/dishes";

export default function HomeSections({city}: {city:string}) {
  const local = dishes.filter(dish => dish.location === city);
  const homeMeals = local.filter(dish => dish.partnerType !== "Restaurant" &&
    ["Meals", "Tiffin", "Breakfast"].includes(dish.category));
  const featured = [...new Map([...homeMeals, ...local].map(dish => [dish.slug, dish])).values()].slice(0,4);
  const cityQuery = new URLSearchParams({location:city}).toString();

  return <div className="mx-auto max-w-7xl px-4 sm:px-6">
    <section className="py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-3xl sm:text-4xl">Dishes in {city}</h2>
        <Link className="font-bold text-allino-green underline" href={"/dishes?" + cityQuery}>View all dishes</Link>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map(dish => <article key={dish.slug} className="overflow-hidden rounded-2xl bg-white shadow-card">
          <Link href={"/dishes/" + dish.slug} className="relative block aspect-[16/10]">
            <Image src={dish.image} alt={dish.dish} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px" className="object-cover"/>
          </Link>
          <div className="p-4">
            <h3 className="text-xl font-bold"><Link href={"/dishes/" + dish.slug}>{dish.dish}</Link></h3>
            <p className="mt-1 text-sm text-slate-600">{dish.maker} · {dish.foodType}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-lg font-bold">₹{dish.price}</span>
              <Link href={"/dishes/" + dish.slug + "#request"} className="rounded-lg bg-allino-green px-3 py-3 text-sm font-bold text-white">Request This Dish</Link>
            </div>
          </div>
        </article>)}
      </div>
    </section>
    <section className="mb-12 grid overflow-hidden rounded-3xl bg-[#0B3D2E] text-white md:grid-cols-2">
      <div className="p-6 sm:p-9">
        <h2 className="text-3xl sm:text-4xl">Ghar ka khana, nearby kitchens se</h2>
        <p className="mt-3 leading-7 text-white/85">Find home chefs serving everyday meals and tiffin. Ask Allino about availability and delivery in your area.</p>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href="/home-chefs" className="rounded-xl bg-white px-4 py-3 font-bold text-allino-green">Explore Home Chefs</Link>
          <Link href={"/dishes?" + cityQuery + "&category=Tiffin"} className="rounded-xl border border-white/60 px-4 py-3 font-bold">See Local Tiffin</Link>
        </div>
      </div>
      <div className="relative min-h-48">
        <Image src="/images/kitchen-ammu.jpg" alt="Home kitchen meal preparation" fill sizes="(max-width: 767px) 100vw, 640px" className="object-cover"/>
      </div>
    </section>
    <div className="flex flex-wrap gap-x-6 gap-y-3 pb-12 text-sm font-bold text-allino-green">
      <Link href="/menu" className="underline">Explore All Cuisines</Link>
      <Link href="/how-it-works" className="underline">How It Works</Link>
      <Link href="/partner" className="underline">Sell With Allino</Link>
    </div>
  </div>;
}
