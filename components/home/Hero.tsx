"use client";

import Image from "next/image";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useState, type FormEvent} from "react";
import {MapPin, Search} from "lucide-react";
import {dishes} from "@/lib/dishes";
import {AnimatedText} from "@/components/fx";
import HomeSections from "./Sections";

const categories = [
  ["Homestyle Meals", "category", "Meals"],
  ["Daily Tiffin", "category", "Tiffin"],
  ["Biryani", "q", "biryani"],
  ["Breakfast", "category", "Breakfast"],
];

export default function Hero() {
  const router = useRouter();
  const [city, setCity] = useState("Bhopal");
  const featured = dishes.find(dish => dish.location === city && dish.category === "Meals") ??
    dishes.find(dish => dish.location === city);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    router.push("/dishes?" + new URLSearchParams({location:city, q:String(data.get("q")).trim()}));
  }

  return <>
    <section className="hero-dark px-4 pb-6 pt-24 text-white sm:px-6 sm:pb-10 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1fr_.9fr] lg:gap-12">
        <div>
          <AnimatedText as="h1" text="Homestyle meals, daily tiffin & local favourites" className="text-[clamp(2rem,5.6vw,4.4rem)] leading-[1.04]"/>
          <p className="mt-3 max-w-md text-white/85">Find food from restaurants and home chefs in your city.</p>
          <form onSubmit={search} className="mt-5 grid gap-2 rounded-2xl bg-[#FBF7EC] p-2 text-allino-ink sm:grid-cols-[auto_minmax(0,1fr)_auto]">
            <label className="flex items-center gap-2 rounded-lg bg-white px-3">
              <MapPin size={17} aria-hidden/>
              <select aria-label="City" value={city} onChange={event => setCity(event.target.value)} className="min-h-11 w-full bg-transparent text-sm font-bold">
                <option>Bhopal</option><option>Raisen</option><option>Sehore</option>
              </select>
            </label>
            <label className="flex min-w-0 items-center gap-2 rounded-lg bg-white px-3">
              <Search size={17} className="shrink-0" aria-hidden/>
              <input name="q" aria-label="Search dishes" placeholder="Search dishes" className="min-h-11 w-full min-w-0 bg-transparent text-base"/>
            </label>
            <button className="min-h-11 rounded-lg bg-allino-green px-4 text-sm font-bold text-white">See Food Near You</button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map(([label, key, value]) => <Link key={label} href={"/dishes?" + new URLSearchParams({location:city, [key]:value})} className="rounded-full border border-white/30 px-3 py-2 text-sm font-semibold hover:bg-white/15">{label}</Link>)}
          </div>
        </div>
        {featured && <Link href={"/dishes/" + featured.slug} className="relative flex min-h-40 items-end overflow-hidden rounded-2xl border border-white/20 p-4 sm:min-h-64 sm:p-6 lg:min-h-80">
          <Image src={featured.image} alt={featured.dish} fill sizes="(max-width: 1023px) 100vw, 600px" priority className="object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"/>
          <span className="relative font-bold">{featured.dish} · ₹{featured.price}</span>
        </Link>}
      </div>
    </section>
    <HomeSections city={city}/>
  </>;
}
