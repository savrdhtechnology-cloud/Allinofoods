import {randomUUID} from "node:crypto";
import {getDishBySlug} from "@/lib/dishes";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({error:"Open the request form from Allino."}, {status:403});
  }

  const input = await request.json().catch(() => null);
  const dish = typeof input?.slug === "string" ? getDishBySlug(input.slug) : undefined;
  const quantity = input?.quantity;
  const area = typeof input?.area === "string" ? input.area.trim() : "";
  const phone = typeof input?.phone === "string" ? input.phone.trim() : "";
  const requestId = input?.requestId;
  if (!dish || !Number.isInteger(quantity) || quantity < 1 || quantity > 20 ||
      area.length < 2 || area.length > 100 || /[\r\n]/.test(area) ||
      !/^(?:\+91[ -]?)?[6-9]\d{9}$/.test(phone) ||
      typeof requestId !== "string" || !/^[a-f0-9-]{36}$/.test(requestId)) {
    return Response.json({error:"Check the quantity, delivery area and Indian mobile number."}, {status:400});
  }

  const {RESEND_API_KEY, ALLINO_ORDER_FROM, ALLINO_ORDER_TO} = process.env;
  if (!RESEND_API_KEY || !ALLINO_ORDER_FROM || !ALLINO_ORDER_TO) {
    return Response.json({error:"Requests through this form are temporarily unavailable."}, {status:503});
  }

  const reference = requestId.slice(0, 8).toUpperCase();
  const delivery = await fetch("https://api.resend.com/emails", {
    method:"POST",
    headers:{
      Authorization:"Bearer " + RESEND_API_KEY,
      "Content-Type":"application/json",
      "Idempotency-Key":"allino-order-" + requestId,
    },
    body:JSON.stringify({
      from:ALLINO_ORDER_FROM,
      to:[ALLINO_ORDER_TO],
      subject:"Allino dish request " + reference,
      text:[dish.dish + " • " + dish.maker, "Listed city: " + dish.location,
        "Quantity: " + quantity, "Listed subtotal: ₹" + dish.price * quantity,
        "Delivery area: " + area, "Customer mobile: " + phone].join("\n"),
    }),
    signal:AbortSignal.timeout(8000),
  }).catch(() => null);

  if (!delivery?.ok) {
    console.error("Allino order request handoff failed", {status:delivery?.status, incident:randomUUID()});
    return Response.json({error:"We couldn't confirm receipt. Please try again."}, {status:502});
  }

  console.info("order_request_submitted", {dish:dish.slug, reference});
  return Response.json({reference});
}
