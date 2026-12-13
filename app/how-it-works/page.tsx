import Link from "next/link";
import PageShell from "@/components/page-shell";

const steps = [
  ["Choose a dish", "Explore local restaurants and home kitchens. Select a dish and check the listed price."],
  ["Send your request", "Add the quantity, delivery area and mobile number on the dish page."],
  ["Get confirmation", "Allino contacts you to confirm availability, delivery charges and the final price."],
];

export default function HowItWorks() {
  return <PageShell eyebrow="How It Works" title="From local kitchens to your door" description="Choose a meal and send a request. Allino will confirm the details with you." image="/images/thali.jpg">
    <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map(([title, description], index) => <li key={title} className="rounded-2xl bg-white p-6 shadow-card">
          <span className="inline-grid h-9 w-9 place-items-center rounded-full bg-allino-green font-bold text-white">{index + 1}</span>
          <h2 className="mt-4 text-2xl">{title}</h2>
          <p className="mt-2 leading-7 text-slate-600">{description}</p>
        </li>)}
      </ol>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link href="/dishes" className="rounded-xl bg-allino-green px-6 py-3 font-bold text-white">Browse Dishes</Link>
        <Link href="/partner" className="font-bold text-allino-green underline">Sell With Allino</Link>
      </div>
    </section>
  </PageShell>;
}
