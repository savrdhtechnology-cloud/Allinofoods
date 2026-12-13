# ALLINO FOODS & RESTAURANTS

**Fresh Food. Local Kitchens. One Platform.**

Premium animated Next.js food-tech experience with:
- Public marketplace landing page
- 3D-style food hero and card interactions
- Framer Motion shared animation system
- Reduced-motion accessibility
- Dark premium SaaS CRM dashboard
- Responsive layouts and GPU-friendly transforms

## Run

```bash
npm install
npm run dev
```

Food images live in `public/images/`. Replace a file (same name) to swap in a real photo.

Routes:
- `/` public website
- `/crm` CRM dashboard


## Living background system

The production site uses the reusable `components/background/AnimatedBackground.tsx` system with responsive organic gradients, particles, leaves, parallax, reduced-motion support, and CRM/dark variants.

## Dish requests

Configure `RESEND_API_KEY`, `ALLINO_ORDER_FROM` (a sender on a verified
Resend domain) and `ALLINO_ORDER_TO` (the Allino fulfilment inbox) before
deploying the request form. The form returns a reference once Resend accepts
the request email. Availability, delivery and final price are confirmed by
Allino outside the form.

If a tag manager is installed, the form emits `dish_viewed`,
`order_request_started` and `order_request_submitted` to its data layer.
Record order confirmations separately in the fulfilment workflow.
