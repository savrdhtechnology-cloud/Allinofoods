import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import Hero from "@/components/home/Hero";
import HomeSections from "@/components/home/Sections";
import OrderJourneyTimeline from "@/components/order-journey-timeline";

export default function Home(){
  return <main className="overflow-x-clip bg-[#F8F3E7] text-allino-ink">
    <SiteHeader/>
    <Hero/>
    <HomeSections/>
    <OrderJourneyTimeline/>
    <SiteFooter/>
  </main>;
}
