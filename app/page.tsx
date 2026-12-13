import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/home/Hero";

export default function Home(){
  return <main className="overflow-x-clip bg-[#F8F3E7] text-allino-ink">
    <SiteHeader/>
    <Hero/>
    <SiteFooter/>
  </main>;
}
