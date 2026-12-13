"use client";

import {useEffect, useRef, useState, type FormEvent} from "react";
import type {Dish} from "@/lib/dishes";

function track(event: string, dish: string) {
  const dataLayer = (window as Window & {dataLayer?: object[]}).dataLayer;
  dataLayer?.push({event, dish});
}

export default function OrderRequestForm({dish}: {dish: Dish}) {
  const [quantity, setQuantity] = useState(1);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submission = useRef<{key:string; id:string} | null>(null);
  const started = useRef(false);
  const pending = useRef(false);

  useEffect(() => { track("dish_viewed", dish.slug); }, [dish.slug]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const values = new FormData(event.currentTarget);
    const input = {slug:dish.slug, quantity, area:values.get("area"), phone:values.get("phone")};
    const key = JSON.stringify(input);
    if (submission.current?.key !== key) submission.current = {key, id:crypto.randomUUID()};
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/order-requests", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...input, requestId:submission.current.id}),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error);
        return;
      }
      setReference(result.reference);
      track("order_request_submitted", dish.slug);
    } catch {
      setError("We couldn't confirm receipt. Please try again.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  const field = "mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base";
  return <section id="request" className="scroll-mt-24 rounded-[2rem] border border-allino-green/10 bg-white p-5 shadow-card sm:p-7" aria-labelledby="request-title">
    <h2 id="request-title" className="text-3xl text-allino-green">Request this dish</h2>
    <p className="mt-2 font-semibold">{dish.dish} · ₹{dish.price} each</p>
    <p className="text-sm text-slate-600">{dish.maker} · {dish.location}</p>
    {reference ? <div role="status" className="mt-5 rounded-xl bg-green-50 p-4 text-allino-green">
      <strong>Request received. Reference {reference}.</strong>
      <p className="mt-1 text-sm">Allino will use your mobile number to confirm availability, delivery and the final price.</p>
    </div> : <form className="mt-5 grid gap-4" onSubmit={submit} onFocus={() => {
      if (!started.current) {
        started.current = true;
        track("order_request_started", dish.slug);
      }
    }}>
      <fieldset disabled={busy} className="grid gap-4">
        <label className="text-sm font-semibold">Quantity
          <select className={field} value={quantity} onChange={event => setQuantity(Number(event.target.value))}>
            {Array.from({length:20}, (_, index) => <option key={index+1}>{index+1}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Delivery area
          <input name="area" className={field} required minLength={2} maxLength={100} autoComplete="address-level3" placeholder="Locality and city"/>
        </label>
        <label className="text-sm font-semibold">Mobile number
          <input name="phone" type="tel" className={field} required pattern={String.raw`(?:\+91[ \-]?)?[6-9][0-9]{9}`} autoComplete="tel" placeholder="10-digit Indian mobile number"/>
        </label>
      </fieldset>
      <p className="text-sm text-slate-600">Food subtotal ₹{dish.price * quantity}. Allino will call to confirm availability, delivery charges and total.</p>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={busy} className="min-h-11 rounded-xl bg-allino-green px-4 py-3 font-bold text-white disabled:opacity-60">
        {busy ? "Sending request…" : "Send request"}
      </button>
    </form>}
  </section>;
}
